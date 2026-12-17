import type { Metadata } from "next";
import { PageSchema } from "@/components/seo/PageSchema";
import Container from "@/components/layouts/Container";
import { Separator } from "@/components/ui/separator";
import ExperienceContent from "@/components/experience/ExperienceContent";

export const metadata: Metadata = {
  title: "Work Experience - Professional Journey",
  description: "Professional experience of Rahul Aitla — backend & AI engineering at Assista, web development at Macksofy Technologies and UI/UX at Tokihub.",
  alternates: {
    canonical: '/work',
    languages: { en: '/work', 'x-default': '/work' },
  },
  openGraph: {
    title: "Work Experience - Professional Journey",
    description: "Professional experience of Rahul Aitla — backend & AI engineering at Assista, web development at Macksofy Technologies and UI/UX at Tokihub.",
    url: "/work",
  },
};

export default function WorkPage() {
  return (
    <Container className="py-16">
      <PageSchema path="/work" name="Work Experience" description="A detailed overview of Rahul Aitla's professional journey — AI engineering, full stack development and real-world production systems." />
      <div className="space-y-8">
        <div className="space-y-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
            Work Experience
          </h1>
          <p className="text-muted-foreground mx-auto max-w-2xl text-lg">
            My work experiences across different companies and roles.
          </p>
        </div>
      </div>
      <Separator />
      <div className="space-y-6">
        <ExperienceContent />
      </div>
    </Container>
  );
}
