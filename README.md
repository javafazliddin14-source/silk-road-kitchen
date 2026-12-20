# Silk Road Kitchen — mobile app

Silk Road Kitchen is a busy family restaurant in Tashkent. On Friday and Saturday
evenings every table is taken, and guests wait 40 minutes for plov that takes an
hour to cook. The restaurant wants a mobile app.

## Input from stakeholders

- **Dilshod (owner)** wants fewer empty tables from people who book and never come,
  and wants guests to order their main dishes in advance so the kitchen can start on time.
- **Malika (head chef)** needs pre-orders at least 2 hours before the booking, and
  wants to see each dish and its quantity, not just a total price.
- **Aziza (manager)** wants a simple app that her parents could use: big buttons,
  few steps, clear prices in UZS. It must work on both Android and iPhone.
- **Guests** told us: "I want to see the menu with photos and prices, pick a time,
  and know for sure that my table is booked."

## Running the app

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go (Android) or the Camera app (iPhone), or press
`w` to open the app in a web browser.

## How this project was built

Spec-driven development with a coding agent: the constitution is in `specs/`
(`mission.md`, `tech-stack.md`, `roadmap.md`), every roadmap phase has its own
folder `specs/2026-12-20-*/` with `plan.md`, `requirements.md` and
`validation.md`, and was built on its own branch and merged into `main`.
The design (wireframes, user flow, UML class and sequence diagrams) is in `docs/`.
