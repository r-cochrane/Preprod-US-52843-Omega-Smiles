# Changelog

## 2.6 (November 2026)

### Changed
- **Our Story (About):** removed the placeholder illustrations. Both themes show a "Photo coming soon"
  placeholder until `our-story-light.jpg` and `our-story-dark.jpg` are uploaded, and each theme only
  ever shows its own image.
- **Our Team (Apokolips theme):** doctors show a "Photo coming soon" placeholder instead of borrowing
  the regular photos, until their `-dark.jpg` photos are uploaded. Regular-theme photos are unchanged.

## 2.5 (November 2026)

### Fixed
- **Booking widget now shows its own MaxAssist design** in both themes. Removed the site's custom
  colours and phone positioning for the widget, and stopped site styles from leaking into it:
  - Global rules (fonts, text colour, box sizing, links, headings, images) and the Apokolips dark
    colour scheme now apply only to the site's own sections, not to elements the widget adds.
  - The site's `.icon` class, which matched the widget's own icon element, is renamed `.feature-icon`.
- The widget is no longer hidden by the site during the mobile menu or theme transition. Instead, the
  open mobile menu and the transition overlay sit above it, which changes only the site's own layering.
- The Apokolips transition doesn't start while the booking dialog is open.

## 2.4 (November 2026)

### Changed
- **Phone number:** now 777-777-7777 everywhere it appears (footer on every page, Home, Contact and the
  structured data). Tap-to-call links dial +1 777-777-7777.

## 2.3 (November 2026)

### Changed
- **Favicon:** the browser tab icon now uses `images/favicon.png`, a transparent-background version of the logo.
  The logo on the page (header, home page, footer) is unchanged.

## 2.2 (November 2026)

### Changed
- **Home, Visit our headquarters:** replaced the two-column layout and full hours table with three
  balanced cards (Our location, Clinic hours summary with a link to the full hours, Emergency dental care).
  Cards sit side by side on desktop, two plus one on tablets, and stack compactly on phones.
- **Home testimonials (Apokolips theme):** the Riddler testimonial is replaced by Mr. Freeze.
- **About, Our story:** now a two-column layout with a theme-specific clinic image
  (`our-story-light.jpg` / `our-story-dark.jpg`, placeholder illustrations included).
- **Footer disclaimer:** spans the full footer content width and aligns with the columns above it.
  Wording unchanged.
- **Team page:** hygienist and front desk initials now have a soft gold glow in the regular theme.
- **Easter egg triggers:** typing "darkseid" no longer fires while typing in a form field.
  Five quick taps on the logo work on touchscreens without triggering zoom.

### Added
- MaxAssist online booking widget on the home page only, themed to match both palettes, hidden while
  the mobile menu is open or the theme transition plays.
- Contact page anchor `#hours` for the "View full hours" link.

### Removed
- The hidden Ω button in the footer, with its CSS and JavaScript listener.

## 2.1 (November 2026)

### Changed
- **Hours of operation** updated everywhere they appear (footer on every page, Contact page, Home page):
  Mon and Wed 8:00 AM – 4:00 PM, Tue and Thu 10:00 AM – 6:00 PM, Fri 11:00 AM – 2:00 PM (Admin Only),
  Sat 10:00 AM – 2:00 PM, Sun closed. The Contact and Home pages also show the Friday note and the
  emergency care message. In the Apokolips theme the hours heading reads "Hours of Submission" and the
  notes use the Omega Response Unit wording.
- **Book Your Visit** (Contact page) now links to online booking instead of asking visitors to call:
  "Book Online" in the regular theme, "Secure Your Appointment" / "Register Your Visit" in the Apokolips theme.
- **Every booking button** (header, home hero, the call-to-action band near the bottom of each page, footer) now opens the online
  booking site in a new tab. Header and footer labels changed from "Book a visit" to "Book online".
- **Earth designation** changed to EARTH-US-P52843.
- **Address** changed to Omega Smiles, 123 Apokolips Way, Blüdhaven, AZ 777777, United States, in every footer,
  the Contact page and the Home page.
- **Team page (Apokolips theme):** "The Fury Squadron" is now "The Omega Response Unit" and hygienists are
  "Response Unit hygienists".

### Added
- Schema.org `Dentist` structured data (address, phone, hours) on the Home and Contact pages.

## 2.0 (November 2026)

### Removed
- The third-party online booking widget (`maxassist-booking.js`) on the Contact page, along with its
  panel styles (`#booking` sizing and the light panel used in the Apokolips theme).

### Changed
- **Contact page:** the booking area is now a "Book your visit" card with a call button and short
  booking notes, in both themes. The `#booking` anchor still works, so every "Book" button lands there.
- **Booking button labels:** "Book online" became "Book a visit", since booking is now by phone.
- **Footer redesigned on every page:** brand and tagline, footer navigation, address and phone,
  and hours in a compact four-column layout that becomes three columns on tablets and stacks on phones.
  Every text line has a matching Apokolips version.
- **Fictional disclaimer:** now on every page (it was only on Home and Services), in the footer's bottom row.
- **Hidden Ω:** moved to the very bottom of the footer, centred, identical on every page, with a larger
  (still invisible) tap area for phones. It still switches the theme in both directions.
- **Team photos:** each doctor now has a regular and a Darkseid photo slot (`dr-name.jpg` / `dr-name-dark.jpg`)
  that switch automatically with the theme, using the same card, frame and dimensions. Missing Darkseid
  photos fall back to the regular photo.
- **Our Team initials:** the hygienist and front desk initials are now gold on the navy circle, as intended.
  A broader `.person span` rule had been overriding their colour.

### Fixed
- Clicking the header logo two to four times no longer leaves you stuck on the page; it now goes home
  like a single click. Ctrl/Cmd-click on the logo opens a new tab normally.
- Pages reached with the Back button now pick up a theme change made on another page.
- The mobile menu now closes with the Escape key and when the window widens to desktop size.
- "Bludhaven" spelling made consistent ("Blüdhaven") across all pages.
- Two testimonial typos on the Home page ("sees it!." and a missing full stop).
- Services: duplicated `orthodontics-orthodontics` anchor renamed to `orthodontics`.
- Escaped ampersands in the Google Fonts link so every page validates cleanly.

### Organised
- Styles moved to `css/`, scripts to `js/`. The mobile-menu script that was repeated inside each
  page now lives once in `js/main.js`.
- Images bundled in `images/`, so the site no longer depends on the original repository.
