# Product & Employee Management API (NestJS + TypeORM + PostgreSQL)

## Student Details

| Field      | Value                      |
| ---------- | ------------------         |
| SL         |                            |
| Name       | `MD Jisan Ahmmed Jim`      |
| Student ID | `<22-48674-3>`             |
| Section    | `<B>`                      |

## Prerequisites

- Node.js v22+
- pnpm
- PostgreSQL
- Redis (the app's Bull queue module connects to it on startup)

## Setup

```bash
pnpm install
cp .env.example .env     # then edit DB_* values in .env
```

### Database setup

1. Create an empty PostgreSQL database matching `DB_DATABASE` in `.env`:

   ```sql
   CREATE DATABASE shop_db;
   ```

2. Create the `products` and `employees` tables:

   ```bash
   pnpm run migration:run
   ```

### Run

```bash
pnpm start:dev      # development (watch mode)
pnpm build && pnpm start:prod
```

The server listens on `http://localhost:5001` (set by `PORT`). Swagger UI: `http://localhost:5001/api`.

## Endpoints

### Products — `/products`

| Method | Endpoint        | Description                    |
| ------ | --------------- | ------------------------------ |
| POST   | `/products`     | Create and save a product      |
| GET    | `/products`     | Return all saved products      |
| GET    | `/products/:id` | Return the product with the ID |
| PATCH  | `/products/:id` | Update the product with the ID |
| DELETE | `/products/:id` | Delete the product with the ID |

Body (POST): `{ "name": "Notebook", "category": "Stationery", "price": 120.5, "quantity": 25 }`

### Employees — `/employees`

| Method | Endpoint         | Description                     |
| ------ | ---------------- | ------------------------------- |
| POST   | `/employees`     | Create and save an employee     |
| GET    | `/employees`     | Return all saved employees      |
| GET    | `/employees/:id` | Return the employee with the ID |
| PATCH  | `/employees/:id` | Update the employee with the ID |
| DELETE | `/employees/:id` | Delete the employee with the ID |

Body (POST): `{ "name": "Jane Doe", "email": "jane@example.com", "phone": "01712345678", "password": "dummy123", "age": 28, "yearsOfWorking": 4 }`

Passwords are hashed with argon2 and never returned in responses.

## Screenshots

Postman screenshots are in the [screenshots/](screenshots/) folder (`01-create.png` … `07-confirm-delete.png`).
