import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Header Component | Mitgub Design System",
  description: "Animated header component showcasing Mitgub's design system and branding elements.",
  keywords: "header component, design system, UI components, branding",
};

export default function HeaderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
