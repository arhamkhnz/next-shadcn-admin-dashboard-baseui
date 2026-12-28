import packageJson from "../../package.json";

const currentYear = new Date().getFullYear();

export const APP_CONFIG = {
  name: "Studio Admin",
  repository: "https://github.com/arhamkhnz/next-shadcn-admin-dashboard-baseui",
  // Set to false to disable screen guides globally. The dashboard header keeps the Editions menu.
  showScreenGuide: true as boolean,
  version: packageJson.version,
  copyright: `© ${currentYear}, Studio Admin.`,
  meta: {
    title: "Studio Admin - Modern Next.js Dashboard Starter Template",
    description:
      "Studio Admin is a modern, open-source dashboard starter template built with Next.js 16, Tailwind CSS v4, and shadcn/ui. Perfect for SaaS apps, admin panels, and internal tools—fully customizable and production-ready.",
  },
};
