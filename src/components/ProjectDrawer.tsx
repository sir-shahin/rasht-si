import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownLeft,
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleDollarSign,
  Clock3,
  Heart,
  Image as ImageIcon,
  MapPin,
  MessageCircle,
  Send,
  X,
  ZoomIn,
} from "lucide-react";
import type { CitizenComment, Project } from "../data/projects";
import { fa } from "../utils/fa";

type Props = {
  project: Project | null;
  comments: CitizenComment[];
  onClose: () => void;
  onComment: (comment: CitizenComment) => void;
  onToast: (text: string) => void;
};
const milestones = [
  "مطالعات و طراحی",
  "تجهیز کارگاه و خاک‌برداری",
  "اسکلت و سازه",
  "نازک‌کاری و بهره‌برداری",
];

function BeforeAfter({ before, after }: { before: string; after: string }) {
  const [position, setPosition] = useState(48);
  return (
    <div className="compare-wrap" dir="ltr">
      <div className="compare-photo">
        <img src={before} alt="نمای مرحله پیشین" />
        <img
          className="compare-after"
          src={after}
          alt="نمای وضعیت فعلی"
          style={{ clipPath: `inset(0 0 0 ${position}%)` }}
        />
        <span className="compare-tag after-tag">وضعیت فعلی</span>
        <span className="compare-tag before-tag">پیش از اجرا</span>
        <span className="compare-divider" style={{ left: `${position}%` }}>
          <i />
        </span>
        <input
          aria-label="مقایسه پیش و پس از اجرا"
          type="range"
          min="5"
          max="95"
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
        />
      </div>
      <div className="compare-caption">
        <span>مقایسه تصویری</span>
        <span>برای جابه‌جایی، نوار را حرکت دهید</span>
      </div>
    </div>
  );
}

