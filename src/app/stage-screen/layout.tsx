import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Live Stage Screen | Richy & Roshini Wedding",
  description: "Venue reception live blessings projector display.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function StageScreenLayout({ children }: { children: React.ReactNode }) {
  return children;
}
