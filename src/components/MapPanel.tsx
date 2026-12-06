import { useEffect, useRef, useState } from "react";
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
import type { FeatureCollection } from "geojson";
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
  onParkSelect: () => void;
};
const center: [number, number] = [49.5832, 37.2808];
const parkCityCoords: [number, number] = [
  49.584680457994175, 37.267036406406215,
];
const styleUrl = "https://tiles.openfreemap.org/styles/positron";
setWorkerUrl(workerUrl);

const municipalityDistricts: FeatureCollection = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: { name: "منطقه ۱", fill: "#1f7a54" },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [49.566, 37.29],
            [49.577, 37.3],
            [49.594, 37.294],
            [49.595, 37.28],
            [49.583, 37.276],
            [49.57, 37.281],
            [49.566, 37.29],
          ],
        ],
      },
    },
    {
      type: "Feature",
      properties: { name: "منطقه ۲", fill: "#28795f" },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [49.594, 37.294],
            [49.611, 37.286],
            [49.616, 37.27],
            [49.598, 37.26],
            [49.583, 37.276],
            [49.595, 37.28],
            [49.594, 37.294],
          ],
        ],
      },
    },
    {
      type: "Feature",
      properties: { name: "منطقه ۳", fill: "#397b68" },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [49.552, 37.302],
            [49.566, 37.29],
            [49.57, 37.281],
            [49.562, 37.263],
            [49.544, 37.27],
            [49.536, 37.287],
            [49.552, 37.302],
          ],
        ],
      },
    },
    {
      type: "Feature",
      properties: { name: "منطقه ۴", fill: "#4a816f" },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [49.536, 37.287],
            [49.544, 37.27],
            [49.562, 37.263],
            [49.555, 37.243],
            [49.525, 37.247],
            [49.518, 37.27],
            [49.536, 37.287],
          ],
        ],
      },
    },
    {
      type: "Feature",
      properties: { name: "منطقه ۵", fill: "#17664a" },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [49.562, 37.263],
            [49.583, 37.276],
            [49.598, 37.26],
            [49.593, 37.236],
            [49.555, 37.243],
            [49.562, 37.263],
          ],
        ],
      },
    },
  ],
};

