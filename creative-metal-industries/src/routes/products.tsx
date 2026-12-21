import { Title, Meta, Link } from "@solidjs/meta";
import { useLocation } from "@solidjs/router";
import { createEffect, onCleanup, createSignal, For, Show, onMount } from "solid-js";
import "./products.css";

// ── Types ─────────────────────────────────────────────────────
interface Review {
  id: string;
  name: string;
  title: string;
  comment: string;
  rating: number;
  product: string;
  approvedAt: string | null;
  createdAt: string;
}

// ── Stars (read-only or interactive) ──────────────────────────
function Stars(props: {
  rating: number;
  size?: string;
  interactive?: boolean;
  onRate?: (r: number) => void;
}) {
  const [hovered, setHovered] = createSignal(0);
  const sz = props.size ?? "1.1rem";
  return (
    <span
      style={{ display: "inline-flex", gap: "2px" }}
      role={props.interactive ? "radiogroup" : undefined}
      aria-label={`${props.rating} out of 5 stars`}
    >
      <For each={[1, 2, 3, 4, 5]}>
        {(star) => (
          <span
            style={{
              "font-size": sz,
              cursor: props.interactive ? "pointer" : "default",
              color:
                (props.interactive
                  ? hovered() || props.rating
                  : props.rating) >= star
                  ? "#C96A0A"
                  : "#d1d5db",
              transition: "color 0.15s",
            }}
            onClick={props.interactive ? () => props.onRate?.(star) : undefined}
            onMouseEnter={props.interactive ? () => setHovered(star) : undefined}
            onMouseLeave={props.interactive ? () => setHovered(0) : undefined}
            tabIndex={props.interactive ? 0 : -1}
            onKeyDown={
              props.interactive
                ? (e) => {
                    if (e.key === "Enter" || e.key === " ")
                      props.onRate?.(star);
                  }
                : undefined
            }
          >
            ★
          </span>
        )}
      </For>
    </span>
  );
}

// ── Single review card ─────────────────────────────────────────
function ReviewCard(props: { review: Review }) {
  const r = props.review;
  const date = new Date(r.approvedAt ?? r.createdAt).toLocaleDateString(
    "en-IN",
    { day: "numeric", month: "short", year: "numeric" }
  );
  return (
    <article class="pt-review-card">
      <div class="pt-review-header">
        <div class="pt-review-avatar">{r.name.charAt(0).toUpperCase()}</div>
        <div class="pt-review-meta">
          <span class="pt-review-name">{r.name}</span>
          <span class="pt-review-date">{date}</span>
        </div>
        <Stars rating={r.rating} size="1rem" />
      </div>
      <h4 class="pt-review-title">{r.title}</h4>
      <p class="pt-review-comment">{r.comment}</p>
    </article>
  );
}

