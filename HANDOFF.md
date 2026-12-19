# Project Goal & Tech Stack

Build an independent Salla Twilight Component Bundle for reusable storefront sections. The canonical project and GitHub repository are both named `tw-saber-categories`. The bundle is registered in Salla Partners as ID `532902514` and was last observed in private, development status.

The stack is Lit 3.3.1, TypeScript 5.8.3, Vite 6.4.3, pnpm, and the official `@salla.sa/twilight-bundles` SDK and Vite plugins at 0.1.64. Salla mounts the built web components. The bundle does not require a separate server application.

# Current Architecture

- `twilight-bundle.json` declares the bundle metadata, stable component keys, and merchant fields. Each component's `name` matches its folder and generated bundle filename.
- `src/components/shop-by-category/` contains the category grid. It accepts an optional heading and 1–12 merchant-ordered cards with a name, link, and optional image.
- `src/components/offer-banner/` contains the offer banner. It accepts a heading, optional description and photo, and an optional action configured with both a label and a link.
- Each component exports its Lit element from `index.ts`, defines scoped styles in `styles.ts`, and maps and validates the merchant fields in `config.ts`. `src/lib/merchant-fields.ts` holds their shared normalization and URL handling.
- `vite.config.ts` configures Salla's transform, build, and demo plugins. The build writes both component entry files and a shared chunk to the ignored `dist/` directory.
- The sibling `saber-theme` is a separate full theme. The earlier `tw-saber-elements` repository and local checkout were used for initial scaffolding. Continue in `tw-saber-categories`, which is the repository linked to Salla.

# Completed Work

- Created the Salla bundle, linked the private GitHub repository's `main` branch, and set the bundle to private.
- Built and configured **تسوّق حسب التصنيف** and **بانر العروض**. Gemini 4 Hydrogen High designed and implemented both UIs. Codex integrated the manifest and merchant data, reviewed the source, and ran verification.
- Verified both built elements in a local browser with the Salla SDK. The smoke checks covered Arabic RTL and LTR, four viewport widths, keyboard focus, links, missing or failed images, and empty configurations. Verified the category cards' order and the offer button's behavior when configuration is incomplete.
- On 2026-12-14, the authenticated Partners Portal showed both registered components and private development status. This confirms manifest sync. Storefront installation remains unverified.
- The last implementation commit before this handoff is `532f197` on `main`.

# In Progress / Remaining Tasks

1. Resolve private storefront preview. Locate the bundle-specific preview or install route for bundle `532902514`, then verify both elements on a development store with sample merchant settings. Check that the CDN serves the shared chunk along with the element files.
2. Continue with the remaining components once their scope is agreed. A product slider was discussed as a candidate. No additional component was selected or started after the offer banner.
3. When a release is requested, prepare the relevant Salla listing assets and review the intended distribution. The current bundle is a private development bundle.

# Decisions & Constraints

- The deliverable is a standalone Component Bundle. Keep it independent of the full-theme React migration and the sibling theme's code.
- Use Salla's Lit bundle contract. The default export is the component class and the Salla transform plugin supplies registration. Keep published manifest keys and field IDs stable so merchant settings survive changes.
- The project uses Hydrogen High for UI design and implementation, with Codex or the lead agent handling Salla integration and verification. Preserve Arabic-first layout, inherited RTL/LTR, scoped theme tokens, keyboard support, and reduced motion.
- Offer titles are required for rendering. Descriptions and images are optional. A link appears only when its label and URL both validate. A missing or failed image uses the image-free layout. The category grid renders no section when it has no valid cards.
- Keep the linked repository and bundle private during this development phase. The SDK's shareable snapshot workflow creates an externally accessible preview URL. Use the local demo for private UI work until the authenticated storefront flow is confirmed.

# Known Bugs / Blockers

- The Partners Portal shows the bundle and its components. The `Test123` demo editor previously opened but did not list the bundle element under Add Element. Adding that demo store to the private allowlist returned «رابط المتجر غير موجود». The banner was later verified in the Partners Portal, with storefront installation still pending.
- The CLI import flow in version 3.2.72 asked for `twilight.json` when importing an existing bundle repository. Creating a bundle directly through Salla succeeded and produced the correct `twilight-bundle.json` repository. Use the existing registered bundle.
- There is no committed automated test suite or `pnpm test` script. Type checking and the build pass. The prior browser checks were run with a temporary local harness.

# How to Run & Verify

From the `tw-saber-categories` root, use Node.js 22 and pnpm 11. The working environment used Node.js 22.15.0 and pnpm 11.24.0.

```powershell
pnpm install --frozen-lockfile
pnpm typecheck
pnpm build
pnpm dev
```

Vite normally opens the SDK demo. If it does not, append `/node_modules/.salla-temp/index.html` to the local origin printed by Vite. The bare origin may return 404. In the demo, set a heading, a photo, and a valid link on each component, add multiple category cards, check narrow and wide viewports, tab through the links, and remove or break an image to check its fallback. The build should contain `dist/shop-by-category.js`, `dist/offer-banner.js`, and a generated shared chunk.

Required `.env` variables for install, dev, typecheck, and build are **none**. Partner Portal and Salla CLI operations use an authenticated Salla account.

[Private repository](https://github.com/Mahmoud-Walid1/tw-saber-categories) · [Salla Partners bundle](https://portal.salla.partners/themes/532902514?type=bundle)
