# Abstergo Technology

Readable JavaScript source for the current Abstergo website. The page structure,
styles, images, text, animations, product filters, pagination, and interactions
are preserved. This export includes both product collections, sample USD prices,
blog pages, the workstation builder, and the full-animation preference control.
This package includes the latest published changes as of December 8, 2026:
the interactive Solutions hero, straight laptop/platform display, animated
closing call to action, replacement workstation image, and the supplied SVG logo.
Buy now opens Contact. Cart and checkout URLs redirect to Contact.

## Start locally

Use **Node.js 24.x** and npm. Run commands from this folder, alongside package.json:

```sh
npm ci
npm run dev
```

Open http://localhost:3000. To check the production version:

```sh
npm run build
npm start
```

## Deploy through GitHub and Vercel

1. Extract the archive and put this folder's contents in your GitHub repository.
   Include package-lock.json, vercel.json, and the dotfiles. Do not upload
   node_modules or .next.
2. Import the repository into Vercel. Select the Next.js framework preset and
   Node.js 24.x. Set the Root Directory to the folder containing package.json.
3. Use the checked-in Vercel settings: install with `npm ci --include=dev` and
   build with `npm run build`. Leave Output Directory at its default.
4. Deploy. The public website does not require environment variables to build.

If updating an older repository, replace its source with this clean folder;
keep its Git history and any deployment secrets outside the source files.

## Where to edit

| Location                                     | Purpose                                                    |
| -------------------------------------------- | ---------------------------------------------------------- |
| app/page.jsx                                 | Homepage and its animation setup                           |
| app/build-your-workstation/                  | Workstation hero and interactive PC builder                |
| app/xperience/                               | Abstergo Xperience page                                    |
| app/blog/                                    | Blog index and individual article routes                   |
| components/brand/SolutionsHero.jsx           | Interactive Work / Create / Play / Business hero           |
| components/brand/ClosingCTA.jsx              | Animated closing section and advisor CTA                   |
| public/branding/abstergo.svg                 | Supplied vector logo used in the homepage Loomic section   |
| components/SiteHeader.jsx                    | Shared navigation                                          |
| components/ProductsExperience.jsx            | Abstergo/Loomic tabs, filtering, pagination, product cards |
| components/Commerce.jsx                      | Laptop detail pages and related products                   |
| components/brand/LoomicProductExperience.jsx | Loomic product detail pages                                |
| components/brand/                            | Shared branded pages and sections                          |
| lib/products.js                              | Abstergo product records and sample prices                 |
| lib/content/loomic-products.js               | Loomic product records and sample prices                   |
| lib/content/insights.js                      | Blog article content                                       |
| lib/pricing.js                               | Shared USD price formatting                                |
| lib/motion/                                  | Motion preferences and loading logic                       |
| public/                                      | Original images, fonts, and videos                         |
| tests/                                       | Existing review-policy and animation regression checks     |

Prices are stable sample values from $499 to $4,999. Each record has numeric
`price` and `currency` fields; cards and detail pages use that same record.
Replace these records with your backend's product data when integrating the
admin panel. No product administration backend is supplied by this export.

## Source cleanup

The runtime JavaScript and JSX were checked against the published source using
syntax-tree comparison, including rendered JSX whitespace. CSS rule order,
selectors and values are preserved. Original assets are copied without
recompression. Only source formatting and project packaging are changed.

## Formatting and checks

```sh
npm run format
npm run format:check
npm test
npm run build
```

Formatting uses Prettier, two-space indentation, readable JSX, and expanded CSS.
CSS rule order is retained because it affects the current appearance. The
framework uses its normal optimized production build; the source is unminified.
Only runtime files reachable from the application's routes are included.
Unused component copies and hosting-specific scaffolding have been omitted.

## Existing backend boundaries

The workstation quote flow and inquiry preparation retain their current behavior.
They do not submit payments. Buy now sends visitors to Contact.

Product reviews now work across Abstergo and Loomic. The download includes a
labeled browser-only demo for previewing the section. Shared customer reviews,
email sign-in, approval, purchase verification and private media use Supabase.
See [REVIEW-SETUP.md](REVIEW-SETUP.md) for setup, product keys, and migration of
existing feedback. Real reviews and media are stored outside this source ZIP.