// ── Reviews section (form + list) ────────────────────────────
function ProductReviews(props: { product: string }) {
  // ── form fields
  const [rating,  setRating]  = createSignal(0);
  const [name,    setName]    = createSignal("");
  const [title,   setTitle]   = createSignal("");
  const [comment, setComment] = createSignal("");

  // ── form state: "idle" | "loading" | "done" | "error"
  const [formState, setFormState] = createSignal<"idle" | "loading" | "done" | "error">("idle");
  const [formErr,   setFormErr]   = createSignal("");

  // ── review list
  const [reviews,   setReviews]   = createSignal<Review[]>([]);
  const [listState, setListState] = createSignal<"loading" | "ready" | "error">("loading");

  // ── fetch reviews from API (client-only)
  async function loadReviews() {
    setListState("loading");
    try {
      const res  = await fetch(`/api/reviews?limit=50&product=${encodeURIComponent(props.product)}`);
      const json = await res.json();
      if (json.ok) {
        setReviews(json.data.reviews ?? []);
        setListState("ready");
      } else {
        setListState("error");
      }
    } catch {
      setListState("error");
    }
  }

  // Only runs on the browser — avoids the SSR "Invalid URL" crash
  onMount(loadReviews);

  // ── submit a new review
  async function submit(e: SubmitEvent) {
    e.preventDefault();
    if (rating() === 0)              { setFormErr("Please select a star rating."); return; }
    if (title().trim().length < 3)   { setFormErr("Title needs at least 3 characters."); return; }
    if (comment().trim().length < 20){ setFormErr("Review needs at least 20 characters."); return; }

    setFormState("loading");
    setFormErr("");

    try {
      const res  = await fetch("/api/reviews", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({
          name:    name().trim() || "Anonymous",
          title:   title().trim(),
          comment: comment().trim(),
          rating:  rating(),
          product: props.product,
          website: "",          // honeypot
        }),
      });
      const json = await res.json();
      if (json.ok) {
        setFormState("done");
        // reload the list so the new review appears immediately
        loadReviews();
      } else {
        setFormState("error");
        setFormErr(json.error ?? "Something went wrong.");
      }
    } catch {
      setFormState("error");
      setFormErr("Network error — please try again.");
    }
  }

  function resetForm() {
    setRating(0); setName(""); setTitle(""); setComment("");
    setFormState("idle"); setFormErr("");
  }

  return (
    <div class="pt-reviews-section">

      {/* ════ WRITE A REVIEW ════ */}
      <Show
        when={formState() !== "done"}
        fallback={
          /* ── Success banner ── */
          <div class="pt-success-banner">
            <span class="pt-success-icon">✅</span>
            <div>
              <strong>Review submitted!</strong>
              <p>Your review is live — see it below.</p>
            </div>
            <button class="btn btn-outline pt-success-btn" onClick={resetForm}>
              Write Another →
            </button>
          </div>
        }
      >
        <form class="pt-review-form" onSubmit={submit} noValidate>
          <h4 class="pt-review-form-title">Write a Review for {props.product}</h4>

          {/* Rating */}
          <div class="pt-form-row">
            <label class="pt-form-label">
              Your Rating <span class="pt-req">*</span>
            </label>
            <Stars rating={rating()} size="2rem" interactive onRate={setRating} />
            <Show when={rating() > 0}>
              <span class="pt-rating-word">
                {["", "Poor", "Fair", "Good", "Very Good", "Excellent"][rating()]}
              </span>
            </Show>
          </div>

          {/* Name */}
          <div class="pt-form-row">
            <label class="pt-form-label" for={`rn-${props.product}`}>
              Your Name{" "}
              <span style={{ color: "var(--muted)", "font-weight": "400" }}>
                (optional)
              </span>
            </label>
            <input
              id={`rn-${props.product}`}
              type="text"
              class="pt-form-input"
              placeholder="e.g. Procurement Manager, ABC Industries"
              maxLength={80}
              value={name()}
              onInput={(e) => setName(e.currentTarget.value)}
              autocomplete="off"
            />
          </div>

          {/* Title */}
          <div class="pt-form-row">
            <label class="pt-form-label" for={`rt-${props.product}`}>
              Review Title <span class="pt-req">*</span>
            </label>
            <input
              id={`rt-${props.product}`}
              type="text"
              class="pt-form-input"
              placeholder="e.g. Excellent quality and fast delivery"
              maxLength={120}
              value={title()}
              onInput={(e) => setTitle(e.currentTarget.value)}
            />
          </div>

          {/* Comment */}
          <div class="pt-form-row">
            <label class="pt-form-label" for={`rc-${props.product}`}>
              Your Review <span class="pt-req">*</span>
            </label>
            <textarea
              id={`rc-${props.product}`}
              class="pt-form-input pt-form-textarea"
              rows={4}
              placeholder="Tell us about quality, delivery, packaging…"
              maxLength={2000}
              value={comment()}
              onInput={(e) => setComment(e.currentTarget.value)}
            />
            <span class="pt-char-count">
              {Math.max(0, 2000 - comment().length)} characters remaining
            </span>
          </div>

          {/* Honeypot */}
          <input
            type="text"
            name="website"
            tabIndex={-1}
            style={{ position: "absolute", left: "-9999px", opacity: "0" }}
            autocomplete="off"
          />

          {/* Error */}
          <Show when={formErr()}>
            <p class="pt-form-error" role="alert">⚠ {formErr()}</p>
          </Show>

          {/* Submit */}
          <button
            type="submit"
            class="btn btn-primary"
            disabled={formState() === "loading"}
            style={{ "min-width": "160px" }}
          >
            {formState() === "loading" ? "Submitting…" : "Submit Review →"}
          </button>
        </form>
      </Show>

      {/* ════ REVIEW LIST ════ */}
      <div class="pt-reviews-header">
        <h3 class="pt-reviews-heading">
          {reviews().length > 0
            ? `${reviews().length} Customer Review${reviews().length !== 1 ? "s" : ""}`
            : "Customer Reviews"}
          <Show when={reviews().length > 0}>
            <span class="pt-reviews-avg">
              <Stars
                rating={Math.round(
                  reviews().reduce((s, r) => s + r.rating, 0) / reviews().length
                )}
                size="1rem"
              />
              <span>
                {(
                  reviews().reduce((s, r) => s + r.rating, 0) / reviews().length
                ).toFixed(1)}
              </span>
            </span>
          </Show>
        </h3>
      </div>

      <Show when={listState() === "loading"}>
        <p class="pt-reviews-loading">Loading reviews…</p>
      </Show>

      <Show when={listState() === "error"}>
        <p class="pt-reviews-empty" style={{ color: "#991B1B" }}>
          Could not load reviews.{" "}
          <button class="pt-retry-btn" onClick={loadReviews}>Retry</button>
        </p>
      </Show>

      <Show when={listState() === "ready" && reviews().length === 0}>
        <p class="pt-reviews-empty">
          No reviews yet — be the first to review this product!
        </p>
      </Show>

      <Show when={reviews().length > 0}>
        <div class="pt-reviews-list">
          <For each={reviews()}>
            {(review) => <ReviewCard review={review} />}
          </For>
        </div>
      </Show>

    </div>
  );
}

