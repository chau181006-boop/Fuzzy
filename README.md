# Fuzzy React/Vite + Backend

Dự án này đã được chuyển từ bộ HTML tĩnh `fuzzy.zip` sang React/Vite.

## Cấu trúc chính

- `src/pages/staticPages.ts`: toàn bộ các trang HTML đã được đưa vào React route.
- `src/App.tsx`: điều hướng SPA cho các trang `.html` cũ.
- `public/assets`: toàn bộ CSS, JS, hình ảnh từ template Fuzzy.
- `backend/server.js`: backend NodeJS thuần, cung cấp API.
- `backend/data/products.json`: dữ liệu sản phẩm mẫu lấy từ giao diện Fuzzy.

## Cách chạy

Mở thư mục `Fuzzy` bằng VS Code, sau đó chạy:

```bash
npm install
npm run dev
```

Mở thêm một terminal khác để chạy backend:

```bash
npm run backend
```

Hoặc chạy cả frontend và backend cùng lúc:

```bash
npm run dev:full
```

## Các API đã có

- `GET /api/health`
- `GET /api/products`
- `GET /api/product/:slug`
- `GET /api/products/:slug`
- `GET /api/categories`
- `POST /api/cart`

Trang demo gọi API: `http://localhost:5173/products-api`

## Ghi chú

Các đường dẫn cũ như `login.html`, `landing.html`, `cart.html`, `checkout.html`, `product-details.html` vẫn dùng được trong React/Vite.

## Cấu trúc React đã tách pages

- `src/pages/`: mỗi trang HTML cũ được chuyển thành một component `.tsx` riêng, ví dụ `LoginPage.tsx`, `CartPage.tsx`, `ShopPage.tsx`.
- `src/App.tsx`: import toàn bộ trang trong `src/pages` và khai báo route tương ứng với các file `.html` cũ.
- `src/components/StaticHtmlPage.tsx`: component dùng chung để render HTML giao diện cũ và khởi tạo lại hiệu ứng của template.
- `backend/`: server API NodeJS cho sản phẩm và danh mục.
