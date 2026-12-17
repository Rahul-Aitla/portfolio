import Link from 'next/link';
import Container from '@/components/layouts/Container';

export default function NotFound() {
  return (
    <Container className="py-24">
      <div className="flex flex-col items-center justify-center space-y-6 text-center">
        <p className="font-mono text-sm text-neutral-500 dark:text-neutral-400">404</p>
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 md:text-4xl dark:text-neutral-50">
          Page not found
        </h1>
        <p className="max-w-md text-neutral-600 dark:text-neutral-400">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-neutral-700 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-300"
          >
            Back home
          </Link>
          <Link
            href="/projects"
            className="rounded-lg border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
          >
            View projects
          </Link>
        </div>
      </div>
    </Container>
  );
}
