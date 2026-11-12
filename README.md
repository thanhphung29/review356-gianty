# Review365 – Next.js

Landing page Review365, chuyển từ 3 file HTML tĩnh (`index.html`, `en.html`, `jp.html`) sang Next.js
(App Router) + `next-intl` + Tailwind 4. Giao diện và hiệu ứng giữ giống bản HTML gốc.

## Chạy

```bash
npm install
npm run dev      # http://localhost:3000  (staging + .env.local)
npm run build    # dùng .env.production
npm start
```

## Ngôn ngữ (next-intl)

| URL   | Locale | `<html lang>` | File chữ              |
| ----- | ------ | ------------- | --------------------- |
| `/`   | `vi`   | `vi`          | `messages/vi.json`    |
| `/en` | `en`   | `en`          | `messages/en.json`    |
| `/jp` | `jp`   | `ja`          | `messages/jp.json`    |

- Cấu hình routing: `i18n/routing.ts`; proxy (middleware): `proxy.ts`.
- Không tự redirect theo `Accept-Language` (giống site cũ: `/` luôn là tiếng Việt).
- URL cũ `/en.html`, `/jp.html`, `/index.html` được redirect 308 (xem `next.config.ts`).
- Key theo ngữ nghĩa, lồng theo section: `header.nav.howItWorks`, `hero.cta`, `contact.formA.phonePlaceholder`,
  `faq.setup.question`, `termsModal.restrictions.items.viruses`… Các chuỗi lặp lại dùng chung một key
  (vd. `marquee.industries.food` cho cả 6 vòng marquee, `hero.cta` cho nút desktop + mobile).
  Một số giá trị chứa HTML (đọc bằng `t.raw`), vd. `hero.title`, `faq.*.question`; `contact.successA.titleStyle` là chuỗi CSS inline theo locale.
  Muốn sửa chữ chỉ cần sửa 3 file JSON.

## Môi trường (staging / production / local)

| Biến                              | `.env.staging`                     | `.env.production`      | `.env.local` (không commit) |
| --------------------------------- | ---------------------------------- | ---------------------- | --------------------------- |
| `NEXT_PUBLIC_GA_ID`               | `G-E5X82EGP5N`                     | `G-6GR9G1RYEH`         |                             |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`  | key staging                        | key prod               | `1x00000000000000000000AA` (demo Cloudflare, luôn qua) |
| `NEXT_PUBLIC_API_BASE`            | `https://dev.review365.vn/api`     | `/api`                 |                             |
| `NEXT_PUBLIC_SITE_URL`            | `https://review365.vn`             | `https://review365.vn` |                             |

| Lệnh | Môi trường |
| --- | --- |
| `npm run dev` | staging (+ `.env.local`) |
| `npm run build:staging` (`APP_ENV=staging next build`) | staging (+ `.env.local`) |
| `npm run build` / `npm start` | production (+ `.env.local`) |

- Next.js chỉ tự đọc `.env.development/.production`; `.env.staging` được nạp trong `next.config.ts` (theo `APP_ENV`, mặc định staging khi `next dev`).
- `.env.local` luôn được ưu tiên cao nhất. Máy deploy **không** được có `.env.local` (nếu không sẽ dùng key Turnstile demo).
- Biến `NEXT_PUBLIC_*` được nhúng lúc build: đổi env thì phải chạy lại `dev`/`build`.
- Form gọi `POST {API_BASE}/contact` và `POST {API_BASE}/contactB`. Ở prod `/api` cần được proxy/rewrite tới backend.

## Cấu trúc

```
app/fonts.ts                 Google Fonts qua next/font (Be Vietnam Pro, Inter, IBM Plex Mono)
app/[locale]/layout.tsx      metadata theo locale, biến font trên <html>, <GoogleAnalytics> (@next/third-parties), OpenAI pixel
app/[locale]/page.tsx        ghép 16 section trong <TermsProvider>
app/globals.css              CSS gốc nguyên văn (Tailwind chỉ nạp theme + utilities, KHÔNG preflight)
components/sections/*        16 section (Server Component, trừ Header/Solutions/Footer/Fab/TermsModal)
components/ui/               Reveal (hiệu ứng hiện khi cuộn), CountUp, TrackedLink (GA), ShareButton
components/hero/HeroVideo    video demo (autoplay / poster cho trình duyệt Zalo, WeChat)
components/contact/ContactForms  form A/B, validation, gửi API, đếm ngược chuyển trang
components/contact/TurnstileField  Cloudflare Turnstile qua @marsidev/react-turnstile (tự tải api.js)
components/fab/useChatWidgets    gắn widget Zalo + Koriva vào cụm nút nổi
components/terms/TermsContext    state modal Điều khoản (link ở Footer <-> modal)
lib/use-client.ts            useHydrated, useClientValue
lib/analytics.ts             track(event, params) -> sendGAEvent (@next/third-parties)
i18n/*, proxy.ts             next-intl
```

### Trang "Công cụ" (`/tools`)

Hướng dẫn và công cụ Google Maps miễn phí cho chủ cửa hàng, đủ 3 ngôn ngữ (`/tools`, `/en/tools`, `/jp/tools`).

