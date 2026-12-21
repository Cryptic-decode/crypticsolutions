import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Sweden University and SI Scholarship Guide",
  description:
    "Download a practical guide to applying for Swedish university programmes and the SI Scholarship for Global Professionals.",
  alternates: { canonical: "/sweden-study-guide" },
  openGraph: {
    title: "Free Sweden University and SI Scholarship Guide | Cryptic Solutions",
    description:
      "Plan your university and SI scholarship applications with one clear, practical guide.",
    url: "/sweden-study-guide",
    type: "website",
  },
};

export default function SwedenStudyGuideLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
