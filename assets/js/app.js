/* =========================================================
   MR.AI — Interactions
   تنظیمات شماره/آیدی در assets/js/layout.js (CONFIG) است.
   ========================================================= */

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

const faDigits = (str) => String(str).replace(/[0-9]/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);

/* ---------- Header / burger ---------- */
const headerEl = $("#header");
const navEl = $("#nav");
const burgerEl = $("#burger");

const closeMenu = () => {
  if (!navEl || !burgerEl) return;
  navEl.classList.remove("is-open");
  burgerEl.classList.remove("is-open");
  burgerEl.setAttribute("aria-expanded", "false");
};

const onScrollHeader = () => {
  if (!headerEl) return;
  headerEl.classList.toggle("is-stuck", window.scrollY > 24);
};
window.addEventListener("scroll", onScrollHeader, { passive: true });
onScrollHeader();

if (burgerEl && navEl) {
  burgerEl.addEventListener("click", () => {
    const open = navEl.classList.toggle("is-open");
    burgerEl.classList.toggle("is-open", open);
    burgerEl.setAttribute("aria-expanded", String(open));
  });
}

document.addEventListener("click", (e) => {
  if (!navEl || !burgerEl) return;
  if (!navEl.contains(e.target) && !burgerEl.contains(e.target)) closeMenu();
});

/* ---------- Reveal on scroll ---------- */
const revealEls = $$(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-in"));
}

/* ---------- Counters ---------- */
const counters = $$("[data-count]");
const animateCounter = (el) => {
  const target = Number(el.dataset.count) || 0;
  const suffix = el.dataset.suffix || "";
  const duration = 1400;
  const start = performance.now();

  const tick = (now) => {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = faDigits(Math.round(target * eased)) + suffix;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

if (counters.length) {
  if ("IntersectionObserver" in window) {
    const cio = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            cio.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach((c) => cio.observe(c));
  } else {
    counters.forEach((c) => (c.textContent = faDigits(c.dataset.count) + (c.dataset.suffix || "")));
  }
}

/* ---------- Accordion ---------- */
$$(".acc").forEach((acc) => {
  const head = $(".acc__head", acc);
  const body = $(".acc__body", acc);
  if (!head || !body) return;

  head.addEventListener("click", () => {
    const isOpen = acc.classList.contains("is-open");

    $$(".acc").forEach((other) => {
      other.classList.remove("is-open");
      const ob = $(".acc__body", other);
      if (ob) ob.style.maxHeight = null;
    });

    if (!isOpen) {
      acc.classList.add("is-open");
      body.style.maxHeight = body.scrollHeight + "px";
    }
  });
});

/* ---------- Shared gallery modal ---------- */
const modal = $("#modal");
const modalImg = $("#modalImg");
const modalTitle = $("#modalTitle");
const modalDesc = $("#modalDesc");
const modalCat = $("#modalCat");

const openModal = (data) => {
  if (!modal) return;
  if (modalImg) {
    modalImg.src = data.img;
    modalImg.alt = data.title;
  }
  if (modalTitle) modalTitle.textContent = data.title;
  if (modalDesc) modalDesc.textContent = data.desc;
  if (modalCat) modalCat.textContent = data.cat;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
};

const closeModal = () => {
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
};

$$("[data-title]").forEach((card) => {
  card.addEventListener("click", () => {
    openModal({
      title: card.dataset.title,
      desc: card.dataset.desc,
      img: card.dataset.img,
      cat: card.closest(".cert-card")
        ? "گواهینامه تخصصی"
        : card.querySelector(".work__cat")?.textContent || "نمونه‌کار"
    });
  });
});

$$("[data-close]").forEach((el) => el.addEventListener("click", closeModal));

/* ---------- Portfolio filters ---------- */
const filterBtns = $$("[data-filter]");
const shots = $$(".shot");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
    shots.forEach((shot) => {
      const match = filter === "all" || shot.dataset.cat === filter;
      shot.classList.toggle("is-hidden", !match);
    });
  });
});

/* ---------- Lightbox ---------- */
const lightbox = $("#lightbox");
const lightboxImg = $("#lightboxImg");
const lightboxCap = $("#lightboxCap");
let lightboxItems = [];
let lightboxIndex = 0;

const visibleShots = () => shots.filter((s) => !s.classList.contains("is-hidden"));

const showLightbox = (index) => {
  lightboxItems = visibleShots();
  if (!lightboxItems.length || !lightboxImg) return;
  lightboxIndex = (index + lightboxItems.length) % lightboxItems.length;
  const shot = lightboxItems[lightboxIndex];
  const img = shot.querySelector("img");
  lightboxImg.src = shot.dataset.full || img?.src || "";
  lightboxImg.alt = img?.alt || "";
  if (lightboxCap) lightboxCap.textContent = shot.dataset.title || img?.alt || "";
};

if (lightbox) {
  shots.forEach((shot) => {
    shot.addEventListener("click", () => {
      const list = visibleShots();
      showLightbox(list.indexOf(shot));
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
  });

  const closeLightbox = () => {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  $("#lightboxClose")?.addEventListener("click", closeLightbox);
  $(".lightbox__nav--prev")?.addEventListener("click", (e) => {
    e.stopPropagation();
    showLightbox(lightboxIndex - 1);
  });
  $(".lightbox__nav--next")?.addEventListener("click", (e) => {
    e.stopPropagation();
    showLightbox(lightboxIndex + 1);
  });
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") showLightbox(lightboxIndex - 1);
    if (e.key === "ArrowLeft") showLightbox(lightboxIndex + 1);
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
    closeMenu();
  }
});

/* ---------- Toast ---------- */
const toast = $("#toast");
let toastTimer;
const showToast = (msg) => {
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-show"), 4200);
};

/* ---------- Order form → Telegram ---------- */
const form = $("#orderForm");

if (form) {
  const onlyDigits = (v) =>
    v.replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d)).replace(/\D/g, "");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = $("#f-name");
    const phone = $("#f-phone");
    const service = $("#f-service");
    const message = $("#f-message");

    [name, phone].forEach((f) => f && f.classList.remove("is-invalid"));

    if (!name || name.value.trim().length < 3) {
      if (name) {
        name.classList.add("is-invalid");
        name.focus();
      }
      showToast("لطفاً نام و نام خانوادگی را کامل وارد کنید.");
      return;
    }

    const digits = onlyDigits(phone.value);
    if (digits.length < 10) {
      phone.classList.add("is-invalid");
      phone.focus();
      showToast("شماره تماس معتبر نیست. مثال: ۰۹۱۲۳۴۵۶۷۸۹");
      return;
    }

    const text =
      "سلام، درخواست جدید از سایت MR.AI\n" +
      "————————————\n" +
      `👤 نام: ${name.value.trim()}\n` +
      `📞 تماس: ${digits}\n` +
      `🧩 نوع درخواست: ${service ? service.value : "—"}\n` +
      `📝 توضیح: ${message && message.value.trim() ? message.value.trim() : "—"}\n` +
      "————————————\n" +
      "لطفاً در اسرع وقت پاسخ دهید.";

    const url = `https://t.me/${CONFIG.telegram}?text=${encodeURIComponent(text)}`;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }

    window.open(url, "_blank", "noopener");
    showToast("متن پیام کپی شد و تلگرام باز شد؛ فقط دکمه ارسال را بزنید.");
    form.reset();
  });
}

/* ---------- Footer year ---------- */
const yearEl = $("#year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
