# HighGround Properties

This is a static four-page website. Extract the ZIP and open [index.html](index.html) to browse it. Keep the files together. You do not need a build command, package manager or separate stylesheet.

## What to edit

| File | Contents |
| --- | --- |
| [index.html](index.html) | Home page, hero carousel, property highlights, gallery and three sample reviews |
| [about.html](about.html) | Company overview, property details, payment options and five benefits |
| [pricing.html](pricing.html) | Payment comparison, disclaimer, benefits and three empty photo slots |
| [booking.html](booking.html) | Appointment form, preferred date and time, contact details and webhook URL |
| [main.js](main.js) | Navigation, gallery, chat topics, validation and form submission |
| [logo.png](logo.png) | Square web version recreated from the supplied badge, used in the header, footer and favicon |
| [assets/](assets/) | Illustrative WebP images, a short sample WebM video and Lucide icon license |

Each HTML file loads precompiled Tailwind CSS from a pinned CDN URL. The inline CSS includes the brand colors, page components and a fallback for the layout if the CDN is unavailable. The shared header and footer appear in the HTML of each page. Apply future contact and brand changes to all four files.

## Before publishing

- Check the badge against your original artwork. To use a different export, replace `logo.png` with a tightly cropped square PNG.
- Confirm the phone number **+63 9603535885**, the [Facebook page](https://www.facebook.com/HighGroundProperties) and **contact@highgrounproperties.com**. The supplied email domain spells “highgroun” without the final “d”.
- The photographs and 12-second silent overview are illustrative placeholders. Replace `meadow.webp`, `road.webp`, `aerial.webp` and their `-sm.webp` versions inside `assets/`. The current full images are 1942 × 809, 1254 × 624 and 1254 × 624 pixels respectively. The small versions are 850 pixels wide. Update the HTML srcset descriptors if the widths change.
- Replace `assets/overview.webm` with the actual video. For MP4, change the video tile link in `index.html` to the new file. Update the run time, poster, alternative text, captions and video description. The player reads the link directly. Include captions for spoken audio.
- Replace the three blank figures in `pricing.html` with real photos. Search for **BLANK IMAGE PLACEHOLDERS**. Update the illustrative labels only after changing the media.
- Replace the three clearly labeled sample reviews and star ratings with approved buyer feedback, or remove that section. Confirm prices, payment terms and availability before going live.
- The chat panel provides local answers and direct phone, email and Facebook links. It does not transmit messages or simulate a human agent.

## Connect n8n

1. Create a Webhook node that accepts **POST**. Connect it to your validation and lead storage steps. Configure the response so the workflow acknowledges a request only when you have accepted the lead.
2. In **Allowed Origins (CORS)**, use your site's origin. A project page at `https://YOUR-USERNAME.github.io/YOUR-REPO/` has the origin `https://YOUR-USERNAME.github.io`. Use the custom domain instead if applicable.
3. Publish your workflow. Copy its HTTPS **Production URL**. Replace the single `YOUR_N8N_WEBHOOK_URL` in the form action in `booking.html`. The preview notice will disappear automatically. Leave credentials and private keys out of the website.
4. Expect a URL-encoded form body. Read the fields in the Webhook node's body and validate them again in the workflow. Keep the phone number as text.

| Field | Example value |
| --- | --- |
| name | Sample Buyer |
| phone | +63 900 000 0000 |
| email | buyer@example.com |
| date | 2027-01-15 |
| time | 14:30 |
| timezone | Asia/Manila |

5. Return a 2xx response for an accepted request, for example HTTP 200 with `{"success":true}`. Use a 4xx or 5xx response for failures. Avoid redirects. The client stops waiting after 15 seconds. Add duplicate protection on the workflow side in case a delayed response prompts a retry.
6. Test from your actual hosted origin using dummy details. Confirm that exactly one record arrives with the correct Philippine date and time, and that a failed request leaves the fields filled. The website requests a visit. Your team still confirms the schedule separately.

Before the webhook is connected, the demo form keeps the data on the page and offers the phone link. The form never stores contact details in browser storage.

## Deploy from a branch

Upload the **extracted contents** to the root of your chosen GitHub Pages publishing branch. Keep `index.html` directly in that root, with the other HTML files, `main.js`, `logo.png` and the entire `assets` directory beside it. In repository Settings, open Pages, choose **Deploy from a branch**, select your branch and **/ (root)**, then save. The supplied links are relative, so the site supports repository subpaths.

Check desktop, tablet and mobile widths. Test the mobile menu, landscape buttons, gallery video, previous and next controls, chat, contact links and both booking outcomes. Confirm that the form and chat remain accessible with a keyboard.

## Reference documentation

- [GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [n8n Webhook node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/)
- [Lucide license](assets/lucide-license.txt)