// ─── MS Angle sizes (IS 2062 / IS 808) ─────────────────────────────────────
const MS_ANGLE_EQUAL = [
  { size: "20×20×3",   wt_ft: "0.274", wt_m: "0.90"  },
  { size: "25×25×3",   wt_ft: "0.335", wt_m: "1.10"  },
  { size: "25×25×5",   wt_ft: "0.548", wt_m: "1.80"  },
  { size: "40×40×3",   wt_ft: "0.548", wt_m: "1.80"  },
  { size: "40×40×5",   wt_ft: "0.915", wt_m: "3.00"  },
  { size: "40×40×6",   wt_ft: "1.066", wt_m: "3.50"  },
  { size: "50×50×5",   wt_ft: "1.158", wt_m: "3.80"  },
  { size: "50×50×6",   wt_ft: "1.372", wt_m: "4.50"  },
  { size: "65×65×6",   wt_ft: "1.767", wt_m: "5.80"  },
  { size: "65×65×8",   wt_ft: "2.346", wt_m: "7.70"  },
  { size: "65×65×10",  wt_ft: "2.864", wt_m: "9.40"  },
  { size: "75×75×6",   wt_ft: "2.072", wt_m: "6.80"  },
  { size: "75×75×8",   wt_ft: "2.712", wt_m: "8.90"  },
  { size: "75×75×10",  wt_ft: "3.352", wt_m: "11.00" },
  { size: "100×100×8", wt_ft: "3.687", wt_m: "12.10" },
  { size: "100×100×10",wt_ft: "4.545", wt_m: "14.91" },
  { size: "100×100×12",wt_ft: "5.395", wt_m: "17.70" },
  { size: "130×130×10",wt_ft: "6.004", wt_m: "19.70" },
  { size: "150×150×10",wt_ft: "6.950", wt_m: "22.80" },
  { size: "150×150×12",wt_ft: "8.290", wt_m: "27.20" },
  { size: "150×150×16",wt_ft: "10.911",wt_m: "35.80" },
  { size: "200×200×16",wt_ft: "14.60", wt_m: "47.90" },
];

// ─── ISMC Channel (IS 808) ──────────────────────────────────────────────────
const ISMC = [
  { desig: "ISMC 75",  depth: 75,  flange: 40,  web: 4.4, wt_m: "7.14"  },
  { desig: "ISMC 100", depth: 100, flange: 50,  web: 5.0, wt_m: "9.56"  },
  { desig: "ISMC 125", depth: 125, flange: 65,  web: 5.3, wt_m: "13.10" },
  { desig: "ISMC 150", depth: 150, flange: 75,  web: 5.7, wt_m: "16.40" },
  { desig: "ISMC 175", depth: 175, flange: 75,  web: 6.0, wt_m: "19.60" },
  { desig: "ISMC 200", depth: 200, flange: 75,  web: 6.2, wt_m: "22.10" },
  { desig: "ISMC 225", depth: 225, flange: 80,  web: 6.5, wt_m: "26.10" },
  { desig: "ISMC 250", depth: 250, flange: 82,  web: 7.2, wt_m: "30.40" },
  { desig: "ISMC 300", depth: 300, flange: 90,  web: 7.8, wt_m: "36.30" },
  { desig: "ISMC 350", depth: 350, flange: 100, web: 8.1, wt_m: "42.70" },
  { desig: "ISMC 400", depth: 400, flange: 100, web: 8.6, wt_m: "49.40" },
];

// ─── ISMB Beam (IS 808) ─────────────────────────────────────────────────────
const ISMB = [
  { desig: "ISMB 100", depth: 100, flange: 75,  web: 4.0, wt_m: "11.5" },
  { desig: "ISMB 125", depth: 125, flange: 75,  web: 4.4, wt_m: "13.0" },
  { desig: "ISMB 150", depth: 150, flange: 80,  web: 4.8, wt_m: "14.9" },
  { desig: "ISMB 175", depth: 175, flange: 90,  web: 5.5, wt_m: "19.5" },
  { desig: "ISMB 200", depth: 200, flange: 100, web: 5.7, wt_m: "25.4" },
  { desig: "ISMB 225", depth: 225, flange: 110, web: 6.5, wt_m: "31.2" },
  { desig: "ISMB 250", depth: 250, flange: 125, web: 6.9, wt_m: "37.3" },
  { desig: "ISMB 300", depth: 300, flange: 140, web: 7.5, wt_m: "46.1" },
  { desig: "ISMB 350", depth: 350, flange: 140, web: 8.1, wt_m: "52.4" },
  { desig: "ISMB 400", depth: 400, flange: 140, web: 8.9, wt_m: "61.6" },
  { desig: "ISMB 450", depth: 450, flange: 150, web: 9.4, wt_m: "72.4" },
  { desig: "ISMB 500", depth: 500, flange: 180, web: 10.2,wt_m: "86.9" },
  { desig: "ISMB 550", depth: 550, flange: 190, web: 11.2,wt_m: "103.7"},
  { desig: "ISMB 600", depth: 600, flange: 210, web: 12.0,wt_m: "122.6"},
];

