import type { Metadata } from "next";
import { PageSchema } from "@/components/seo/PageSchema";
import { Separator } from "@/components/ui/separator";
import Container from "@/components/layouts/Container";
import { resumeConfig } from "@/config/resume";

export const metadata: Metadata = {
  title: "Resume - Professional Profile",
  description: "Resume of Rahul Aitla — Full Stack & AI Engineer experienced in voice AI systems, backend engineering and production full stack applications.",
  alternates: {
    canonical: '/resume',
    languages: { en: '/resume', 'x-default': '/resume' },
  },
  openGraph: {
    title: "Resume - Professional Profile",
    description: "Resume of Rahul Aitla — Full Stack & AI Engineer experienced in voice AI systems, backend engineering and production full stack applications.",
    url: "/resume",
  },
};

export default function ResumePage() {
  return (
    <Container className="py-16">
      <PageSchema path="/resume" name="Resume" description="Professional resume of Rahul Aitla — Full Stack & AI Engineer." />
      <div className="space-y-8">
        <div className="space-y-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
            Resume
          </h1>
          <p className="text-muted-foreground mx-auto max-w-2xl text-lg">
            My resume.
          </p>
        </div>
        <Separator />
        <div className="mx-auto max-w-2xl space-y-4">
          <iframe
            src={resumeConfig.url}
            className="min-h-screen w-full"
            title="Rahul Aitla's resume"
          ></iframe>
          <p className="text-muted-foreground text-center text-sm">
            Trouble viewing?{' '}
            <a
              href={resumeConfig.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline underline-offset-4"
            >
              Open or download the PDF
            </a>
          </p>
        </div>
      </div>
    </Container>
  );
}
