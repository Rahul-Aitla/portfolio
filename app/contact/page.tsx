import type { Metadata } from "next";
import { PageSchema } from "@/components/seo/PageSchema";
import Contact from "@/components/contact/ContactPage";

export const metadata: Metadata = {
  title: "Contact - Get in Touch",
  description: "Get in touch with Rahul Aitla for full stack and AI engineering roles, freelance projects, collaborations, or questions about voice AI and real-time systems.",
  alternates: {
    canonical: '/contact',
    languages: { en: '/contact', 'x-default': '/contact' },
  },
  openGraph: {
    title: "Contact - Get in Touch",
    description: "Get in touch with Rahul Aitla for full stack and AI engineering roles, freelance projects, collaborations, or questions about voice AI and real-time systems.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <PageSchema path="/contact" name="Contact" description="Get in touch with Rahul Aitla for full stack and AI engineering roles, freelance projects, collaborations, or questions about voice AI and real-time systems." />
      <Contact />
    </>
  );
}