// ─── ERW Pipe IS 1239 (mm) ──────────────────────────────────────────────────
const ERW_PIPE = [
  { nb: "15",  od: "21.3",  light: "1.80", medium: "2.65", heavy: "3.25" },
  { nb: "20",  od: "26.9",  light: "2.00", medium: "2.65", heavy: "3.25" },
  { nb: "25",  od: "33.7",  light: "2.65", medium: "3.25", heavy: "4.05" },
  { nb: "32",  od: "42.4",  light: "2.65", medium: "3.25", heavy: "4.05" },
  { nb: "40",  od: "48.3",  light: "2.90", medium: "3.25", heavy: "4.05" },
  { nb: "50",  od: "60.3",  light: "2.90", medium: "3.65", heavy: "4.50" },
  { nb: "65",  od: "76.1",  light: "3.25", medium: "3.65", heavy: "4.50" },
  { nb: "80",  od: "88.9",  light: "3.25", medium: "4.05", heavy: "4.85" },
  { nb: "100", od: "114.3", light: "3.65", medium: "4.50", heavy: "5.40" },
  { nb: "125", od: "139.7", light: "-",    medium: "4.85", heavy: "5.40" },
  { nb: "150", od: "165.1", light: "-",    medium: "4.85", heavy: "5.40" },
  { nb: "200", od: "219.1", light: "-",    medium: "5.90", heavy: "6.35" },
  { nb: "250", od: "273.0", light: "-",    medium: "6.35", heavy: "7.10" },
  { nb: "300", od: "323.9", light: "-",    medium: "6.35", heavy: "7.90" },
];

// ─── TMT Bar diameters ───────────────────────────────────────────────────────
const TMT_BARS = [
  { dia: "8",   wt_m: "0.395", len: "12m", grade: "Fe 500/500D" },
  { dia: "10",  wt_m: "0.617", len: "12m", grade: "Fe 500/500D" },
  { dia: "12",  wt_m: "0.888", len: "12m", grade: "Fe 500/500D" },
  { dia: "16",  wt_m: "1.580", len: "12m", grade: "Fe 500/500D/550D" },
  { dia: "20",  wt_m: "2.469", len: "12m", grade: "Fe 500/500D/550D" },
  { dia: "25",  wt_m: "3.858", len: "12m", grade: "Fe 500/500D/550D/600" },
  { dia: "32",  wt_m: "6.313", len: "12m", grade: "Fe 500/500D/550D/600" },
  { dia: "36",  wt_m: "7.990", len: "12m", grade: "Fe 500/550D/600" },
  { dia: "40",  wt_m: "9.864", len: "12m", grade: "Fe 500/550D/600" },
];

// ─── MS Flat Bar ──────────────────────────────────────────────────────────────
const MS_FLAT = [
  { size: "20×3",  wt_m: "0.47" }, { size: "25×3",  wt_m: "0.59" },
  { size: "25×5",  wt_m: "0.98" }, { size: "32×5",  wt_m: "1.26" },
  { size: "40×5",  wt_m: "1.57" }, { size: "50×5",  wt_m: "1.96" },
  { size: "50×6",  wt_m: "2.36" }, { size: "65×6",  wt_m: "3.07" },
  { size: "75×6",  wt_m: "3.53" }, { size: "75×8",  wt_m: "4.71" },
  { size: "100×6", wt_m: "4.71" }, { size: "100×8", wt_m: "6.28" },
  { size: "100×10",wt_m: "7.85" }, { size: "150×10",wt_m: "11.78"},
  { size: "200×10",wt_m: "15.70"},
];

// ─── MS Round Bar ────────────────────────────────────────────────────────────
const MS_ROUND = [
  { dia: "6",   wt_m: "0.222" }, { dia: "8",   wt_m: "0.395" },
  { dia: "10",  wt_m: "0.617" }, { dia: "12",  wt_m: "0.888" },
  { dia: "16",  wt_m: "1.58"  }, { dia: "20",  wt_m: "2.47"  },
  { dia: "25",  wt_m: "3.86"  }, { dia: "32",  wt_m: "6.31"  },
  { dia: "40",  wt_m: "9.86"  }, { dia: "50",  wt_m: "15.42" },
  { dia: "63",  wt_m: "24.47" }, { dia: "75",  wt_m: "34.68" },
  { dia: "100", wt_m: "61.65" }, { dia: "125", wt_m: "96.33" },
  { dia: "150", wt_m: "138.72"},
];

// ─── MS Square Bar ───────────────────────────────────────────────────────────
const MS_SQUARE = [
  { size: "10",  wt_m: "0.79" }, { size: "12",  wt_m: "1.13" },
  { size: "16",  wt_m: "2.01" }, { size: "20",  wt_m: "3.14" },
  { size: "25",  wt_m: "4.91" }, { size: "32",  wt_m: "8.04" },
  { size: "40",  wt_m: "12.56"}, { size: "50",  wt_m: "19.63"},
  { size: "63",  wt_m: "31.16"}, { size: "75",  wt_m: "44.16"},
  { size: "100", wt_m: "78.50"},
];

