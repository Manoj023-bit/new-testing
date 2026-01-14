import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Mitgub - Web Design & Development",
  description: "Learn about Mitgub's mission to create stunning, animated websites that drive results. Meet our team of expert designers and developers.",
  keywords: "about us, web design company, design agency, web development team, creative team",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
