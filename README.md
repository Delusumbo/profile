# dom. — Delu Olasunmbo Mayowa

A personal portfolio with a red, charcoal, and white design, built with HTML, CSS, and JavaScript.

## Run locally

Open `index.html` directly, use WAMP at `http://localhost/profile/`, or run:

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8765/`. No package installation or build step is required. Manrope loads from Google Fonts, with system font fallbacks.

## Personal details

- Full name: Delu Olasunmbo Mayowa
- Monogram: dom.
- Email: adelusumbo@gmail.com
- GitHub: https://github.com/Delusumbo
- Supplied portraits: `images/delu-portrait.jpeg` and `images/delu-casual.jpeg`

The original portrait files are preserved; the page frames them using CSS.

## Selected websites

| Project | Website | Snapshot |
| --- | --- | --- |
| Miter | https://miter.org/ | `images/projects/miter.jpg` |
| AfrikCulture | https://afrikculture.com/ | `images/projects/afrikculture.jpg` |
| Dualscope Checks | https://dualscopechecks.com/ | `images/projects/dualscope.jpg` |
| Open House Nigeria | https://openhousenigeriaproperty.com/ | `images/projects/openhouse.jpg` |
| Medcourt | https://medcourtng.com/ | `images/projects/medcourt.jpg` |
| WonderWheels | https://wonderwheelsng.com/ | `images/projects/wonderwheels.jpg` |

These are actual browser captures of the supplied websites, rather than mockups. Capture dates and final URLs are recorded in `images/projects/captures.json`. Live websites can change. Project descriptions describe the visible website functionality without claiming unverified technologies or measured results.

## Private application

A seventh, anonymous entry describes an internal inventory and operations application built from scratch, covering login, stock receipts and levels, sales tracking, payment reconciliation, maintenance scheduling, operational reporting, and dashboard analytics. These general features were reviewed through the signed-in interface. No client name, industry-specific terminology, business data, app screenshots, internal URL, public demo, or unverified technology claims are included. It appears under the Applications filter.

## Features and editing

- Responsive navigation and active section indicators.
- Six public website cards and one anonymous application card, category filters, and native screenshot dialogs with Escape, backdrop closing, and keyboard focus restoration.
- Live project links and on-page screenshot previews. No snapshot download controls are shown.
- Email draft form addressed to adelusumbo@gmail.com, plus a direct email link and copy-email button. The form opens the visitor's email app; it does not send messages itself or submit details to a server.
- Reduced-motion support, keyboard focus styles, labeled form fields, and skip navigation.
- Print / Save profile as PDF uses the browser print dialog. It includes all seven projects and contact details, and is a profile overview rather than a full CV.

Contact configuration and project details are in `js/script.js`. The corresponding project card markup is in `index.html`. Add only verified languages, tools, qualifications, or performance results when expanding the copy.

Before publishing, add your public site URL and an absolute social preview image URL to the Open Graph metadata.

## Validation

Checked in headless Chrome: all six images and preview dialogs, filters, Escape/focus restoration, mobile navigation, contact validation, email draft recipient and encoding, print visibility, missing local assets, and JavaScript exceptions. No horizontal page overflow at 320, 375, 390, 650, 700, 780, 781, 850, 1024, 1280, and 1440 pixels. Email handoff was checked without sending a message.
