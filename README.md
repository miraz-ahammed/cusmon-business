# ☕ Brew & Bite Café

A responsive café website with a filterable menu, photo gallery and online table reservation.

🔗 **Live Demo:** https://cusmon-business.vercel.app

> **Note:** This is a concept project. Brew & Bite Café is not a real business.

## ✨ Features

- **Home:** hero section and popular items
- **Menu:** category tabs, search, veg and spicy filters
- **Gallery:** responsive photo grid with lightbox and keyboard controls
- **About:** café story and opening hours
- **Reservation:** server-side validation, email notification and Google Map
- **Responsive:** works on mobile, tablet and desktop

## 🛠️ Tech Stack

| Area | Tool |
|---|---|
| Framework | Next.js 16 (App Router, Server Actions) |
| Language | TypeScript |
| Styling | Tailwind CSS v4, HeroUI |
| Email | Resend |
| Hosting | Vercel |

## 🚀 Getting Started

```bash
git clone https://github.com/miraz-ahammed/cusmon-business.git
cd cusmon-business
npm install
npm run dev
```

Open http://localhost:3000

## 🔑 Environment Variables

Create a `.env.local` file in the project root:

```env
RESEND_API_KEY=your_resend_api_key
RESERVATION_EMAIL=your_email@example.com
```

## 📁 Project Structure

```
src/
├── app/          # Pages and server action
├── components/   # Reusable UI components
└── data/         # Menu items and site info
```

## 📷 Credits

Photos from [Unsplash](https://unsplash.com).

## 👤 Author

**Miraz Ahammed** · [GitHub](https://github.com/miraz-ahammed)
