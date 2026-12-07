# Product reviews

The same review component is used on every Abstergo laptop and Loomic detail page.
Existing content outside that section is unchanged.

## Preview without a backend

Run the website normally. Two visibly labeled example reviews appear for each
product. You can choose a star rating, write a demo review, save it, reload, and
edit it. Demo reviews stay in that browser under a separate key per product.
They are not real customer testimonials and are not shared with other visitors.
Demo photos and videos are disabled. Browser storage must be enabled to save a demo.
The API explicitly selects this mode only when backend credentials are absent;
backend errors do not silently turn into sample reviews.

## Shared customer reviews on Vercel

1. Create a Supabase project. Run `setup/supabase.sql` in its SQL editor.
2. Enable email OTP authentication and configure email delivery. The email template
   should include the numeric token (`{{ .Token }}`) because this website uses a code form.
3. Add these server environment variables in Vercel and redeploy:
   - `SUPABASE_URL`: your Supabase project URL.
   - `SUPABASE_SERVICE_ROLE_KEY`: the project service-role key.
   - `REVIEW_OWNER_EMAIL`: the account allowed to approve, remove and verify purchases.
4. Open a product detail page. Click **Sign in to write a review**, enter an email
   code, and submit a rating and review. New submissions and edits remain pending.
5. Sign in with REVIEW_OWNER_EMAIL on that product page. Approve the review to make
   it visible to all customers. Mark it verified only after checking the purchase.

When these credentials are configured, all examples disappear and only database
reviews are shown. An empty live catalog correctly shows “No published reviews yet.”
To display existing real feedback, migrate its records into `product_reviews`
using the keys below; real feedback is not included in this source ZIP.

## Product keys and permissions

- Abstergo laptops: `abstergo-1` through `abstergo-9`.
- Loomic: the existing product slug, such as `voltis-power-ultra`.
- The same product's card and detail page share a product record; review keys
  remain distinct across the two collections.
- Public visitors see published feedback and its aggregate rating.
- Writers can see and edit their own pending feedback, once per product.
- The configured owner can approve, remove, or confirm purchases; only the writer
  can edit review text. A writer's edit returns the review to pending approval.
- Purchase verification is an explicit owner action, never assigned automatically.
- Database and media access use server routes. The service-role key must never
  be exposed in NEXT_PUBLIC variables or committed to GitHub.

Customer media supports JPG, PNG, WebP, MP4, and WebM, up to four files and **3 MB
combined** per submission. The private storage bucket keeps review media behind
the same read permissions as the review. This stays within Vercel's request size
limit; larger uploads require a direct-to-storage upload integration.

The review list shows six published reviews per page, with rating filters and
newest/highest/lowest sorting. The database currently fetches the latest 100
reviews per product. Increase this with server-side pagination when needed.

Run `npm test` and `npm run build` before deploying. Review policy, product-key
isolation, preview labeling, and filtering/sorting are covered by tests.
