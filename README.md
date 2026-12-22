# CUOIO

CUOIO is a responsive footwear catalogue for a premium boot brand. It presents the brand story, collection details, leather finishes, construction specifications, and a product enquiry experience in a polished, editorial-style storefront.

## Features

- Three boot collections: Chelsea, Lug, and Buckle
- Multiple colour and material variants for each collection
- Product specifications, variant codes, and finish descriptions
- Previous/next navigation and collection tabs
- Responsive navigation and mobile menu
- Scroll-reveal animations with reduced-motion support
- Product-specific enquiry form with client-side validation
- Craft section describing the boot-making process

## Product catalogue

The catalogue is configured in [`src/data/catalogue.js`](src/data/catalogue.js). Each collection contains:

- A collection name, tagline, description, and specifications
- An ordered list of variants
- Variant names, codes, colours, notes, images, and crop positions

Collection hero and crafting copy are also kept alongside the catalogue data, making the page straightforward to customise.

## Technology

- React 19
- Vite 8
- JavaScript (ES modules)
- CSS
- ESLint

## Getting started

### Requirements

- Node.js
- npm

### Installation

```bash
npm install
```

### Development

Start the local Vite server:

```bash
npm run dev
```

### Production build

Create an optimized build in `dist/`:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Project structure

```text
public/             Static public assets
src/
  assets/           Product and catalogue images
  data/
    catalogue.js    Collections, variants, and brand copy
  App.jsx           Page structure and interactions
  App.css           Layout, components, and responsive styles
  main.jsx          React entry point
```

## Enquiry handling

The enquiry form currently validates the name and email and shows an on-page confirmation. It does not send data to a server yet. Connect the `send` handler in [`src/App.jsx`](src/App.jsx) to an email or CRM service before using the form in production.