| Đường dẫn | Loại | Nội dung |
| --- | --- | --- |
| `/tools` | — | Danh sách 9 mục |
| `/tools/create-business-profile` | Hướng dẫn | Tạo tài khoản Google Business Profile |
| `/tools/google-policies` | Hướng dẫn | Chính sách Google & cập nhật |
| `/tools/review-calculator` | Công cụ | Tính số đánh giá cần để đạt điểm mục tiêu |
| `/tools/change-address` | Hướng dẫn | Đổi địa chỉ |
| `/tools/tracking-link` | Công cụ | Link UTM đo khách + link mời viết đánh giá (Place ID) |
| `/tools/local-business-schema` | Công cụ | Sinh JSON-LD LocalBusiness |
| `/tools/map-embed` | Công cụ | Sinh mã iframe Google Maps + xem trước |
| `/tools/appeal` | Hướng dẫn | Kháng nghị hồ sơ bị tạm ngưng / đánh giá vi phạm |
| `/tools/get-owner-access` | Hướng dẫn | Lấy quyền chủ sở hữu |

- Danh sách mục, icon (Font Awesome, `@fortawesome/free-solid-svg-icons`), loại và link tài liệu Google: `lib/tools.ts` (link Google đã kiểm tra 11/2026, tự thêm `?hl=vi|en|ja`).
- Nội dung (tiêu đề, các bước, lưu ý): `messages/*.json` → `tools.items.<slug>`. Thêm mục mới = thêm vào `lib/tools.ts` + 3 file messages.
- Trang: `app/[locale]/tools/` (layout dùng chung Header/Footer/FAB), công cụ tương tác: `components/tools/`.
- Trang con dùng Tailwind với prefix `tw:`; link `#…` trong Header/Footer/FAB tự trỏ về trang chủ (`components/ui/HomeLink.tsx`).
- GA: nút CTA cuối mỗi trang công cụ gửi `cta_click` với `cta_location: "tools"`.

### Tương tác (React)

Mọi tương tác viết bằng React: state, event handler (`onClick`, `onSubmit`…) và effect có cleanup.

| Tương tác | Ở đâu |
| --- | --- |
| Menu ngôn ngữ (đổi ngôn ngữ không tải lại trang), menu mobile, link nav đang active | `components/sections/Header.tsx` |
| Chuyển tab "Cách hoạt động" | `components/sections/Solutions.tsx` |
| Hiện dần khi cuộn, highlight thẻ khi mở link `#partner-sales` | `components/ui/Reveal.tsx` |
| Đếm số 9.000 → 10.000+ | `components/ui/CountUp.tsx` |
| Form A/B + gửi API | `components/contact/ContactForms.tsx` |
| Turnstile (`<Turnstile>`, tự làm mới token hết hạn; `getFreshToken()` khi gửi form) | `components/contact/TurnstileField.tsx` |
| Modal Điều khoản | `TermsContext` + `TermsModal.tsx` + link trong `Footer.tsx` |
| Copy link thẻ tuyển dụng | `components/ui/ShareButton.tsx` |
| Sự kiện GA (`cta_click`, `zalo_click`, `share_link_click`, `koriva_click`) | `TrackedLink` / `track()` |

Phần duy nhất còn thao tác DOM trực tiếp là `useChatWidgets`: Zalo (iframe) và Koriva (shadow DOM) là DOM của bên thứ ba,
nên được bọc trong effect có cleanup. Script của chúng tải bằng `next/script`; khung Zalo render bằng `createPortal` vào `<body>`.

### Lưu ý giữ độ giống 100%

- Tailwind dùng `prefix(tw)`: viết utility là `tw:flex`, `tw:mt-4`… Không bỏ prefix, nếu không Tailwind sẽ sinh rule cho
  class của CSS gốc trùng tên (vd. `<svg class="ring">` bị dính `box-shadow` của utility `.ring` → viền vuông quanh nút FAB).
- Thứ tự CSS giống bản gốc: lớp "visual polish" **trước**, CSS template **sau** (template thắng khi cùng specificity).
- Bản `jp` có vài rule CSS riêng, được thêm bằng `:where(html[lang="ja"]) …` (cùng specificity với rule gốc).
- Font Be Vietnam Pro / Inter / IBM Plex Mono dùng `next/font/google` (`app/fonts.ts`): tải về lúc build, tự host, preload;
  CSS dùng biến `--font-be-vietnam-pro`, `--font-inter`, `--font-ibm-plex-mono`. Biến được đặt lại trên `<html>` chỉ với tên font chính
  (bỏ font "… Fallback" mà next/font thêm vào) để ký tự thiếu như "→" rơi về font hệ thống giống bản gốc.
- Chuyển ngôn ngữ **không tải lại trang**: `router.replace(pathname, { locale })` của next-intl (giữ vị trí cuộn).
  Koriva đổi ngôn ngữ qua `Koriva.setLocale()`; widget Zalo được tạo một lần và giữ nguyên (lời chào theo ngôn ngữ lúc tải trang đầu).
- Form A/B được chọn ngẫu nhiên khi tải trang (`Math.random() < .5`), như bản gốc. SSR luôn render form A.
