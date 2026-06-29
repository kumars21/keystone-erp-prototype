# Keystone ERP — Construction Prototype

An interactive, end-to-end ERP prototype for a construction / building company,
built for the fictional builder **Meridian Build Group**.

**Live demo:** https://kumars21.github.io/keystone-erp-prototype/

## What's here

| File | Purpose |
|------|---------|
| `index.html` | The standalone prototype. Self-contained — React, Recharts and icons are bundled in. Open it directly in any browser, no install needed. This is what GitHub Pages serves. |
| `src/KeystoneERP.jsx` | The editable React source component. Use this if you want to change the prototype. |

## Run it locally (zero install)

Just open `index.html` in a browser (double-click it). Works offline; only the
web fonts load from the network and degrade gracefully if you're offline.

## Edit the source and rebuild

The source of truth is `src/KeystoneERP.jsx` (default export is `App`). To work on it:

```bash
npm create vite@latest keystone -- --template react
cd keystone
npm install
npm install recharts lucide-react
# replace src/App.jsx with src/KeystoneERP.jsx from this repo
# empty src/index.css and add:  html, body, #root { height:100%; margin:0; }
npm run dev
```

To regenerate the single-file `index.html`, bundle the entry with esbuild
(`esbuild entry.jsx --bundle --minify --format=iife`) and inline the output
into an HTML shell with a `<div id="root"></div>`.

## Screens

Command Center · Projects · Project Detail (Overview / Schedule / Budget / Team) ·
Estimating & Bids · Procurement · Inventory & Materials · Subcontractors ·
Plant & Equipment · Workforce & Time · Finance · Variations & RFIs ·
Safety & HSE · Document Control.

---

Prototype only — mock data, no backend.
