import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services | Web Design & Development - Mitgub",
  description: "Our web design and development services include UI/UX design, full-stack development, animation design, and branding. Custom solutions for your business.",
  keywords: "web design services, web development, UI/UX design, animation design, branding services, web solutions",
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
