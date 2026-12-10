import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/admin/")({
  head: () => ({
    meta: [
      { title: "Redirecting — Bohra's Jewellery" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  beforeLoad: () => {
    throw redirect({
      to: "/admin/pramod-owner-portal",
      replace: true,
    });
  },
  component: () => null,
});