export default function ProjectDrawer({
  project,
  comments,
  onClose,
  onComment,
  onToast,
}: Props) {
  const [activeImage, setActiveImage] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [name, setName] = useState("");
  const [rating, setRating] = useState<CitizenComment["rating"]>("پیشنهاد");
  const [text, setText] = useState("");
  const [liked, setLiked] = useState<string[]>([]);
  useEffect(() => {
    setActiveImage(0);
    setLightbox(false);
    setName("");
    setText("");
  }, [project?.id]);
  if (!project) return null;
  const image = project.images[activeImage];
  const currentStep =
    project.progress < 25
      ? 0
      : project.progress < 48
        ? 1
        : project.progress < 75
          ? 2
          : 3;
  const cycleImage = (direction: number) =>
    setActiveImage(
      (index) =>
        (index + direction + project.images.length) % project.images.length,
    );
  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!name.trim() || text.trim().length < 8) return;
    onComment({
      id: `local-${Date.now()}`,
      name: name.trim(),
      date: "همین حالا",
      text: text.trim(),
      rating,
      likes: 0,
    });
    setName("");
    setText("");
    onToast("دیدگاه شما با موفقیت ثبت شد");
  };
  const vote = (id: string) =>
    setLiked((values) =>
      values.includes(id)
        ? values.filter((item) => item !== id)
        : [...values, id],
    );
  return (
    <>
      <AnimatePresence>
        <motion.div
          key="project-drawer-scrim"
          className="drawer-scrim"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />
        <motion.aside
          key={`project-drawer-${project.id}`}
          className="project-drawer"
          dir="rtl"
          initial={{ x: "105%", opacity: 0.7 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: "105%", opacity: 0.7 }}
          transition={{ type: "spring", stiffness: 290, damping: 32 }}
        >
          <header className="drawer-header">
            <button
              className="icon-btn"
              onClick={onClose}
              aria-label="بستن جزئیات"
            >
              <X size={19} />
            </button>
            <div className="drawer-kicker">
              <span className="tiny-live" /> پرونده پروژه{" "}
              <span>رشت هوشمند / {fa(project.id.length + 240)}</span>
            </div>
            <button
              className="icon-btn share-button"
              onClick={() => {
                navigator.clipboard?.writeText(window.location.href);
                onToast("پیوند این صفحه کپی شد");
              }}
              aria-label="اشتراک‌گذاری"
            >
              <ArrowDownLeft size={18} />
            </button>
          </header>
          <div className="drawer-scroll">
            <div className="project-detail-heading">
              <div className="detail-label">
                <span
                  className={`category-dot ${project.category === "حمل‌ونقل" ? "transport" : project.category === "محیط‌زیست" || project.category === "فضای سبز" ? "green" : project.category === "بازآفرینی شهری" ? "culture" : "infra"}`}
                />
                {project.category}
              </div>
              <h2>{project.title}</h2>
              <div className="detail-location">
                <MapPin size={15} />
                <span>{project.district}</span>
                <i />
                {project.address}
              </div>
            </div>
            <section className="detail-progress-card">
              <div className="progress-head">
                <div>
                  <span className="eyebrow">پیشرفت فیزیکی</span>
                  <p>{project.status}</p>
                </div>
                <strong>
                  {fa(project.progress)}
                  <small>٪</small>
                </strong>
              </div>
              <div className="progress-track">
                <motion.i
                  initial={{ width: 0 }}
                  animate={{ width: `${project.progress}%` }}
                  transition={{ duration: 1.1, ease: "easeOut" }}
                />
              </div>
              <div className="progress-scale">
                <span>شروع پروژه</span>
                <span>برآورد پایان: {project.endDate}</span>
              </div>
            </section>
            <div className="project-meta-grid">
              <div className="meta-card">
                <CircleDollarSign size={17} />
                <span>بودجه مصوب</span>
                <strong>{project.budget}</strong>
              </div>
              <div className="meta-card">
                <CalendarDays size={17} />
                <span>شروع پروژه</span>
                <strong>{project.startDate}</strong>
              </div>
              <div className="meta-card contractor-card">
                <ImageIcon size={17} />
                <span>مجری طرح</span>
                <strong>{project.contractor}</strong>
              </div>
              <div className="meta-card">
                <Clock3 size={17} />
                <span>پایان برآوردی</span>
                <strong>{project.endDate}</strong>
              </div>
            </div>
            <p className="project-description">{project.description}</p>
            <section className="milestone-section">
              <div className="section-heading">
                <div>
                  <span className="section-kicker">مسیر اجرا</span>
                  <h3>مراحل پروژه</h3>
                </div>
                <span className="steps-count">
                  {fa(currentStep + 1)} از {fa(4)}
                </span>
              </div>
              <div className="milestone-list">
                {milestones.map((item, index) => (
                  <div
                    key={item}
                    className={`milestone ${index < currentStep ? "done" : index === currentStep ? "current" : ""}`}
                  >
                    <span className="milestone-node">
                      {index < currentStep ? (
                        <Check size={12} />
                      ) : (
                        fa(index + 1)
                      )}
                    </span>
                    <span>{item}</span>
                    {index === currentStep && <i>در جریان</i>}
                  </div>
                ))}
              </div>
            </section>
            <section className="gallery-section">
              <div className="section-heading">
                <div>
                  <span className="section-kicker">روایت تصویری</span>
                  <h3>گزارش پیشرفت</h3>
                </div>
                <span className="image-count">
                  {fa(activeImage + 1)} / {fa(project.images.length)}
                </span>
              </div>
              <div className="gallery-main">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={image.src}
                    src={image.src}
                    alt={`${project.title} — ${image.phase}`}
                    initial={{ opacity: 0, scale: 1.025 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.24 }}
                  />
                </AnimatePresence>
                <div className="gallery-shade" />
                <div className="gallery-label">
                  <span>{image.phase}</span>
                  <small>{image.date}</small>
                </div>
                <button
                  className="gallery-zoom"
                  aria-label="بزرگ‌نمایی تصویر"
                  onClick={() => setLightbox(true)}
                >
                  <ZoomIn size={17} />
                </button>
                <button
                  className="gallery-arrow next"
                  aria-label="تصویر بعدی"
                  onClick={() => cycleImage(1)}
                >
                  <ChevronRight size={19} />
                </button>
                <button
                  className="gallery-arrow prev"
                  aria-label="تصویر قبلی"
                  onClick={() => cycleImage(-1)}
                >
                  <ChevronLeft size={19} />
                </button>
              </div>
              <div className="gallery-thumbs">
                {project.images.map((item, index) => (
                  <button
                    key={item.src}
                    className={index === activeImage ? "selected" : ""}
                    onClick={() => setActiveImage(index)}
                    aria-label={`نمایش ${item.phase}`}
                  >
                    <img src={item.src} alt="" />
                    <span>{item.phase}</span>
                  </button>
                ))}
              </div>
              <p className="photo-disclaimer">
                تصاویر مرجع مستند از پروژه‌های عمرانی؛ این تصاویر گزارش میدانی
                تأییدشده از محل پروژه نیستند.
              </p>
              <BeforeAfter
                before={project.images[0].src}
                after={project.images[project.images.length - 1].src}
              />
            </section>
            <section className="comments-section">
              <div className="section-heading">
                <div>
                  <span className="section-kicker">صدای محله</span>
                  <h3>
                    دیدگاه شهروندان <span>{fa(comments.length)}</span>
                  </h3>
                </div>
                <MessageCircle size={19} />
              </div>
              <div className="comment-list">
                {comments.map((comment) => (
                  <motion.article
                    key={comment.id}
                    className="comment-card"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    layout
                  >
                    <div className="comment-avatar">
                      {comment.name.trim().slice(0, 1)}
                    </div>
                    <div className="comment-main">
                      <div className="comment-byline">
                        <strong>{comment.name}</strong>
                        <span>{comment.date}</span>
                      </div>
                      <span
                        className={`rating-tag ${comment.rating === "رضایت" ? "positive" : comment.rating === "پیگیری" ? "followup" : ""}`}
                      >
                        {comment.rating}
                      </span>
                      <p>{comment.text}</p>
                      <button
                        className={`like-button ${liked.includes(comment.id) ? "voted" : ""}`}
                        onClick={() => vote(comment.id)}
                      >
                        <Heart
                          size={13}
                          fill={
                            liked.includes(comment.id) ? "currentColor" : "none"
                          }
                        />
                        {fa(
                          comment.likes + (liked.includes(comment.id) ? 1 : 0),
                        )}
                        <span>مفید بود</span>
                      </button>
                    </div>
                  </motion.article>
                ))}
              </div>
              <form className="comment-form" onSubmit={submit}>
                <div className="form-title">
                  <strong>دیدگاه شما</strong>
                  <span>مشارکت شما به بهبود پروژه کمک می‌کند</span>
                </div>
                <label>
                  نام شما
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="مثلاً: نرگس محمدی"
                    maxLength={45}
                    required
                  />
                </label>
                <label>
                  نوع بازخورد
                  <select
                    value={rating}
                    onChange={(e) =>
                      setRating(e.target.value as CitizenComment["rating"])
                    }
                  >
                    <option>پیشنهاد</option>
                    <option>رضایت</option>
                    <option>پیگیری</option>
                  </select>
                </label>
                <label>
                  متن دیدگاه
                  <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="نظر یا پیشنهاد خود را بنویسید..."
                    minLength={8}
                    maxLength={420}
                    required
                  />
                </label>
                <div className="form-footer">
                  <span>
                    {fa(text.length)} / {fa(420)}
                  </span>
                  <button type="submit">
                    <Send size={14} /> ثبت دیدگاه
                  </button>
                </div>
              </form>
            </section>
            <footer className="drawer-foot">
              <span>
                <span className="tiny-live" /> آخرین بروزرسانی داده نمایشی: آذر
                ۱۴۰۵
              </span>
              <span>رشت هوشمند · نسخه نمایشی</span>
            </footer>
          </div>
        </motion.aside>
      </AnimatePresence>
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(false)}
          >
            <button className="lightbox-close" aria-label="بستن تصویر">
              <X />
            </button>
            <button
              className="lightbox-arrow right"
              aria-label="تصویر بعدی"
              onClick={(event) => {
                event.stopPropagation();
                cycleImage(1);
              }}
            >
              <ArrowRight />
            </button>
            <motion.img
              key={image.src}
              src={image.src}
              alt={image.phase}
              initial={{ scale: 0.96 }}
              animate={{ scale: 1 }}
              onClick={(event) => event.stopPropagation()}
            />
            <button
              className="lightbox-arrow left"
              aria-label="تصویر قبلی"
              onClick={(event) => {
                event.stopPropagation();
                cycleImage(-1);
              }}
            >
              <ArrowLeft />
            </button>
            <div className="lightbox-caption">
              {image.phase} · {image.date}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
