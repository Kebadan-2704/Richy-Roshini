import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Portal | Richy & Roshini Wedding",
  description: "Private wedding moderation portal.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}
