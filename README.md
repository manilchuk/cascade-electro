# Cascade Electro — Landing Page

A modern, responsive landing page for an electrical equipment supplier, built with **Next.js 15 (App Router)** and **CSS Modules**. The site features smooth animations, a 3D carousel catalog, and a seamless callback request integration with Telegram.

---

## Table of Contents

- [About the Project](#about-the-project)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [Telegram Integration](#telegram-integration)
- [Deployment](#deployment)
- [License](#license)

---

## About the Project

This landing page was created to showcase a wide range of electrical products and services for **Cascade Electro**. The goal was to build a fast, SEO-optimized, and visually appealing website that encourages users to explore the catalog and request a callback.

The design uses a clean, modern aesthetic with a primary green accent color, smooth scroll-reveal animations, and interactive 3D elements to create an engaging user experience.

---

## Key Features

- **Fully Responsive:** Adapts to mobile, tablet, and desktop screens.
- **3D Catalog Carousel:** Interactive product categories with a coverflow effect and product modals.
- **Scroll Animations:** Elements smoothly appear as you scroll down the page, enhancing visual flow.
- **Callback Integration:** A modal form that sends user phone numbers directly to a Telegram bot.
- **SEO Optimized:** Custom metadata, Open Graph tags, and semantic HTML for better search engine visibility.
- **Modern UI:** Built with CSS Modules for scoped, maintainable styling and custom SVG icons.

---

## Tech Stack

| Area        | Technology                                                                               |
| ----------- | ---------------------------------------------------------------------------------------- |
| Framework   | [Next.js 15](https://nextjs.org/) (App Router)                                           |
| Language    | [TypeScript](https://www.typescriptlang.org/)                                            |
| Styling     | [CSS Modules](https://nextjs.org/docs/app/building-your-application/styling/css-modules) |
| Fonts       | [Inter](https://fonts.google.com/specimen/Inter) via `next/font/google`                  |
| Icons       | Custom SVG components                                                                    |
| Integration | Telegram Bot API (via Cloudflare Worker proxy)                                           |
| Deployment  | [Vercel](https://vercel.com/)                                                            |

---

## Project Structure

```bash
cascade-electro/
├── app/
│   ├── api/telegram/route.ts   # Telegram API route
│   ├── privacy/                # Privacy Policy page
│   ├── globals.css             # Global styles
│   ├── layout.tsx              # Root layout with SEO metadata
│   └── page.tsx                # Main page
├── components/
│   ├── About/                  # About company section
│   ├── Advantages/             # Why choose us section
│   ├── CallbackButton/         # Callback modal and trigger button
│   ├── Catalog/                # 3D product carousel
│   ├── Contact/                # Main contact form section
│   ├── Contacts/               # Contact info and map section
│   ├── DeliveryPayment/        # Delivery and payment terms
│   ├── DownloadCatalog/        # Price list request form
│   ├── FAQ/                    # Frequently Asked Questions (optional)
│   ├── Footer/                 # Footer component
│   ├── Header/                 # Fixed header with mobile menu
│   ├── Hero/                   # Hero section with background image
│   ├── HowToOrder/             # Step-by-step order process
│   ├── Partners/               # Client segments and brand carousel
│   ├── ProductModal/           # Modal for product lists
│   └── RevealOnScroll/         # Scroll animation wrapper
├── public/                     # Static assets (images, logos, etc.)
├── .env.local                  # Environment variables (not tracked)
├── next.config.ts              # Next.js configuration
├── package.json                # Dependencies and scripts
└── README.md
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18.18 or higher (required by Next.js 15)
- npm, yarn, or pnpm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/manilchuk/cascade-electro.git
   cd cascade-electro
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env.local` file (see [Environment Variables](#environment-variables)).

4. Run the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

To enable the callback request functionality, create a `.env.local` file in the root of the project and add the following variables:

```env
TELEGRAM_BOT_TOKEN=your_telegram_bot_token
TELEGRAM_CHAT_ID=your_telegram_chat_id
```

| Variable             | Description                                      |
| -------------------- | ------------------------------------------------ |
| `TELEGRAM_BOT_TOKEN` | Token of the Telegram bot that sends the message |
| `TELEGRAM_CHAT_ID`   | ID of the chat that receives callback requests   |

> [!NOTE]
> The API route uses a Cloudflare Worker as a proxy to reach `api.telegram.org` in regions where it might be restricted. The Worker URL is hardcoded in `app/api/telegram/route.ts`.

---

## Available Scripts

| Command         | Description                                  |
| --------------- | -------------------------------------------- |
| `npm run dev`   | Runs the app in development mode             |
| `npm run build` | Builds the app for production                |
| `npm start`     | Runs the built app in production mode        |
| `npm run lint`  | Runs ESLint to check for code quality issues |

---

## Telegram Integration

The site uses a Next.js API route (`/api/telegram`) to send callback requests. To ensure reliability, the request is routed through a Cloudflare Worker (proxy) before reaching the Telegram Bot API. This setup bypasses potential regional network restrictions without requiring a VPN on the client side.

---

## Deployment

The easiest way to deploy this Next.js app is to use the [Vercel Platform](https://vercel.com/).

1. Push your code to a GitHub repository.
2. Import the project into Vercel.
3. Add the `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` environment variables in the Vercel dashboard.
4. Deploy.

---

## License

This project is proprietary and created for Cascade Electro. All rights reserved.
