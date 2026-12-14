# Aquino Accounting — local design preview

Adapted from the [Magic Patterns design export](https://www.magicpatterns.com/os/coPBuzhwzdhd97cPyz8Xe7?file=utaEa2psSfGJLEY15N2Xr6). This React/Vite design preview is deployed separately from the live WordPress site; it does not update that site.

## Preview

1. `npm install`
2. `npm run dev`
3. Open the local URL printed by Vite (normally `http://localhost:5173/`).

The homepage and `/nonprofit-accounting-form-990/` are ready for design review. The five other service pages await approved copy.

The contact form on both preview pages opens a prefilled email draft to Luz; it does not submit to a server or store visitor data. A verified form service or mail-delivery integration is needed before treating it as a direct-submit form.

The “Meet the team” section currently shows text-only cards for Andrew, Rebeca, and Chris. Real employee photos have not been supplied. The former illustrated flip-card version can be restored from commit `4ac467c`; its illustration files remain in the repository.

Uses the client-approved brand-kit palette, Fraunces headings, Libre Franklin body text, and the provided navy logo. Luz's About section uses the original `Luz Aquino-Darezzi.png` supplied in the workspace, copied to `public/images/luz-aquino-darezzi.png`. The hero and feature images from the Magic Patterns reference are temporary design imagery, **not photos of Luz or her clients**. The team cards are text-only until real photos of Andrew, Rebeca, and Chris are provided; the earlier illustrations remain in `public/images/` but are not displayed or presented as employee likenesses. Add the welcome video before launch. The carousel uses only the six original testimonial cards supplied individually, in the supplied order and with the wording visible on those cards. No reviewer portraits were supplied as individual files, so the carousel uses initials. "Let's Chat" is disabled until Luz provides the actual Microsoft Bookings URL; add it to `src/shared/site/site.ts`. The preview is marked `noindex, nofollow`.

The service-card backgrounds are temporary [Unsplash](https://unsplash.com/license) stock images, not Aquino team or client photos. Source photo IDs: nonprofit `photo-1556761175-b413da4baf72`, tax `photo-1554224154-22dec7ec8818`, bookkeeping `photo-1554224155-6726b3ff858f`, payroll `photo-1497366811353-6870744d04b2`, advisory `photo-1454165804606-c3d57bc86b40`, automation `photo-1519389950473-47ba0277781c`.
