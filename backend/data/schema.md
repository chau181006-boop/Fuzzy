# Fuzzy Local Database Design

This project currently uses JSON files as a small local database. The structure is intentionally close to real database tables so it can be migrated to MongoDB, PostgreSQL, or MySQL later.

## users

Stored in `backend/data/users.json`.

Fields:
- `id`: unique user id.
- `name`: display name.
- `email`: unique login email.
- `phone`: optional phone number.
- `role`: `customer` or `admin`.
- `status`: `pending`, `active`, `blocked`.
- `reviewStatus`: `pending`, `approved`, `rejected`.
- `password`: plain text password for local/demo visibility only.
- `salt`: password hash salt.
- `passwordHash`: hashed password.
- `lastLoginAt`: latest login timestamp.
- `createdAt`: user registration timestamp.
- `updatedAt`: latest profile change timestamp.

## categories

Stored in `backend/data/categories.json`.

Fields:
- `id`: unique category id.
- `name`: category display name.
- `slug`: URL-safe category key.
- `description`: category description.
- `status`: `active` or `inactive`.
- `createdAt`: creation timestamp.

## products

Stored in `backend/data/products.json`.

Fields:
- `id`: unique product id.
- `slug`: URL-safe product key.
- `name`: product display name.
- `category`: current category name.
- `subtitle`: short description.
- `price`: sale price.
- `oldPrice`: optional previous price.
- `rating`: product rating.
- `image`: product image path.
- `description`: long description.

## orders

Stored in `backend/data/orders.json`.

Fields:
- `id`: unique order id.
- `userId`: customer id.
- `items`: products and quantities.
- `total`: order total.
- `status`: `pending`, `approved`, `rejected`, `completed`.
- `adminReviewStatus`: `pending`, `approved`, `rejected`.
- `createdAt`: creation timestamp.
- `updatedAt`: latest update timestamp.

## reviews

Stored in `backend/data/reviews.json`.

This is the admin moderation queue. A review is created when users register, login, update profile, or submit orders.

Fields:
- `id`: unique review id.
- `type`: `USER_REGISTERED`, `USER_LOGIN`, `PROFILE_UPDATED`, `ORDER_SUBMITTED`.
- `status`: `pending`, `approved`, `rejected`.
- `userId`: related user id.
- `snapshot`: user/order data copied at the time of the event.
- `adminNote`: optional admin note.
- `reviewedBy`: admin user id.
- `reviewedAt`: review timestamp.
- `createdAt`: creation timestamp.

Default demo admin:
- Email: `admin@fuzzy.local`
- Password: `admin123`
