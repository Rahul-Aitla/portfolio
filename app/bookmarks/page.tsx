import type { Metadata } from "next";
import { PageSchema } from "@/components/seo/PageSchema";
import BookmarksPage from "@/components/bookmarks/Bookmarks";

export const metadata: Metadata = {
  title: "Bookmarks",
  description: "A curated list of websites, design collections, developer portfolios and productivity tools that Rahul Aitla finds useful and inspiring.",
  alternates: {
    canonical: '/bookmarks',
    languages: { en: '/bookmarks', 'x-default': '/bookmarks' },
  },
  openGraph: {
    title: "Bookmarks",
    description: "A curated list of websites, design collections, developer portfolios and productivity tools that Rahul Aitla finds useful and inspiring.",
    url: "/bookmarks",
  },
};

export default function Page() {
  return (
    <>
      <PageSchema path="/bookmarks" name="Bookmarks" description="A curated list of websites, design collections, developer portfolios and productivity tools that Rahul Aitla finds useful and inspiring." />
      <BookmarksPage />
    </>
  );
}
