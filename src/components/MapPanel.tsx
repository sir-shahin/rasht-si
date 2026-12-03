import { useEffect, useRef } from "react";
import {
  AttributionControl,
  Map as MapLibreMap,
  Marker,
  Popup,
  setWorkerUrl,
  type Map as MapLibreMapInstance,
  type Marker as MapLibreMarker,
} from "maplibre-gl";
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";
import "maplibre-gl/dist/maplibre-gl.css";
import { LocateFixed, Minus, Plus } from "lucide-react";
import type { Project } from "../data/projects";
import type { MapLocation } from "../data/issues";
import { fa } from "../utils/fa";

type Props = {
  projects: Project[];
  selected: Project | null;
  onSelect: (project: Project) => void;
  pickLocationMode: boolean;
  issueLocation: MapLocation | null;
  onLocationPick: (location: MapLocation) => void;
};
const center: [number, number] = [49.5832, 37.2808];
const styleUrl = "https://tiles.openfreemap.org/styles/positron";
setWorkerUrl(workerUrl);

function markerKind(project: Project) {
  if (project.category === "حمل‌ونقل") return "transport";
  if (project.category === "محیط‌زیست" || project.category === "فضای سبز")
    return "green";
  if (project.category === "بازآفرینی شهری") return "culture";
  return "infra";
}

export default function MapPanel({
  projects,
  selected,
  onSelect,
  pickLocationMode,
  issueLocation,
  onLocationPick,
}: Props) {
  const mapElement = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapLibreMapInstance | null>(null);
  const markersRef = useRef<MapLibreMarker[]>([]);
  const issueMarkerRef = useRef<MapLibreMarker | null>(null);
  const onSelectRef = useRef(onSelect);
  const onLocationPickRef = useRef(onLocationPick);
  const pickModeRef = useRef(pickLocationMode);
  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);
  useEffect(() => {
    onLocationPickRef.current = onLocationPick;
  }, [onLocationPick]);
  useEffect(() => {
    pickModeRef.current = pickLocationMode;
  }, [pickLocationMode]);

  useEffect(() => {
    if (!mapElement.current) return;
    const map = new MapLibreMap({
      container: mapElement.current,
      style: styleUrl,
      center,
      zoom: 13,
      attributionControl: false,
    });
    map.addControl(
      new AttributionControl({
        compact: true,
        customAttribution: "",
      }),
      "bottom-right",
    );
    mapRef.current = map;
    const resize = () => map.resize();
    const observer = new ResizeObserver(resize);
    observer.observe(mapElement.current);
    return () => {
      observer.disconnect();
      markersRef.current.forEach((marker) => marker.remove());
      markersRef.current = [];
      issueMarkerRef.current?.remove();
      issueMarkerRef.current = null;
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    markersRef.current.forEach((marker) => marker.remove());
    markersRef.current = projects.map((project) => {
      const element = document.createElement("button");
      element.type = "button";
      element.className = "project-marker-wrap";
      element.setAttribute(
        "aria-label",
        `${project.title}؛ پیشرفت ${fa(project.progress)} درصد`,
      );
      const state =
        project.status === "مراحل پایانی"
          ? "finish"
          : project.status === "تکمیل فاز اول"
            ? "phase"
            : "active";
      element.innerHTML = `<span class="map-marker ${markerKind(project)} ${state}"><i></i><b>${fa(project.progress)}٪</b></span>`;
      const popup = new Popup({
        closeButton: false,
        closeOnClick: false,
        offset: 26,
        className: "map-tooltip maplibre-tooltip",
      }).setHTML(
        `<div class="map-tip"><img src="${project.images[0].src}" alt=""/><div><strong>${project.shortTitle}</strong><small>${project.status}</small></div><b>${fa(project.progress)}٪</b></div>`,
      );
      element.addEventListener("mouseenter", () =>
        popup.setLngLat([project.coords[1], project.coords[0]]).addTo(map),
      );
      element.addEventListener("mouseleave", () => popup.remove());
      element.addEventListener("click", (event) => {
        if (pickModeRef.current) {
          event.preventDefault();
          event.stopPropagation();
          onLocationPickRef.current({
            lat: project.coords[0],
            lng: project.coords[1],
          });
          return;
        }
        onSelectRef.current(project);
      });
      return new Marker({ element, anchor: "center" })
        .setLngLat([project.coords[1], project.coords[0]])
        .addTo(map);
    });
  }, [projects]);

  useEffect(() => {
    if (selected && mapRef.current)
      mapRef.current.flyTo({
        center: [selected.coords[1], selected.coords[0]],
        zoom: 15,
        duration: 1250,
        essential: true,
      });
  }, [selected]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    if (!pickLocationMode) {
      map.getCanvas().style.cursor = "";
      return;
    }
    const handlePick = (event: { lngLat: { lng: number; lat: number } }) => {
      onLocationPickRef.current({
        lng: Number(event.lngLat.lng.toFixed(6)),
        lat: Number(event.lngLat.lat.toFixed(6)),
      });
    };
    map.getCanvas().style.cursor = "crosshair";
    map.on("click", handlePick);
    return () => {
      map.off("click", handlePick);
      map.getCanvas().style.cursor = "";
    };
  }, [pickLocationMode]);

  useEffect(() => {
    const map = mapRef.current;
    issueMarkerRef.current?.remove();
    issueMarkerRef.current = null;
    if (!map || !issueLocation) return;
    const pin = document.createElement("div");
    pin.className = "issue-map-marker";
    pin.setAttribute("role", "img");
    pin.setAttribute("aria-label", "موقعیت انتخاب‌شده برای گزارش مشکل");
    issueMarkerRef.current = new Marker({ element: pin, anchor: "center" })
      .setLngLat([issueLocation.lng, issueLocation.lat])
      .addTo(map);
  }, [issueLocation]);

  return (
    <div className="map-host">
      <div
        ref={mapElement}
        className="leaflet-map maplibre-map"
        aria-label="نقشه تعاملی پروژه‌های شهر رشت"
      />
      <div className="map-zoom-controls" dir="ltr">
        <button
          aria-label="بزرگ‌نمایی"
          onClick={() => mapRef.current?.zoomIn()}
        >
          <Plus size={17} />
        </button>
        <button
          aria-label="کوچک‌نمایی"
          onClick={() => mapRef.current?.zoomOut()}
        >
          <Minus size={17} />
        </button>
        <span />
        <button
          aria-label="بازگشت به مرکز رشت"
          onClick={() =>
            mapRef.current?.flyTo({ center, zoom: 13, duration: 1000 })
          }
        >
          <LocateFixed size={17} />
        </button>
      </div>
      <div className="map-attribution-note">نقشه آزاد · OpenFreeMap</div>
    </div>
  );
}