const municipalityPins = [
  {
    name: "منطقه ۱ شهرداری رشت",
    number: "۱",
    address: "بلوار معلم، خیابان مهرشریف",
    coords: [49.576812, 37.283312] as [number, number],
  },
  {
    name: "دفتر شمالی منطقه ۱ شهرداری رشت",
    number: "۱",
    address: "",
    coords: [49.605563, 37.310312] as [number, number],
  },
  {
    name: "منطقه ۲ شهرداری رشت",
    number: "۲",
    address: "خیابان دکتر حشمت، پشت مسجد چله خونه",
    coords: [49.587937, 37.273063] as [number, number],
  },
  {
    name: "منطقه ۳ شهرداری رشت",
    number: "۳",
    address: "خیابان تختی",
    coords: [49.590062, 37.290687] as [number, number],
  },
  {
    name: "منطقه ۴ شهرداری رشت",
    number: "۴",
    address: "بلوار شهید افتخاری",
    coords: [49.530563, 37.274062] as [number, number],
  },
  {
    name: "منطقه ۵ شهرداری رشت",
    number: "۵",
    address: "شهرداری، منطقه ۵، بیجارپس",
    coords: [49.6169254, 37.2434724] as [number, number],
  },
];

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
  onParkSelect,
}: Props) {
  const mapElement = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapLibreMapInstance | null>(null);
  const markersRef = useRef<MapLibreMarker[]>([]);
  const municipalityMarkersRef = useRef<MapLibreMarker[]>([]);
  const municipalityPopupsRef = useRef<Popup[]>([]);
  const issueMarkerRef = useRef<MapLibreMarker | null>(null);
  const parkMarkerRef = useRef<MapLibreMarker | null>(null);
  const [showMunicipalityBorders] = useState(false);
  const showMunicipalityBordersRef = useRef(showMunicipalityBorders);
  const onSelectRef = useRef(onSelect);
  const onLocationPickRef = useRef(onLocationPick);
  const onParkSelectRef = useRef(onParkSelect);
  const pickModeRef = useRef(pickLocationMode);
  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);
  useEffect(() => {
    onLocationPickRef.current = onLocationPick;
  }, [onLocationPick]);
  useEffect(() => {
    onParkSelectRef.current = onParkSelect;
  }, [onParkSelect]);
  useEffect(() => {
    pickModeRef.current = pickLocationMode;
  }, [pickLocationMode]);
  useEffect(() => {
    showMunicipalityBordersRef.current = showMunicipalityBorders;
    const map = mapRef.current;
    if (!map) return;
    const visibility = showMunicipalityBorders ? "visible" : "none";
    ["rasht-municipality-fills", "rasht-municipality-area"].forEach(
      (layerId) => {
        if (map.getLayer(layerId))
          map.setLayoutProperty(layerId, "visibility", visibility);
      },
    );
  }, [showMunicipalityBorders]);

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
    const addMunicipalityOverlay = () => {
      if (map.getSource("rasht-municipality-districts")) return;
      map.addSource("rasht-municipality-districts", {
        type: "geojson",
        data: municipalityDistricts,
      });
      map.addLayer({
        id: "rasht-municipality-fills",
        type: "fill",
        source: "rasht-municipality-districts",
        layout: {
          visibility: showMunicipalityBordersRef.current ? "visible" : "none",
        },
        paint: {
          "fill-color": ["get", "fill"],
          "fill-opacity": 0.08,
        },
      });
      map.addLayer({
        id: "rasht-municipality-lines",
        type: "line",
        source: "rasht-municipality-districts",
        layout: {
          visibility: showMunicipalityBordersRef.current ? "visible" : "none",
        },
        paint: {
          "line-color": "#27704f",
          "line-width": 1.6,
          "line-opacity": 0.72,
          "line-dasharray": [2, 2],
        },
      });
      municipalityMarkersRef.current = municipalityPins.map((municipality) => {
        const element = document.createElement("button");
        element.type = "button";
        element.className = "municipality-pin-wrap";
        element.setAttribute(
          "aria-label",
          `${municipality.name}، ${municipality.address}`,
        );
        element.title = `${municipality.name} · ${municipality.address}`;

        const pin = document.createElement("span");
        pin.className = "municipality-map-pin";
        const label = document.createElement("span");
        label.textContent = municipality.number;
        pin.append(label);
        element.append(pin);

        const popup = new Popup({
          closeButton: false,
          closeOnClick: true,
          offset: 28,
          className: "municipality-map-popup",
        }).setText(`${municipality.name} · ${municipality.address}`);
        municipalityPopupsRef.current.push(popup);

        element.addEventListener("click", (event) => {
          event.stopPropagation();
          if (pickModeRef.current) {
            onLocationPickRef.current({
              lng: municipality.coords[0],
              lat: municipality.coords[1],
            });
            return;
          }
          map.flyTo({ center: municipality.coords, zoom: 14, duration: 800 });
          popup.setLngLat(municipality.coords).addTo(map);
        });

        return new Marker({ element, anchor: "bottom" })
          .setLngLat(municipality.coords)
          .addTo(map);
      });

      const parkElement = document.createElement("button");
      parkElement.type = "button";
      parkElement.className = "park-pin-wrap";
      parkElement.setAttribute("aria-label", "پارک شهر، خرید بلیط");
      parkElement.title = "پارک شهر · خرید بلیط";
      parkElement.innerHTML =
        '<span class="park-map-pin"><svg width="13" height="13" version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 114.16 122.88" style="enable-background:new 0 0 114.16 122.88" xml:space="preserve"><g><path d="M57.22,3.7c3.61,0,7.14,0.36,10.55,1.04c2.05-2.59,5.23-4.25,8.79-4.25c6.19,0,11.21,5.02,11.21,11.21 c0,0.52-0.04,1.03-0.1,1.53c2.61,1.82,5.05,3.86,7.3,6.1c2.53,2.53,4.8,5.3,6.78,8.29c3.25-0.35,6.63,0.72,9.13,3.22 c4.38,4.38,4.38,11.48,0,15.85c-0.35,0.35-0.72,0.67-1.1,0.97c0.54,3.06,0.83,6.2,0.83,9.42c0,3.69-0.38,7.3-1.09,10.78 c2.53,2.06,4.15,5.19,4.15,8.71c0,6.19-5.02,11.21-11.21,11.21c-0.51,0-1-0.03-1.49-0.1c-1.79,2.56-3.8,4.95-6,7.15 c-6.25,6.25-14.04,10.96-22.75,13.5l0.97,4.59h37.22c0.9,0,1.71,0.37,2.3,0.95c0.59,0.59,0.96,1.4,0.96,2.3v3.46 c0,0.9-0.37,1.71-0.96,2.3c-0.59,0.59-1.4,0.96-2.3,0.96H4.04c-0.9,0-1.71-0.37-2.3-0.96c-0.59-0.59-0.96-1.4-0.96-2.3v-3.46 c0-0.89,0.37-1.71,0.96-2.3c0.59-0.59,1.4-0.95,2.3-0.95h37.35l1.11-4.51c-8.82-2.53-16.71-7.26-23.02-13.58 c-2.53-2.53-4.81-5.32-6.8-8.32c-3.34,0.44-6.83-0.62-9.39-3.19c-4.38-4.38-4.38-11.48,0-15.85c0.43-0.43,0.88-0.81,1.35-1.16 c-0.52-3-0.8-6.08-0.8-9.23c0-3.62,0.36-7.16,1.05-10.58c-2.68-2.05-4.4-5.28-4.4-8.91c0-6.19,5.02-11.21,11.21-11.21 c0.6,0,1.18,0.05,1.75,0.14c1.8-2.57,3.81-4.97,6.03-7.18c2.49-2.49,5.23-4.74,8.17-6.7c-0.42-3.32,0.64-6.8,3.19-9.35 c4.38-4.38,11.48-4.38,15.85,0c0.4,0.4,0.75,0.81,1.08,1.25C50.84,3.98,54,3.7,57.22,3.7L57.22,3.7z M65.96,65.96 c-4.91,4.91-12.86,4.91-17.77,0c-4.91-4.91-4.91-12.86,0-17.77c4.91-4.91,12.86-4.91,17.77,0C70.87,53.1,70.87,61.06,65.96,65.96 L65.96,65.96z M51.31,73.71h13.56c2.01,9.42,4.01,18.85,6,28.28c7.47-2.27,14.15-6.35,19.53-11.73c1.66-1.66,3.19-3.44,4.59-5.33 c-2.3-2.05-3.75-5.04-3.75-8.36c0-0.56,0.04-1.11,0.12-1.65L74.11,67.5c-1.46-0.63-2.13-2.31-1.5-3.77 c0.63-1.45,2.31-2.13,3.77-1.5l17.27,7.42c2.05-2.61,5.24-4.29,8.82-4.29c0.32,0,0.64,0.01,0.95,0.04c0.48-2.7,0.74-5.48,0.74-8.32 c0-2.42-0.18-4.8-0.54-7.12c-3.09,0.18-6.23-0.9-8.59-3.26c-0.4-0.4-0.76-0.82-1.09-1.26L76.48,52.4c-1.47,0.58-3.13-0.14-3.71-1.6 c-0.58-1.47,0.14-3.13,1.6-3.71l17.45-6.96c-0.4-3.3,0.67-6.75,3.2-9.29c0.22-0.22,0.45-0.43,0.68-0.63 c-1.58-2.26-3.35-4.37-5.3-6.32c-1.71-1.71-3.54-3.28-5.5-4.71c-2.05,2.29-5.03,3.72-8.34,3.72c-0.56,0-1.11-0.04-1.65-0.12 l-7.42,17.26c-0.63,1.45-2.31,2.13-3.77,1.5c-1.45-0.63-2.13-2.31-1.5-3.77l7.42-17.27c-2.61-2.05-4.29-5.24-4.29-8.82 c0-0.28,0.01-0.56,0.03-0.84c-2.65-0.47-5.38-0.71-8.16-0.71c-2.47,0-4.89,0.19-7.26,0.56c0.13,3.03-0.96,6.11-3.27,8.43 c-0.4,0.4-0.82,0.76-1.26,1.09l6.96,17.46c0.58,1.47-0.14,3.13-1.6,3.71c-1.47,0.58-3.13-0.14-3.71-1.6l-6.96-17.45 c-3.3,0.4-6.75-0.67-9.29-3.2c-0.17-0.17-0.34-0.35-0.5-0.53c-2.26,1.58-4.37,3.35-6.31,5.29c-1.7,1.7-3.28,3.54-4.71,5.49 c2.2,2.05,3.57,4.96,3.57,8.21c0,0.56-0.04,1.11-0.12,1.65l17.26,7.42c1.46,0.63,2.13,2.31,1.5,3.77c-0.63,1.45-2.31,2.13-3.77,1.5 l-17.27-7.42c-2.05,2.61-5.24,4.29-8.82,4.29c-0.23,0-0.45-0.01-0.67-0.02c-0.48,2.69-0.73,5.47-0.73,8.3 c0,2.42,0.18,4.79,0.53,7.11c2.99-0.1,6.02,0.99,8.31,3.28c0.4,0.4,0.76,0.82,1.09,1.26l17.46-6.96c1.47-0.58,3.13,0.14,3.71,1.6 c0.58,1.47-0.14,3.13-1.6,3.71l-17.45,6.96c0.4,3.3-0.67,6.75-3.2,9.29c-0.16,0.16-0.33,0.32-0.5,0.47 c1.61,2.32,3.42,4.49,5.41,6.47c5.49,5.49,12.34,9.63,20,11.87c2.32-9.47,4.65-18.95,6.99-28.41H51.31L51.31,73.71z"/></g></svg></span>';
      parkElement.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        if (pickModeRef.current) {
          onLocationPickRef.current({
            lng: parkCityCoords[0],
            lat: parkCityCoords[1],
          });
          return;
        }
        map.flyTo({ center: parkCityCoords, zoom: 15, duration: 800 });
        onParkSelectRef.current();
      });
      parkMarkerRef.current = new Marker({
        element: parkElement,
        anchor: "bottom",
      })
        .setLngLat(parkCityCoords)
        .addTo(map);
    };
    if (map.loaded()) addMunicipalityOverlay();
    else map.once("load", addMunicipalityOverlay);
    const resize = () => map.resize();
    const observer = new ResizeObserver(resize);
    observer.observe(mapElement.current);
    return () => {
      observer.disconnect();
      markersRef.current.forEach((marker) => marker.remove());
      markersRef.current = [];
      municipalityMarkersRef.current.forEach((marker) => marker.remove());
      municipalityMarkersRef.current = [];
      municipalityPopupsRef.current.forEach((popup) => popup.remove());
      municipalityPopupsRef.current = [];
      issueMarkerRef.current?.remove();
      issueMarkerRef.current = null;
      parkMarkerRef.current?.remove();
      parkMarkerRef.current = null;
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
        {/* <button
          aria-label={
            showMunicipalityBorders
              ? "پنهان‌کردن مرز مناطق شهرداری"
              : "نمایش مرز مناطق شهرداری"
          }
          aria-pressed={showMunicipalityBorders}
          title={
            showMunicipalityBorders
              ? "پنهان‌کردن مرز مناطق شهرداری"
              : "نمایش مرز مناطق شهرداری"
          }
          className={showMunicipalityBorders ? "active" : ""}
          onClick={() => setShowMunicipalityBorders((visible) => !visible)}
        >
          <Layers3 size={17} />
        </button> */}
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
