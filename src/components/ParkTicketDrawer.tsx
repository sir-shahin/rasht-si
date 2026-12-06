import { useState } from "react";
import { motion } from "framer-motion";
import {
  Image as ImageIcon,
  MapPin,
  Minus,
  Plus,
  Ticket,
  X,
} from "lucide-react";
import { fa } from "../utils/fa";

const photos = [
  { src: "/images/am-park.jpg", alt: "فضای سبز پارک شهر" },
  { src: "/images/park-02.webp", alt: "مسیر پیاده‌روی پارک شهر" },
  { src: "/images/park-03.webp", alt: "نمایی دیگر از پارک شهر" },
];

export default function ParkTicketDrawer({ onClose }: { onClose: () => void }) {
  const [activePhoto, setActivePhoto] = useState(0);
  const [ticketCount, setTicketCount] = useState(1);

  return (
    <>
      <motion.div
        className="drawer-scrim"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.aside
        className="project-drawer park-ticket-drawer"
        dir="rtl"
        initial={{ x: "105%", opacity: 0.7 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: "105%", opacity: 0.7 }}
        transition={{ type: "spring", stiffness: 290, damping: 32 }}
        aria-label="جزئیات پارک شهر و خرید بلیط"
      >
        <header className="drawer-header">
          <button
            className="icon-btn"
            onClick={onClose}
            aria-label="بستن جزئیات پارک"
          >
            <X size={19} />
          </button>
          <div className="drawer-kicker">
            <Ticket size={15} /> خرید بلیط
          </div>
          <span className="park-drawer-spacer" />
        </header>
        <div className="drawer-scroll park-ticket-content">
          <div className="park-photo-main">
            <img src={photos[activePhoto].src} alt={photos[activePhoto].alt} />
            <span>
              <ImageIcon size={14} /> تصاویر پارک
            </span>
          </div>
          <div className="park-photo-thumbnails" aria-label="تصاویر پارک">
            {photos.map((photo, index) => (
              <button
                key={photo.src}
                className={activePhoto === index ? "active" : ""}
                onClick={() => setActivePhoto(index)}
                aria-label={`نمایش تصویر ${fa(index + 1)} پارک شهر`}
                aria-pressed={activePhoto === index}
              >
                <img src={photo.src} alt="" />
              </button>
            ))}
          </div>
          <div className="park-ticket-heading">
            <span className="section-kicker">مجموعه تفریحی</span>
            <h2>شهر بازی رشت</h2>
            <p>
              <MapPin size={14} /> گیلان، رشت، خیابان ملت
            </p>
          </div>
          <p className="park-ticket-description">
            برای بازدید از مجموعه تفریحی پارک شهر، تعداد بلیط موردنیاز را انتخاب
            کنید.
          </p>
          <div className="park-ticket-quantity">
            <div>
              <strong>تعداد بلیط</strong>
              <span>برای بازدیدکنندگان</span>
            </div>
            <div className="ticket-quantity-control" dir="ltr">
              <button
                onClick={() =>
                  setTicketCount((count) => Math.max(1, count - 1))
                }
                disabled={ticketCount <= 1}
                aria-label="کاهش تعداد بلیط"
              >
                <Minus size={15} />
              </button>
              <output aria-live="polite">{fa(ticketCount)}</output>
              <button
                onClick={() => setTicketCount((count) => count + 1)}
                aria-label="افزایش تعداد بلیط"
              >
                <Plus size={15} />
              </button>
            </div>
          </div>
          <button
            className="park-ticket-pay"
            type="button"
            disabled={ticketCount < 1}
          >
            <Ticket size={16} /> پرداخت
          </button>
          <p className="park-ticket-demo-note">
            پرداخت آنلاین هنوز فعال نیست؛ این دکمه در حال حاضر عملیاتی ندارد.
          </p>
        </div>
      </motion.aside>
    </>
  );
}
