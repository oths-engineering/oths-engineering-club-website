import type { MeetingImage } from "@/components/meetings/types";

type GalleryImage = MeetingImage & { asset?: { _ref?: string } };

export type MeetingGalleryDoc = {
  _id: string;
  title: string;
  slug: string | null;
  date: string;
  images?: GalleryImage[];
};

export type GalleryShot = {
  key: string;
  image: MeetingImage;
  alt: string;
  meetingTitle: string;
  meetingSlug: string | null;
  date: string;
};

export function pickRandomGalleryShots(docs: MeetingGalleryDoc[], count = 4): GalleryShot[] {
  const pool: GalleryShot[] = docs.flatMap((doc) =>
    (doc.images ?? [])
      .filter((img) => img?.asset?._ref)
      .map((img) => ({
        key: `${doc._id}-${img._key ?? img.asset?._ref}`,
        image: img,
        alt: img.alt?.trim() || doc.title,
        meetingTitle: doc.title,
        meetingSlug: doc.slug,
        date: doc.date,
      }))
  );

  // Fisher-Yates shuffle, then take the first `count` images.
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  return pool.slice(0, count);
}
