# Contributing to Studio Admin

Thanks for helping improve the **Next.js + Base UI** edition of Studio Admin.
This guide will help you set up your environment and understand how to contribute.

---

## Overview

This project is built with **Next.js 16**, **TypeScript**, **Tailwind CSS v4**, **shadcn/ui**, and **Base UI**.
The goal is to keep the codebase modular, scalable, and easy to extend.

---

## Project Layout

See the [project structure](./README.md#project-structure) for an overview of `src/`.

Keep each screen's code in its route folder. For example, the [CRM dashboard](./src/app/%28main%29/dashboard/crm)
uses `page.tsx` to assemble the screen and `_components/` for the UI. Screens such as [Products](./src/app/%28main%29/dashboard/products) keep sample data and schemas in `_data/`.
Move code to a shared folder when another feature needs it.

### Where to Contribute

| Area | Path |
| --- | --- |
| Homepage redirect | `src/app/(external)/page.tsx` |
| Dashboard screens | `src/app/(main)/dashboard/<screen>/` |
| Shared dashboard header and sidebar | `src/app/(main)/dashboard/_components/` |
| Login and signup | `src/app/(main)/auth/` |
| Chat and Mail | `src/app/(main)/chat/` and `src/app/(main)/mail/` |
| Sidebar navigation items | `src/navigation/sidebar/sidebar-items.ts` |
| Shared components | `src/components/` |
| Shared hooks and utilities | `src/hooks/` and `src/lib/` |
| App settings | `src/config/app-config.ts` |
| Screen guides and edition links | `src/config/screen-guides.ts` and `src/config/editions.ts` |
| Theme presets | `src/styles/presets/` |

---

## Getting Started

### Fork and Clone the Repository

1. [Fork the repository](https://github.com/arhamkhnz/next-shadcn-admin-dashboard-baseui/fork).

2. Clone your fork.
   ```bash
   git clone https://github.com/YOUR_USERNAME/next-shadcn-admin-dashboard-baseui.git
   ```

3. Open the project folder.
   ```bash
   cd next-shadcn-admin-dashboard-baseui
   ```

4. Install dependencies.
   ```bash
   npm install
   ```

5. Start the development server.
   ```bash
   npm run dev
   ```

   The app will be available at [http://localhost:3000](http://localhost:3000).

---

## Contribution Flow

- Create a branch for your changes.
  ```bash
  git checkout -b feature/my-update
  ```

- Use a conventional commit message.
  ```bash
  git commit -m "feat: add finance dashboard screen"
  ```

---

## Guidelines

- Use precise TypeScript types and avoid `any`.
- Keep screen-specific components in the route’s `_components/` folder.
- Follow shadcn/ui, Base UI, and Tailwind CSS v4 conventions.
- Make controls accessible with keyboard navigation, visible focus states, and labels.
- Reuse existing utilities before adding dependencies.
- The Husky pre-commit hook generates theme presets and runs Biome on staged files.

---

## Submitting PRs

- Make sure your branch is up to date with `main`.
- Describe the change and link any related issue.
- Include screenshots for new screens and visual changes, including mobile and dark mode when relevant.

---

## Questions & Support

- Report bugs, suggestions, or issues via [GitHub Issues](https://github.com/arhamkhnz/next-shadcn-admin-dashboard-baseui/issues)

---

Your contributions keep this project growing. 🚀

**Happy Vibe Coding!**