// ─── SS Seamless Pipe ASTM A312 (NPS / Schedule) ─────────────────────────────
const SS_PIPE_SCHEDULE = [
  { nps: "1/2\"",  od: "21.34", sch10s: "2.11", sch40s: "2.77", sch80s: "3.73", sch160: "4.78" },
  { nps: "3/4\"",  od: "26.67", sch10s: "2.11", sch40s: "2.87", sch80s: "3.91", sch160: "5.56" },
  { nps: "1\"",    od: "33.40", sch10s: "2.77", sch40s: "3.38", sch80s: "4.55", sch160: "6.35" },
  { nps: "1½\"",   od: "48.26", sch10s: "2.77", sch40s: "3.68", sch80s: "5.08", sch160: "7.14" },
  { nps: "2\"",    od: "60.33", sch10s: "2.77", sch40s: "3.91", sch80s: "5.54", sch160: "8.74" },
  { nps: "2½\"",   od: "73.03", sch10s: "3.05", sch40s: "5.16", sch80s: "7.01", sch160: "9.53" },
  { nps: "3\"",    od: "88.90", sch10s: "3.05", sch40s: "5.49", sch80s: "7.62", sch160: "11.13"},
  { nps: "4\"",    od: "114.30",sch10s: "3.05", sch40s: "6.02", sch80s: "8.56", sch160: "13.49"},
  { nps: "6\"",    od: "168.28",sch10s: "3.40", sch40s: "7.11", sch80s: "10.97",sch160: "18.26"},
  { nps: "8\"",    od: "219.08",sch10s: "3.76", sch40s: "8.18", sch80s: "12.70",sch160: "23.01"},
  { nps: "10\"",   od: "273.05",sch10s: "4.19", sch40s: "9.27", sch80s: "12.70",sch160: "28.58"},
  { nps: "12\"",   od: "323.85",sch10s: "4.57", sch40s: "9.53", sch80s: "12.70",sch160: "33.32"},
];

// ─── Tabs config ─────────────────────────────────────────────────────────────
const TABS = [
  { id: "ms-angle",    label: "MS Angle" },
  { id: "ismc",        label: "ISMC Channel" },
  { id: "ismb",        label: "ISMB Beam" },
  { id: "erw-pipe",    label: "ERW Pipe" },
  { id: "tmt",         label: "TMT Bars" },
  { id: "ms-flat",     label: "MS Flat Bar" },
  { id: "ms-round",    label: "MS Round Bar" },
  { id: "ms-square",   label: "MS Square Bar" },
  { id: "ss-pipe",     label: "SS Pipe SCH" },
];

