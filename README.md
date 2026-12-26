# Laundry Symbols

- **Live site (planned):** https://peterkuo.github.io/laundry-care/
- **Directory:** https://peterkuo.github.io/webApps/

Instant, offline-first laundry care symbol lookup for phones, tablets, and desktops. No camera errors, no subscriptions, no ads, and no account required.

## What It Does

Instead of fighting unreliable camera recognition, tap the category (**Wash**, **Bleach**, **Dry**, **Iron**, or **Dry Clean**) and pick the matching symbol printed on your clothing label to read plain-language washing instructions, temperature/dot equivalences, and practical care tips.

- **42 crisp inline SVG symbols** covering ISO 3758 / GINETEX plus common US/JP/TW care icons (including natural air-drying, shade drying, and do-not-wring).
- **Wash-cycle underline modifier** (0 / 1 / 2 bars) for numeric temperature tubs (`30°C`–`95°C`).
- **Ready-to-use examples** out of the box (Wool Knit loaded on open, plus Cotton Tee, Silk Blouse, and Down Jacket).
- **Saved tags & one-click JSON backup**: Save frequent garment tags locally on your device, delete with Undo, and export/import a `.json` backup anytime.
- **Shareable care links**: Copy a readable care guide or share a link using URL hash fragments (`#wash=...&dry=...`), never sent to any server.
- **Portable offline HTML**: Download the self-contained single-file HTML (`laundry-care.html`) via `?` Help or `Ctrl+S` / `⌘S`.

## Platforms & Add to Home Screen

- **iPhone / iPad (Safari):** Share → Add to Home Screen → Add.
- **Android (Chrome):** Menu `⋮` → Install or Add to Home screen.
- **Desktop:** Works in any modern browser; supports full keyboard navigation and `Ctrl+S` / `⌘S` offline save.

## Offline & Update Behavior

- Browser visits automatically check for updates when online.
- Installed home-screen apps only update when you tap **Check for updates and install** inside `?` Help.
- Downloaded single-file `laundry-care.html` never updates itself, even online.

## Languages (`v001 · Beta`)

- Full symbol lookup and care guides currently support **English (`en`)** and **Traditional Chinese (`zh-TW`)**.
- App shell chrome, install instructions, and `tools/directory-names.json` include all 18 locales; domain symbol text in the remaining 16 locales temporarily falls back to English during Beta.

## Privacy & Analytics

- Saved garment tags and settings stay strictly in your browser's `localStorage` on your device.
- On the live public site (`https://peterkuo.github.io/laundry-care/`), a single anonymous page-view ping is sent via [GoatCounter](https://www.goatcounter.com/help/privacy) (`taione.goatcounter.com`) using only the fixed path `/laundry-care/` and title `laundry-care`. URL parameters, hash fragments, saved tags, localhost previews, and downloaded offline files are never counted.

## Local Development & Testing

```sh
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node ../webapp-kit/tools/stability-lint.mjs laundry-care
node tools/preview.mjs
```

## License & Author

Licensed under the [MIT License](LICENSE).

I write under the pen name **TaiOne**, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they'll bring Taiwan a little closer to your heart.
