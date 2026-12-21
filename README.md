# MR.AI — Personal & Studio Website

Static, multi-page website for **MR.AI** — an AI content and advertising studio founded by **Amirali Majani**.
Pure HTML, CSS and vanilla JavaScript. No build step, no dependencies.

Pages: `index.html` (home), `about.html`, `services.html`, `portfolio.html`, `resume.html`, `packages.html`, `contact.html`.

## Run

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8080
```

Then open `http://127.0.0.1:8080`.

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

## Notes

- Fonts come from Google Fonts (Vazirmatn). An internet connection is needed for the exact typeface.
- All text and contact details are inside the HTML files. Edit them directly.
- No analytics, cookies or tracking.

---

# وب‌سایت شخصی و استودیو MR.AI

سایت چندصفحه‌ای و استاتیک برای **MR.AI** (استودیو تولید محتوا و تبلیغات با هوش مصنوعی) — بنیان‌گذار: **امیرعلی معجنی**.
با HTML، CSS و JavaScript خالص نوشته شده؛ بدون build و بدون وابستگی.

## اجرا

فایل `index.html` را در مرورگر باز کنید، یا پوشه را سرو کنید:

```bash
python -m http.server 8080
```

## صفحه‌ها

`index.html` (خانه)، `about.html` (درباره ما)، `services.html` (خدمات)، `portfolio.html` (نمونه‌کارها)،
`resume.html` (رزومه)، `packages.html` (پکیج‌ها)، `contact.html` (تماس).

## ویرایش

- متن‌ها و راه‌های تماس داخل فایل‌های HTML هستند.
- استایل‌ها در `assets/css/style.css` و اسکریپت‌ها در `assets/js/` قرار دارند.
- تصاویر در `assets/img/` هستند. برای جایگزینی، فایل را با همان نام عوض کنید.