export default function ProductsPage() {
  const [tab, setTab] = createSignal("ms-angle");
  const location = useLocation();
  const [interactive, setInteractive] = createSignal(false);
  let chart!: HTMLElement;
  onMount(() => setInteractive(true));
  createEffect(() => {
    if (location.hash !== "#ss-pipe-schedule-chart") return;
    setTab("ss-pipe");
    const frame = requestAnimationFrame(() => {
      chart.focus({ preventScroll: true });
      chart.scrollIntoView();
    });
    onCleanup(() => cancelAnimationFrame(frame));
  });
  return (
    <>
      <Title>Steel &amp; Mild Steel Products, Supplier &amp; Weight Charts | CMI</Title>
      <Meta name="robots" content="index, follow, max-image-preview:large" />
      <Meta name="description" content="Steel products with size and weight charts — MS angle, ISMC channel, ISMB beam, ERW pipe, MS flat and round bar, SS pipe and plate. Full specifications." />
      <Link rel="canonical" href="https://www.creativemetalind.com/products" />
      <Meta property="og:type" content="website" />
      <Meta property="og:site_name" content="Creative Metal Industries" />
      <Meta property="og:title" content="Steel Size & Weight Charts | Creative Metal Industries" />
      <Meta property="og:description" content="Steel size and weight charts for mild-steel sections, ERW pipe and stainless-steel pipe. Browse product dimensions and specifications from Creative Metal Industries, Vadodara." />
      <Meta property="og:url" content="https://www.creativemetalind.com/products" />
      <Meta property="og:image" content="https://www.creativemetalind.com/og-image.jpg" />
      <Meta property="og:locale" content="en_IN" />
      <Meta name="twitter:card" content="summary_large_image" />
      <Meta name="twitter:title" content="Steel Size & Weight Charts | Creative Metal Industries" />
      <Meta name="twitter:description" content="Steel size and weight charts for mild-steel sections, ERW pipe and stainless-steel pipe. Browse product dimensions and specifications from Creative Metal Industries, Vadodara." />
      <Meta name="twitter:image" content="https://www.creativemetalind.com/og-image.jpg" />

      <script type="application/ld+json" innerHTML={JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": "Steel Products — Creative Metal Industries",
        "description": "Complete catalog of SS, Carbon Steel, Alloy Steel and Exotic Alloy pipes, plates, fittings, flanges and structural steel.",
        "url": "https://www.creativemetalind.com/products",
        "numberOfItems": 6,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "SS Pipes & Tubes", "url": "https://www.creativemetalind.com/ss-seamless-pipe-supplier-india" },
          { "@type": "ListItem", "position": 2, "name": "Carbon & Alloy Steel Pipes", "url": "https://www.creativemetalind.com/alloy-steel-pipe-supplier-india" },
          { "@type": "ListItem", "position": 3, "name": "Carbon Steel Pipe", "url": "https://www.creativemetalind.com/carbon-steel-pipe-supplier-india" },
          { "@type": "ListItem", "position": 4, "name": "Steel Plates & Sheets", "url": "https://www.creativemetalind.com/carbon-steel-sa516-plate-stockist-india" },
          { "@type": "ListItem", "position": 5, "name": "Structural Steel", "url": "https://www.creativemetalind.com/ms-beam-ismb-supplier-india" },
          { "@type": "ListItem", "position": 6, "name": "Exotic Alloys", "url": "https://www.creativemetalind.com/inconel-pipe-supplier-india" }
        ]
      })} />
      <script type="application/ld+json" innerHTML={JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.creativemetalind.com" },
          { "@type": "ListItem", "position": 2, "name": "Products", "item": "https://www.creativemetalind.com/products" }
        ]
      })} />

      <header class="pt-header">
        <div class="container">
          <a href="/" class="pt-back">← Back to Home</a>
          <h1>Steel &amp; Mild Steel Products — Pipes, Plates, Structural &amp; Bars</h1>
          <p>Browse selected mild-steel, stainless, carbon, alloy and specialty-metal product references. Dimensions and theoretical weights are purchasing aids; confirm the governing standard, grade, tolerances and order-specific availability before procurement.</p>
        </div>
      </header>

      {/* Product Catalog Section */}
      <section style={{background:"#fff",padding:"3rem 0","border-bottom":"1px solid #e5e7eb"}}>
        <div class="container">
          <h2 style={{"font-size":"1.4rem","font-weight":"700",color:"#111827","margin-bottom":"1.5rem","text-align":"center"}}>Browse Our Product Range</h2>
          <div style={{display:"grid","grid-template-columns":"repeat(auto-fit,minmax(240px,1fr))",gap:"1rem","margin-bottom":"2rem"}}>
            {[
              {href:"/ss-seamless-pipe-supplier-india", icon:"🛢️", title:"SS Seamless Pipe", desc:"ASTM A312 and A790 enquiries; confirm grade, dimensions and availability per order."},
              {href:"/ss-304-316l-pipe-supplier-india", icon:"⚙️", title:"SS 304 / 316L Pipe", desc:"ASTM A312 austenitic pipe enquiries with order-specific size confirmation."},
              {href:"/ss-sheet-supplier-vadodara", icon:"🔩", title:"SS Sheet & Plate", desc:"304, 316L, 310S and 430 enquiries in specified finishes and dimensions."},
              {href:"/alloy-steel-pipe-supplier-india", icon:"🔥", title:"Alloy Steel Pipe", desc:"ASTM A335 P91, P22 and P11 enquiries; state any IBR requirement for confirmation."},
              {href:"/inconel-pipe-supplier-india", icon:"✨", title:"Inconel Pipe", desc:"625, 600, 718, 825. ASTM B444/B167."},
              {href:"/carbon-steel-pipe-supplier-india", icon:"🏗️", title:"Carbon Steel Pipe", desc:"A106 Gr.B, A53 ERW, API 5L line pipe."},
              {href:"/duplex-steel-supplier-vadodara", icon:"🔵", title:"Duplex & Super Duplex", desc:"2205, 2507. Pipes, plates, fittings."},
              {href:"/ms-beam-ismb-supplier-india", icon:"🏢", title:"Structural Steel", desc:"MS Angle, Channel, Beam, Plate, Flat Bar."},
            ].map(p => (
              <a href={p.href} style={{display:"block",background:"#f9fafb",border:"1px solid #e5e7eb","border-radius":"10px",padding:"1.25rem","text-decoration":"none",transition:"border-color 0.2s"}}>
                <span style={{"font-size":"1.5rem"}}>{p.icon}</span>
                <h3 style={{"font-size":"0.95rem","font-weight":"700",color:"#111827",margin:"0.5rem 0 0.3rem"}}>{p.title}</h3>
                <p style={{"font-size":"0.82rem",color:"#6b7280","line-height":"1.5",margin:0}}>{p.desc}</p>
              </a>
            ))}
          </div>
          <div style={{"text-align":"center"}}>
            <a href="/#contact" style={{background:"#E8821A",color:"#fff",padding:"0.75rem 2rem","border-radius":"8px","font-weight":"700","font-size":"0.95rem","text-decoration":"none","display":"inline-block"}}>Request Quote for Any Product →</a>
          </div>
        </div>
      </section>

      <main class="pt-main" id="main-content" tabindex="-1">
        <div class="container">
          <h2 style={{"font-size":"1.3rem","font-weight":"700",color:"#111827","margin-bottom":"1rem","text-align":"center"}}>Dimensional and Theoretical Weight References</h2>
          {/* Tab strip */}
          <div class="pt-tabs" aria-label="Product reference sections">
            <For each={TABS}>{(t) => (
              <button type="button" aria-pressed={tab() === t.id}
                class={`pt-tab ${tab() === t.id ? "active" : ""}`}
                onClick={() => setTab(t.id)}>
                {t.label}
              </button>
            )}</For>
          </div>

          {/* MS Angle */}
          {tab() === "ms-angle" && (
            <div class="pt-panel">
              <div class="pt-panel-header">
                <h2>MS Equal Angle — IS 2062 / IS 808</h2>
                <p>Reference grades: E250 / E350 &nbsp;|&nbsp; Confirm designation, dimensions and length against the applicable order standard</p>
              </div>
              <div class="pt-table-wrap">
                <table class="pt-table">
                  <thead><tr><th>Size (mm × mm × mm)</th><th>Wt / Ft (kg)</th><th>Wt / Mtr (kg)</th><th>Wt 6m Bar (kg)</th></tr></thead>
                  <tbody>
                    <For each={MS_ANGLE_EQUAL}>{(r) => (
                      <tr>
                        <td><strong>{r.size}</strong></td>
                        <td>{r.wt_ft}</td>
                        <td>{r.wt_m}</td>
                        <td>{(parseFloat(r.wt_m) * 6).toFixed(2)}</td>
                      </tr>
                    )}</For>
                  </tbody>
                </table>
              </div>
              <div class="pt-note">For an unequal-angle requirement, state the leg dimensions, thickness, grade, standard and length. Availability and theoretical mass must be confirmed for the requested designation.</div>
              <ProductReviews product="MS Angle" />
            </div>
          )}

          {/* ISMC Channel */}
          {tab() === "ismc" && (
            <div class="pt-panel">
              <div class="pt-panel-header">
                <h2>ISMC Channel — IS 2062 / IS 808</h2>
                <p>Reference grade: E250 &nbsp;|&nbsp; Confirm designation, dimensions and length against the applicable order standard</p>
              </div>
              <div class="pt-table-wrap">
                <table class="pt-table">
                  <thead><tr><th>Designation</th><th>Depth (mm)</th><th>Flange Width (mm)</th><th>Web Thickness (mm)</th><th>Wt / Mtr (kg)</th></tr></thead>
                  <tbody>
                    <For each={ISMC}>{(r) => (
                      <tr>
                        <td><strong>{r.desig}</strong></td>
                        <td>{r.depth}</td><td>{r.flange}</td><td>{r.web}</td><td>{r.wt_m}</td>
                      </tr>
                    )}</For>
                  </tbody>
                </table>
              </div>
              <ProductReviews product="ISMC Channel" />
            </div>
          )}

          {/* ISMB Beam */}
          {tab() === "ismb" && (
            <div class="pt-panel">
              <div class="pt-panel-header">
                <h2>ISMB Beam — IS 2062 / IS 808</h2>
                <p>Reference grade: E250 &nbsp;|&nbsp; Confirm designation, dimensions and length against the applicable order standard</p>
              </div>
              <div class="pt-table-wrap">
                <table class="pt-table">
                  <thead><tr><th>Designation</th><th>Depth (mm)</th><th>Flange Width (mm)</th><th>Web Thickness (mm)</th><th>Wt / Mtr (kg)</th></tr></thead>
                  <tbody>
                    <For each={ISMB}>{(r) => (
                      <tr>
                        <td><strong>{r.desig}</strong></td>
                        <td>{r.depth}</td><td>{r.flange}</td><td>{r.web}</td><td>{r.wt_m}</td>
                      </tr>
                    )}</For>
                  </tbody>
                </table>
              </div>
              <ProductReviews product="ISMB Beam" />
            </div>
          )}

          {/* ERW Pipe */}
          {tab() === "erw-pipe" && (
            <div class="pt-panel">
              <div class="pt-panel-header">
                <h2>ERW Pipe Wall Thickness — IS 1239 (Part 1)</h2>
                <p>Reference dimensions in millimetres &nbsp;|&nbsp; State black or galvanized finish, grade and order standard for confirmation</p>
              </div>
              <div class="pt-table-wrap">
                <table class="pt-table">
                  <thead><tr><th>NB (mm)</th><th>OD (mm)</th><th>Light (mm)</th><th>Medium (mm)</th><th>Heavy (mm)</th></tr></thead>
                  <tbody>
                    <For each={ERW_PIPE}>{(r) => (
                      <tr>
                        <td><strong>{r.nb}</strong></td>
                        <td>{r.od}</td><td>{r.light}</td><td>{r.medium}</td><td>{r.heavy}</td>
                      </tr>
                    )}</For>
                  </tbody>
                </table>
              </div>
              <ProductReviews product="ERW Pipe" />
            </div>
          )}

          {/* TMT */}
          {tab() === "tmt" && (
            <div class="pt-panel">
              <div class="pt-panel-header">
                <h2>TMT / CRS Reinforcement Bars — IS 1786</h2>
                <p>Reference grade designations: Fe 500 / Fe 500D / Fe 550D / Fe 600 &nbsp;|&nbsp; Confirm the applicable IS 1786 requirements and source per order</p>
              </div>
              <div class="pt-table-wrap">
                <table class="pt-table">
                  <thead><tr><th>Diameter (mm)</th><th>Theoretical wt / m (kg)</th><th>Theoretical wt / 12 m (kg)</th><th>Reference grades</th></tr></thead>
                  <tbody>
                    <For each={TMT_BARS}>{(r) => (
                      <tr>
                        <td><strong>{r.dia} mm</strong></td>
                        <td>{r.wt_m}</td>
                        <td>{(parseFloat(r.wt_m) * 12).toFixed(2)}</td>
                        <td>{r.grade}</td>
                      </tr>
                    )}</For>
                  </tbody>
                </table>
              </div>
              <ProductReviews product="TMT Bars" />
            </div>
          )}

          {/* MS Flat */}
          {tab() === "ms-flat" && (
            <div class="pt-panel">
              <div class="pt-panel-header">
                <h2>MS Flat Bar — IS 2062</h2>
                <p>Width × thickness in millimetres &nbsp;|&nbsp; Reference grade: E250 &nbsp;|&nbsp; Confirm dimensions and source per order</p>
              </div>
              <div class="pt-table-wrap">
                <table class="pt-table">
                  <thead><tr><th>Size W×T (mm)</th><th>Wt / Mtr (kg)</th><th>Wt 6m Bar (kg)</th></tr></thead>
                  <tbody>
                    <For each={MS_FLAT}>{(r) => (
                      <tr><td><strong>{r.size}</strong></td><td>{r.wt_m}</td><td>{(parseFloat(r.wt_m)*6).toFixed(2)}</td></tr>
                    )}</For>
                  </tbody>
                </table>
              </div>
              <ProductReviews product="MS Flat Bar" />
            </div>
          )}

          {/* MS Round */}
          {tab() === "ms-round" && (
            <div class="pt-panel">
              <div class="pt-panel-header">
                <h2>MS Round Bar — IS 2062</h2>
                <p>Theoretical mass reference only &nbsp;|&nbsp; State the exact material grade and governing standard in the enquiry</p>
              </div>
              <div class="pt-table-wrap">
                <table class="pt-table">
                  <thead><tr><th>Diameter (mm)</th><th>Wt / Mtr (kg)</th><th>Wt 6m Bar (kg)</th></tr></thead>
                  <tbody>
                    <For each={MS_ROUND}>{(r) => (
                      <tr><td><strong>{r.dia} mm</strong></td><td>{r.wt_m}</td><td>{(parseFloat(r.wt_m)*6).toFixed(2)}</td></tr>
                    )}</For>
                  </tbody>
                </table>
              </div>
              <ProductReviews product="MS Round Bar" />
            </div>
          )}

          {/* MS Square */}
          {tab() === "ms-square" && (
            <div class="pt-panel">
              <div class="pt-panel-header">
                <h2>MS Square Bar — IS 2062</h2>
                <p>Reference grade: E250 &nbsp;|&nbsp; Confirm size, tolerances, length and source per order</p>
              </div>
              <div class="pt-table-wrap">
                <table class="pt-table">
                  <thead><tr><th>Size (mm × mm)</th><th>Wt / Mtr (kg)</th><th>Wt 6m Bar (kg)</th></tr></thead>
                  <tbody>
                    <For each={MS_SQUARE}>{(r) => (
                      <tr><td><strong>{r.size}×{r.size}</strong></td><td>{r.wt_m}</td><td>{(parseFloat(r.wt_m)*6).toFixed(2)}</td></tr>
                    )}</For>
                  </tbody>
                </table>
              </div>
              <ProductReviews product="MS Square Bar" />
            </div>
          )}

          {/* SS Pipe Schedule */}
          <section class="pt-panel" id="ss-pipe-schedule-chart" ref={chart} tabindex="-1"
            aria-labelledby="ss-pipe-chart-title" hidden={interactive() && tab() !== "ss-pipe"}>
              <div class="pt-panel-header">
                <h2 id="ss-pipe-chart-title">Stainless Steel Pipe Dimensional Reference — ASME B36.19M / B36.10M</h2>
                <p>Outside diameter and nominal wall thickness in millimetres. Schedule 10S, 40S and 80S are B36.19M designations; Schedule 160 dimensions shown here are referenced from B36.10M. Confirm the required standard edition in the purchase specification.</p>
              </div>
              <div class="pt-table-wrap">
                <table class="pt-table">
                  <thead><tr><th>NPS</th><th>OD (mm)</th><th>SCH 10S (mm)</th><th>SCH 40S (mm)</th><th>SCH 80S (mm)</th><th>SCH 160 (mm)</th></tr></thead>
                  <tbody>
                    <For each={SS_PIPE_SCHEDULE}>{(r) => (
                      <tr>
                        <td><strong>{r.nps}</strong></td>
                        <td>{r.od}</td><td>{r.sch10s}</td><td>{r.sch40s}</td><td>{r.sch80s}</td><td>{r.sch160}</td>
                      </tr>
                    )}</For>
                  </tbody>
                </table>
              </div>
              <div class="pt-note">
                <strong>Use as a dimensional reference, not an availability or pressure table.</strong> NPS is a nominal pipe designation and is not the measured outside diameter for the sizes shown. Schedule identifies a nominal wall-thickness series; it does not independently establish allowable working pressure. Pipe dimensions are distinct from tube dimensions. Verify the selected dimensions against the current applicable ASME standard and the governing purchase specification before ordering.
              </div>
              <Show when={tab() === "ss-pipe"}><ProductReviews product="SS Seamless Pipe" /></Show>
          </section>

          <div class="pt-cta">
            <h3>Need a quote for any of these products?</h3>
            <p>Contact our team with the product specification, dimensions, quantity, documentation requirements and delivery location for an order-specific response.</p>
            <div class="pt-cta-btns">
              <a href="/#contact" class="btn btn-primary">Send Enquiry →</a>
              <a href="tel:+919998280619" class="btn btn-outline">📞 +91 99982 80619</a>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
