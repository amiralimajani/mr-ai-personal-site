/* =========================================================
   MR.AI — Shared layout (header / footer / floating actions)
   شماره تماس، آیدی تلگرام و واتس‌اپ فقط در همین فایل تغییر کند.
   ========================================================= */

const CONFIG = {
  phone: "09964869288",
  phoneFa: "۰۹۹۶۴۸۶۹۲۸۸",
  telegram: "amiralimajani",
  whatsapp: "989964869288",
  email: "amiral13@amiralimajani.ir"
};

const PAGES = [
  { id: "home", label: "خانه", href: "index.html" },
  { id: "services", label: "خدمات", href: "services.html" },
  { id: "portfolio", label: "نمونه‌کارها", href: "portfolio.html" },

  { id: "packages", label: "پکیج‌ها", href: "packages.html" },
  { id: "about", label: "درباره", href: "about.html" },
  { id: "resume", label: "رزومه", href: "resume.html" },
  { id: "contact", label: "تماس", href: "contact.html" }
];

const currentPage = document.body.dataset.page || "";

/* ---------- Header ---------- */
const headerHost = document.getElementById("site-header");
if (headerHost) {
  headerHost.innerHTML = `
  <header class="header" id="header">
    <div class="container header__inner">
      <a href="index.html" class="brand" aria-label="MR.AI">
        <span class="brand__mark">MR<span>.</span>AI</span>
        <span class="brand__sub">تولید محتوا با هوش مصنوعی</span>
      </a>

      <nav class="nav nav--wide" id="nav" aria-label="منوی اصلی">
        ${PAGES.map(
          (p) =>
            `<a href="${p.href}" class="nav__link${
              p.id === currentPage ? " is-active" : ""
            }">${p.label}</a>`
        ).join("")}
        <a href="tel:${CONFIG.phone}" class="btn btn--primary nav__cta" dir="ltr">${CONFIG.phoneFa}</a>
      </nav>

      <button class="burger" id="burger" aria-label="منو" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
    </div>
  </header>`;
}

/* ---------- Footer ---------- */
const footerHost = document.getElementById("site-footer");
if (footerHost) {
  footerHost.innerHTML = `
  <footer class="footer">
    <div class="container footer__inner">
      <div class="footer__brand">
        <span class="brand__mark">MR<span>.</span>AI</span>
        <p>تولید تیزر، تصویرسازی تجاری، طراحی سایت و اجرای کمپین تبلیغاتی با هوش مصنوعی.</p>
      </div>

      <div class="footer__col">
        <h4>خدمات</h4>
        <a href="services.html">تیزر سینمایی AI</a>
        <a href="services.html">تصویرسازی تجاری</a>
        <a href="services.html">آواتار و صداگذاری</a>
        <a href="services.html">طراحی سایت</a>
        <a href="services.html">ربات تلگرام</a>
      </div>

      <div class="footer__col">
        <h4>دسترسی سریع</h4>
        <a href="portfolio.html">نمونه‌کارها</a>
        <a href="portfolio.html#videos">ویدیوها</a>
        <a href="packages.html">پکیج‌ها</a>
        <a href="about.html">درباره بنیان‌گذار</a>
        <a href="resume.html">رزومه و سوابق کاری</a>
        <a href="index.html#faq">سوالات متداول</a>
      </div>

      <div class="footer__col">
        <h4>ارتباط</h4>
        <a href="tel:${CONFIG.phone}" dir="ltr">${CONFIG.phoneFa}</a>
        <a href="https://t.me/${CONFIG.telegram}" target="_blank" rel="noopener">تلگرام: ${CONFIG.telegram}@</a>
        <a href="https://instagram.com/mr.ai_amirali" target="_blank" rel="noopener">اینستاگرام: mr.ai_amirali@</a>
        <a href="mailto:${CONFIG.email}">${CONFIG.email}</a>
      </div>
    </div>

    <div class="container footer__bottom">
      <p>© <span id="year"></span> MR.AI — تمامی حقوق محفوظ است.</p>
      <p>طراحی و توسعه: MR.AI</p>
    </div>
  </footer>`;
}

/* ---------- Floating actions ---------- */
const fabHost = document.getElementById("site-fab");
if (fabHost) {
  fabHost.innerHTML = `
  <div class="fab">
    <a href="https://t.me/${CONFIG.telegram}" target="_blank" rel="noopener" class="fab__btn fab__btn--tg" aria-label="تلگرام">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M21.94 4.3 18.9 19.1c-.23 1.02-.84 1.27-1.7.79l-4.7-3.47-2.27 2.18c-.25.25-.46.46-.94.46l.33-4.74 8.63-7.8c.37-.33-.08-.52-.58-.19L6.95 12.9l-4.6-1.44c-1-.31-1.02-1 .21-1.48l17.9-6.9c.83-.3 1.56.2 1.48 1.22Z"/></svg>
    </a>
    <a href="tel:${CONFIG.phone}" class="fab__btn fab__btn--phone" aria-label="تماس">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8c1.2 2.4 3.2 4.4 5.6 5.6l1.9-1.9c.3-.3.7-.4 1.1-.2 1.1.4 2.3.6 3.5.6.6 0 1 .4 1 1V19c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.1c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.5.1.4 0 .8-.2 1.1L6.6 10.8Z"/></svg>
    </a>
  </div>`;
}

/* ---------- Shared modal ---------- */
const modalHost = document.createElement("div");
modalHost.innerHTML = `
  <div class="modal" id="modal" aria-hidden="true">
    <div class="modal__backdrop" data-close></div>
    <div class="modal__box" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
      <button class="modal__close" data-close aria-label="بستن">&times;</button>
      <img src="" alt="" id="modalImg" />
      <div class="modal__body">
        <span class="modal__cat" id="modalCat"></span>
        <h3 id="modalTitle"></h3>
        <p id="modalDesc"></p>
        <div class="modal__actions">
          <a href="https://t.me/${CONFIG.telegram}" target="_blank" rel="noopener" class="btn btn--primary">درخواست ویدیو کامل در تلگرام</a>
          <a href="tel:${CONFIG.phone}" class="btn btn--outline">تماس: ${CONFIG.phoneFa}</a>
        </div>
      </div>
    </div>
  </div>
  <div class="toast" id="toast"></div>`;
document.body.appendChild(modalHost);
