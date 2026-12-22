<div align="center">

# MR.AI — Personal & Studio Website

**Static, multi-page website for MR.AI** — an AI content and advertising studio founded by **Amirali Majani**.

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![No build step](https://img.shields.io/badge/no%20build%20step-dependencies%20free-7C3AED)](#run)

</div>

---

## Highlights

- **Zero dependencies** — pure HTML, CSS and vanilla JavaScript. No framework, no bundler, no `npm install`.
- **Persian, RTL** — the full site is right-to-left with the Vazirmatn typeface.
- **Multi-page** — home, about, services, portfolio, resume, packages and contact.
- **Instant deploy** — works on any static host (GitHub Pages, Netlify, cPanel, Nginx).
- **Private by default** — no analytics, cookies or tracking.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home — hero, services overview, featured work, call to action |
| `about.html` | About the studio and founder |
| `services.html` | Services offered |
| `portfolio.html` | Selected projects and samples |
| `resume.html` | Founder resume and experience |
| `packages.html` | Pricing packages |
| `contact.html` | Contact form and details |

## Run

Open `index.html` in a browser, or serve the folder locally:

```bash
python -m http.server 8080
```

Then open [http://127.0.0.1:8080](http://127.0.0.1:8080).

## Structure

```
├─ index.html … contact.html   Pages (RTL, Persian)
├─ assets/
│  ├─ css/style.css            All styles
│  ├─ js/layout.js             Shared header/footer injection
│  ├─ js/app.js                Interactions (menu, reveal, counters)
│  ├─ img/                     Hero, portfolio, certificates
│  └─ docs/proposal.pdf        Downloadable proposal
```

## Customize

1. **Text and contact details** — edit them directly inside the HTML files.
2. **Styles** — all CSS lives in `assets/css/style.css`.
3. **Scripts** — header/footer are shared through `assets/js/layout.js`; interactions are in `assets/js/app.js`.
4. **Images** — replace files in `assets/img/` keeping the same file names.
5. **Fonts** — loaded from Google Fonts (Vazirmatn). An internet connection is needed for the exact typeface.

## Deploy

Upload the repository to any static host. The site needs no server-side code.

- **GitHub Pages** — Settings → Pages → deploy from the `main` branch root.
- **Nginx / cPanel** — copy all files into the web root.
- **Netlify / Cloudflare Pages** — connect the repository; build command: none, publish directory: `/`.

---

<div dir="rtl">

# وب‌سایت شخصی و استودیو MR.AI

سایت چندصفحه‌ای و استاتیک برای **MR.AI** (استودیو تولید محتوا و تبلیغات با هوش مصنوعی) — بنیان‌گذار: **امیرعلی معجنی**.
با HTML، CSS و JavaScript خالص نوشته شده؛ بدون build و بدون وابستگی.

## مزیت‌ها

- **بدون وابستگی**: نه فریم‌ورک، نه باندلر، نه `npm install`.
- **فارسی و راست‌به‌چپ** با فونت وزیرمتن.
- **چندصفحه‌ای**: خانه، درباره ما، خدمات، نمونه‌کارها، رزومه، پکیج‌ها و تماس.
- **استقرار فوری** روی هر هاست استاتیک (گیت‌هاب پیجز، نتلیفای، سی‌پنل، Nginx).
- **بدون ردیابی**: بدون آنالیتیکس، کوکی یا ابزار رهگیری.

## صفحه‌ها

| فایل | صفحه |
| --- | --- |
| `index.html` | خانه |
| `about.html` | درباره ما |
| `services.html` | خدمات |
| `portfolio.html` | نمونه‌کارها |
| `resume.html` | رزومه |
| `packages.html` | پکیج‌ها |
| `contact.html` | تماس |

## اجرا

فایل `index.html` را در مرورگر باز کنید، یا پوشه را سرو کنید:

```bash
python -m http.server 8080
```

## ویرایش

- متن‌ها و راه‌های تماس داخل فایل‌های HTML هستند.
- استایل‌ها در `assets/css/style.css` و اسکریپت‌ها در `assets/js/` قرار دارند.
- تصاویر در `assets/img/` هستند. برای جایگزینی، فایل را با همان نام عوض کنید.

</div>

---

<div align="center">

Built by **[Amirali Majani](https://github.com/amiralimajani)** · [amiralimajani.ir](https://amiralimajani.ir)

</div>
