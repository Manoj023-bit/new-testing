import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio | Web Design Projects - Mitgub",
  description: "View our portfolio of custom web design and development projects. See how we've helped businesses grow with stunning animated websites.",
  keywords: "web design portfolio, website examples, case studies, web development projects, design showcase",
};

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
