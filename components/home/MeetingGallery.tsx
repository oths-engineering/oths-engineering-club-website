import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import Container from "@/components/layout/Container";
import Tilt from "./Tilt";
import { GearIcon } from "./Gear";
import { urlFor } from "@/sanity/lib/image";
import { dateParts } from "@/lib/utils";
import type { GalleryShot } from "@/lib/gallery";

const STAGGER = [
  "sm:mt-0 lg:mt-0",
  "sm:mt-10 lg:mt-16",
  "sm:mt-0 lg:mt-6",
  "sm:mt-10 lg:mt-24",
];

const pad = (n: number) => String(n).padStart(2, "0");

export default function MeetingGallery({ shots }: { shots: GalleryShot[] }) {
  return (
    <section className="relative py-24 md:py-32">
      <Container>
        {shots.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {shots.map((shot, i) => {
              const p = dateParts(shot.date);
              const href = shot.meetingSlug ? `/meetings/${shot.meetingSlug}` : "/meetings";

              return (
                <div
                  key={shot.key}
                  data-reveal
                  style={{ "--d": `${i * 0.12}s` } as CSSProperties}
                  className={STAGGER[i % STAGGER.length]}
                >
                  <Tilt>
                    <Link
                      href={href}
                      className="hm-panel group relative flex flex-col overflow-hidden border hm-bd transition-colors duration-300 hover:border-[color:var(--hm-orange-hi)]"
                    >
                      <div className="relative aspect-[4/5] overflow-hidden bg-[color:var(--hm-panel)]">
                        <Image
                          src={urlFor(shot.image).width(720).height(900).url()}
                          alt={shot.alt}
                          width={720}
                          height={900}
                          sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 92vw"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
                          style={{ background: "linear-gradient(to top, rgb(6 8 13 / 0.85), transparent)" }}
                        />
                        <span className="absolute left-0 top-0 bg-[color:var(--hm-bg)] px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest hm-o">
                          {pad(i + 1)}
                        </span>
                        <GearIcon
                          n={8 + i * 2}
                          spin={10 + i * 2}
                          className="hm-b absolute -bottom-4 -right-4 size-20 opacity-40 transition-opacity duration-300 group-hover:opacity-90"
                        />
                      </div>
                      <div className="flex items-center justify-between gap-3 border-t hm-bd p-4">
                        <div className="min-w-0">
                          <p className="truncate font-display text-sm font-extrabold uppercase leading-tight">
                            {shot.meetingTitle}
                          </p>
                          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] hm-mute">
                            {p.month} {p.day} · {p.year}
                          </p>
                        </div>
                        <span className="shrink-0 font-mono text-xs hm-o transition-transform duration-300 group-hover:translate-x-1">
                          →
                        </span>
                      </div>
                      <span className="hm-bar" />
                    </Link>
                  </Tilt>
                </div>
              );
            })}
          </div>
        ) : (
          <div data-reveal className="flex items-center gap-6">
            <GearIcon n={12} className="hm-b size-20" />
            <p className="font-mono text-sm uppercase tracking-[0.25em] hm-mute">
              No photos logged yet. Check back after the next meeting.
            </p>
          </div>
        )}
      </Container>
    </section>
  );
}
