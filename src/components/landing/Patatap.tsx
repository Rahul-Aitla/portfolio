'use client';

import { useState } from 'react';
import { MousePointerClick } from 'lucide-react';
import Container from '@/components/layouts/Container';
import RepeatSeparator from '@/components/ui/repeat-separator';
import SectionHeading from '@/components/common/SectionHeading';

export default function Patatap() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <RepeatSeparator />
      <SectionHeading heading="Interactive Experience" />
      <Container>
        <div className="md:px-5">
          <p className="text-muted-foreground mb-6 px-5 text-sm md:px-0">
            i love interactive stuff so enjoy this!
          </p>
          <div className="overflow-hidden border md:mb-12 mb-6 md:rounded-xl">
            {loaded ? (
              <iframe
                src="https://patatap.com/"
                className="aspect-video w-full"
                allow="autoplay"
                title="Patatap Interactive"
              />
            ) : (
              <button
                type="button"
                onClick={() => setLoaded(true)}
                className="group bg-muted/30 hover:bg-muted/50 relative grid aspect-video w-full cursor-pointer place-items-center transition-colors"
                aria-label="Load the Patatap interactive experience"
              >
                <span className="flex flex-col items-center gap-3 px-6 text-center">
                  <span className="border-border bg-background text-muted-foreground group-hover:text-foreground flex size-12 items-center justify-center rounded-full border shadow-sm transition-colors">
                    <MousePointerClick className="size-5" />
                  </span>
                  <span className="text-foreground text-sm font-medium">
                    Tap to load the interactive experience
                  </span>
                  <span className="text-muted-foreground max-w-xs text-xs text-balance">
                    Loads third-party content from patatap.com — a musical toy you play with your
                    keyboard
                  </span>
                </span>
              </button>
            )}
          </div>
        </div>
      </Container>
    </>
  );
}
