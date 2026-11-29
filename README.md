# Book Local public website

A lightweight static website for Book Local, built with semantic HTML, CSS and minimal JavaScript.

## Local preview

From this directory, run:

```sh
python -m http.server 8080
```

Open `http://localhost:8080/`.

## Routes

- `/index.html`
- `/about.html`
- `/contact.html`
- `/privacy-policy.html`
- `/terms-and-conditions.html`
- `/cancellation-refund.html`
- `/account.html`

The `/pricing/` and `/venues/` routes are intentionally not created because actual prices and a public venue listing experience have not been confirmed.

## Before deployment

1. Replace every `[PLACEHOLDER]` and `[PUBLIC_SITE_URL]` with verified information.
2. Replace any draft status text with final, accurate copy.
3. Confirm legal operator details, support channels, age eligibility, account methods, data collection, Firebase and third-party services, location behaviour, payment flow and refund operations.
4. Obtain appropriate Indian legal review.
5. Verify all direct routes and policy links.

## Deployment

This is a static site and can be deployed to Netlify, Cloudflare Pages or GitHub Pages. The folder structure supports clean routes on static hosts that serve `index.html` for a directory request.

Configure the public HTTPS domain, replace canonical and sitemap URLs, enable redirects from HTTP to HTTPS, and test every route in an incognito browser.
