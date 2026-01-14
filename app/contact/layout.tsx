import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Book Consultation - Mitgub",
  description: "Get in touch with Mitgub for your web design and development needs. Book a free consultation or send us a message. Available worldwide.",
  keywords: "contact us, web design consultation, book appointment, get quote, web development services",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
