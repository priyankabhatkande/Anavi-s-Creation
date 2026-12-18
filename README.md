# Anavi's Creation

Anavi's Creation is a single-vendor women's clothing e-commerce project for customers in India. This repository contains the initial application foundation; customer, product, order, payment, and staff workflows will be implemented in later stages.

## Technology stack

- Next.js App Router and Node.js Route Handlers
- TypeScript with strict checking
- MongoDB with Mongoose
- REST API under `/api/v1`
- Tailwind CSS
- AWS S3 for product image objects; MongoDB stores object keys and image metadata
- npm

## Architecture

The application is a modular monolith. One Next.js application owns the storefront, staff surfaces, and REST Route Handlers. Route handlers should remain thin, call business services, and leave MongoDB access to repositories/data access. Database and AWS access are server-only. There is no separate Express server or microservice.

The source of truth is in `docs/`: PRD v1.2, System Design & Architecture v1.0, Database Design v1.0, and API Design v1.0. Conventions include INR amounts as integer paise, server-calculated prices and stock, standardized API envelopes, and private S3 storage by default. Provider choices and several business policies remain open in the documents.

## Folder structure

```text
src/
  app/
    (store)/                 Storefront: home, login, dashboard, products, cart, wishlist, checkout, orders, profile
    admin/                    Admin: dashboard, products, categories, inventory, orders, customers
    product-manager/          Product Manager: products, inventory
    api/v1/health/             Versioned health endpoint
    layout.tsx
    globals.css
    not-found.tsx
  components/                 ui, layout, shared, forms
  config/                     Validated environment configuration
  constants/                  Shared application constants
  lib/                        db, aws, auth
  middleware/                 Auth and policy helpers (future)
  models/                     Mongoose schemas (future)
  repositories/               MongoDB data access (future)
  services/                   Business logic (future)
  types/                      Shared TypeScript types
  utils/                      API responses, validation, shared utilities
  validations/                Reusable Zod schemas (future)
public/                       images, icons, logo assets
docs/                         Project design documents
tests/                        Automated tests
```

The feature route directories are reserved for the next implementation stages. No business routes are exposed yet.

## Requirements and installation

Use Node.js 20.9 or newer (Node 22 LTS recommended) and npm 10 or newer.

```bash
npm install
Copy-Item .env.example .env.local
```

Edit `.env.local` with local values. Never commit `.env` or `.env.local`.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NODE_ENV` | Runtime environment |
| `NEXT_PUBLIC_APP_URL` | Public application origin |
| `MONGODB_URI` | Server-only MongoDB connection string |
| `AUTH_SESSION_SECRET` | Server-only secret reserved for session implementation |
| `AWS_REGION` | AWS region for S3 |
| `AWS_S3_BUCKET` | S3 bucket name |
| `AWS_ACCESS_KEY_ID` | Optional local AWS credential; prefer IAM roles in production |
| `AWS_SECRET_ACCESS_KEY` | Optional local AWS credential; never expose or commit |

Only `NEXT_PUBLIC_` variables may be exposed to browsers. Never place database URIs, session secrets, or AWS credentials in that namespace. Zod validation lives in `src/config/env.ts`.

## MongoDB setup

Run MongoDB locally or create a managed deployment. Set `MONGODB_URI`, for example `mongodb://127.0.0.1:27017/anavis_creation`. `connectToDatabase()` reuses the Mongoose connection during development hot reloads and clears the cached promise after connection failures. Domain schemas are intentionally deferred to the database-model task.

## AWS S3 configuration

The server-only S3 utility uses the AWS credential provider chain, with optional explicit credentials for local development, and can generate short-lived presigned PUT URLs. Keep the bucket private by default, apply least-privilege IAM, and decide on the public asset delivery model before production. MongoDB stores object keys and image metadata, not image bytes or expiring signed URLs. Product upload APIs are not implemented.

## Admin sign-in setup

Configure the first admin by running `npm run admin:setup` in an interactive terminal after setting `MONGODB_URI` in `.env.local`. The command asks for an admin email and password (password input is hidden), then stores the account and a scrypt password hash in MongoDB's `admin_users` collection. Only the session signing secret stays in `.env.local`; never commit that file. Running setup again replaces the single configured admin account. After setup, restart the app and sign in at `/admin/login`; the protected starter dashboard is at `/admin/dashboard`. Run `npm run admin:migrate` once to move an existing `ADMIN_LOGIN_EMAIL` and `ADMIN_LOGIN_PASSWORD_HASH` from `.env.local` into MongoDB. The forgot-password control currently directs the admin to the store owner; email-based password reset and admin account management are not implemented.

## Development commands

```bash
npm run dev
npm run lint
npm run type-check
npm test
```

## Build and production

```bash
npm run build
npm start
```

Provide production secrets through the hosting platform's secret manager and run a production build before deployment.

## API base URL

`/api/v1` (local: `http://localhost:3000/api/v1`). `GET /api/v1/health` returns an application status response. Other business APIs are deferred.

## Development roadmap

1. Foundation: models, observability, and shared API conventions.
2. Identity and roles: customer OTP, staff sessions, and server-side authorization.
3. Catalogue: categories, products, variants, inventory, and S3 upload.
4. Shopping: addresses, cart, wishlist, checkout, and coupons.
5. Orders and payments: idempotent orders, COD, provider integration, and verified webhooks.
6. Operations: staff dashboards, fulfillment, courier tracking, and notifications.
7. After-sales: cancellations, returns, exchanges, and refunds.
8. Quality and launch: automated tests, security review, backups, monitoring, and deployment.

Confirm open provider selections and policies in the design documents before implementing affected production integrations.
