import { siBaseui, siRadixui, siReact, siTanstack } from "simple-icons";

import { APP_CONFIG } from "@/config/app-config";

export const editions = [
  {
    id: "radix",
    name: "Radix UI",
    icon: siRadixui,
    repository: "https://github.com/arhamkhnz/next-shadcn-admin-dashboard",
  },
  {
    id: "base",
    name: "Base UI",
    icon: siBaseui,
    repository: APP_CONFIG.repository,
  },
  {
    id: "aria",
    name: "React Aria",
    icon: siReact,
    repository: "https://github.com/arhamkhnz/next-shadcn-admin-dashboard-aria",
  },
  {
    id: "tanstack",
    name: "TanStack",
    icon: siTanstack,
    repository: "https://github.com/arhamkhnz/tanstack-shadcn-admin-dashboard",
  },
] as const;
