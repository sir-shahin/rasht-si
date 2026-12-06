import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { AlertTriangle, MapPin, Send, X } from "lucide-react";
import type { IssueReportDraft, MapLocation } from "../data/issues";
import { fa } from "../utils/fa";

type Props = {
  location: MapLocation;
  onClose: () => void;
  onSubmit: (report: IssueReportDraft) => void;
};

const issueCategories = [
  "راه و معابر",
  "ایمنی و خطر",
  "روشنایی",
  "پسماند و نظافت",
  "فضای سبز",
  "سایر موارد",
];

export default function IssueReportForm({
  location,
  onClose,
  onSubmit,
}: Props) {
  const [category, setCategory] = useState(issueCategories[0]);
  const [phone, setPhone] = useState("");
  const [fund, setFund] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const reduceMotion = useReducedMotion();
  const transition = reduceMotion
    ? { duration: 0.01 }
    : { type: "spring" as const, stiffness: 320, damping: 30 };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (description.trim().length < 12) {
      setError("شرح مشکل باید دست‌کم ۱۲ نویسه باشد.");
      return;
    }
    setError("");
    onSubmit({
      category,
      phone,
      description: description.trim(),
      location,
      fund,
    });
  };

  return (
    <motion.div
      className="issue-report-overlay"
      dir="rtl"
      role="presentation"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0.01 : 0.18 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.section
        className="issue-report-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="issue-report-title"
        initial={{
          opacity: 0,
          y: reduceMotion ? 0 : 24,
          scale: reduceMotion ? 1 : 0.985,
        }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{
          opacity: 0,
          y: reduceMotion ? 0 : 14,
          scale: reduceMotion ? 1 : 0.99,
        }}
        transition={transition}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header className="issue-report-header">
          <div className="issue-report-heading-icon">
            <AlertTriangle size={18} />
          </div>
          <div className="issue-report-heading-copy">
            <span>گزارش مکانی شهروندی</span>
            <h2 id="issue-report-title">چه مشکلی در این محل دیده‌اید؟</h2>
          </div>
          <button
            type="button"
            className="issue-report-close"
            onClick={onClose}
            aria-label="بستن فرم"
          >
            <X size={18} />
          </button>
        </header>

        <div className="issue-report-location">
          <span className="issue-location-pin">
            <MapPin size={16} />
          </span>
          <div>
            <strong>موقعیت انتخاب‌شده</strong>
            <span>
              {fa(location.lat.toFixed(5))}° شمالی <i>·</i>{" "}
              {fa(location.lng.toFixed(5))}° شرقی
            </span>
          </div>
          <span className="issue-location-verified">روی نقشه</span>
        </div>

        <form className="issue-report-fields" onSubmit={submit} noValidate>
          <label className="issue-field">
            دسته‌بندی مشکل
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              {issueCategories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <label className="issue-field">
            شماره تماس
            <input
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              type="number"
            />
          </label>
          <label className="issue-field">
            شرح مشکل
            <textarea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="محل و آنچه رخ داده را با جزئیاتی که به پیگیری کمک می‌کند توضیح دهید..."
              minLength={12}
              maxLength={600}
              required
            />
          </label>
          <div className="issue-form-meta">
            <span>
              {fa(description.length)} / {fa(600)} نویسه
            </span>
          </div>
          <label className="issue-field">
            حاضرم در طرح راه حل سرمایه گذاری کنم (اختیاری)
            <input
              value={fund}
              onChange={(event) => setFund(event.target.value)}
              placeholder="مبلغ سرمایه به تومان"
              minLength={12}
            />
          </label>
          {error && (
            <p className="issue-form-error" role="alert">
              {error}
            </p>
          )}

          <div className="issue-local-notice">
            <AlertTriangle size={14} />
            <span>
              نسخه نمایشی: گزارش در همین مرورگر ذخیره می‌شود و هنوز به نهاد
              دولتی ارسال نمی‌شود.
            </span>
          </div>
          <div className="issue-report-actions">
            <button
              type="button"
              className="issue-cancel-button"
              onClick={onClose}
            >
              انصراف
            </button>
            <button type="submit" className="issue-submit-button">
              <Send size={15} /> ثبت گزارش آزمایشی
            </button>
          </div>
        </form>
      </motion.section>
    </motion.div>
  );
}
