import type { Metadata } from "next";
import { PageSchema } from "@/components/seo/PageSchema";
import GearsPage from "@/components/gear/Gear";

export const metadata: Metadata = {
  title: "Gears & Software Setup",
  description: "The hardware, software, editor setup and web extensions Rahul Aitla uses daily to design, build and ship AI-powered products and full stack applications.",
  alternates: {
    canonical: '/gear',
    languages: { en: '/gear', 'x-default': '/gear' },
  },
  openGraph: {
    title: "Gears & Software Setup",
    description: "The hardware, software, editor setup and web extensions Rahul Aitla uses daily to design, build and ship AI-powered products and full stack applications.",
    url: "/gear",
  },
};

export default function GearPage() {
  return (
    <>
      <PageSchema path="/gear" name="Gears & Software Setup" description="The hardware, software, editor setup and web extensions Rahul Aitla uses daily to design, build and ship AI-powered products and full stack applications." />
      <GearsPage />
    </>
  );
}
