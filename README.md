# The Coffee Lounge — Premium Coffee Shop

> **More than just coffee.** A warm, modern café experience for great coffee, fresh bites, and a cozy place to relax, work, and connect.

A premium coffee-shop website concept for **The Coffee Lounge**, built around an inviting editorial style, rich coffee-inspired colors, and a clear presentation of the café's menu and atmosphere.

![The Coffee Lounge — website preview](./Coffe.png)

## Overview

The Coffee Lounge presents a polished online identity for a contemporary café. Its visual direction pairs warm cream and espresso-brown tones with caramel accents, elegant display typography, and inviting food and drink photography.

The page is organized to introduce the café first, highlight its signature offerings, communicate its atmosphere, and give visitors clear ways to explore the menu and learn more about the brand.

## Website Highlights

- **Hero section** — introduces the café with the headline “More Than Just Coffee,” supporting copy, and prominent calls to action.
- **Signature drinks** — showcases featured beverages, including cappuccino, caramel macchiato, matcha latte, mocha, and cold brew.
- **Menu categories** — provides simple category navigation for coffee, tea, and cold drinks.
- **Café story** — combines an interior photograph with a short introduction to the café's atmosphere.
- **Brand values** — highlights premium beans, expert baristas, fresh ingredients, and a welcoming space.
- **Bestsellers** — features selected food items such as butter croissants, chocolate cake, and grilled vegetable sandwiches.
- **Guest testimonials** — gives customer feedback a dedicated place on the page.
- **Newsletter section** — invites visitors to subscribe for offers, menu launches, and café news.
- **Contact and location details** — brings navigation, visit information, and social links together in the footer.

## Tech Stack

This repository uses the following technologies and libraries:

| Technology | Purpose |
| --- | --- |
| [React 19](https://react.dev/) | Component-based user interface |
| [TypeScript](https://www.typescriptlang.org/) | Typed JavaScript development |
| [Vite 7](https://vite.dev/) | Development server and production build tooling |
| [Tailwind CSS 4](https://tailwindcss.com/) | Utility-first styling |
| [GSAP](https://gsap.com/) | Animation tooling |
| [Lucide React](https://lucide.dev/) | Interface icons |
| [clsx](https://github.com/lukeed/clsx) and [tailwind-merge](https://github.com/dcastil/tailwind-merge) | Conditional class names and Tailwind class merging |

The page's HTML entry point also loads **Inter** and **Playfair Display** from Google Fonts.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) and npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/webcoding44/Coffee-Lounge-Premium-Coffee-Shop.git
```

### 2. Open the project directory

```bash
cd Coffee-Lounge-Premium-Coffee-Shop
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL printed in your terminal by Vite.

## Production Build

Create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Builds the project for production |
| `npm run preview` | Serves the production build locally for preview |

## Project Structure

```text
Coffee-Lounge-Premium-Coffee-Shop/
├── src/                 # Application source code
├── index.html           # HTML entry point
├── package.json         # Project metadata, dependencies, and scripts
├── package-lock.json    # Locked dependency versions
├── tsconfig.json        # TypeScript configuration
├── vite.config.ts       # Vite configuration
└── README.md            # Project documentation
```

## Design Direction

The visual identity is inspired by the café experience:

- **Palette:** espresso brown, warm cream, beige, and caramel.
- **Typography:** expressive serif headings paired with clean sans-serif supporting text.
- **Atmosphere:** welcoming, relaxed, and premium without feeling formal.
- **Layout:** clear content sections, product-focused cards, and prominent calls to action.

## Project Status

This repository contains the website project and its front-end tooling. The README describes the sections and technologies visible in the current project; it does not assume external payment, ordering, newsletter, or location-service integrations.

## Author

Created by **[webcoding44](https://github.com/webcoding44)**.

## License

No license is specified in this repository. Unless a license is added, reuse and redistribution are not automatically granted.
