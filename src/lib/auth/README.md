# Authentication utilities

Admin sign-in loads the admin email and scrypt password hash from MongoDB's `admin_users` collection. The password hash is excluded from normal model queries. Run `npm run admin:setup` to create or replace the configured admin account. The session signing secret remains server-only in `.env.local` and is never stored in MongoDB or exposed to the client.

Customer OTP authentication and staff account management still need their own implementation.
