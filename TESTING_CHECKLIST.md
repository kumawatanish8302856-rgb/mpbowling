# Release testing checklist

- [ ] Check every page at 360px mobile, tablet, and desktop widths; confirm no clipped content or horizontal scrolling.
- [ ] Navigate to each page directly and refresh it: Home, About, Registration, Events, Notices, Committee, Gallery, News, FAQ, and Contact.
- [ ] Open a Cloudflare Pages preview deployment and repeat direct-route and refresh checks.
- [ ] Throttle Chrome DevTools Network to **Slow 4G**; check loading feedback, images, navigation, and the contact form.
- [ ] Submit a real contact-form enquiry with a valid email only when authorized; confirm delivery and check the spam folder. Automated tests must continue to mock the form service.
- [ ] Tap every email, phone, and external link; confirm phone links offer call on mobile.
- [ ] Open every notice and verify any linked documents download or open correctly.
- [ ] Check dark/light modes if either is supported by the deployed site or system preference.
- [ ] Smoke-test current Chrome, Firefox, Safari, and Edge.
- [ ] Check keyboard-only navigation, visible focus, skip link, FAQ controls, and form validation.
- [ ] Confirm the browser Console has no uncaught errors, failed assets, or Content Security Policy violations.
