import { defineQuery } from "next-sanity";

const MEETING_FIELDS = `_id, title, "slug": slug.current, date, type, branch, summary, slidesUrl, "thumb": gallery[0]`;

export const UPCOMING_MEETINGS_QUERY = defineQuery(
  `*[_type == "meeting" && date >= now()] | order(date asc){${MEETING_FIELDS}}`
);
export const PAST_MEETINGS_QUERY = defineQuery(
  `*[_type == "meeting" && date < now()] | order(date desc){${MEETING_FIELDS}}`
);
export const MEETING_QUERY = defineQuery(
  `*[_type == "meeting" && slug.current == $slug][0]{${MEETING_FIELDS}, body, gallery}`
);
export const MEETING_SLUGS_QUERY = defineQuery(
  `*[_type == "meeting" && defined(slug.current)]{"slug": slug.current, "updated": _updatedAt}`
);
export const MEETING_NAV_QUERY = defineQuery(
  `*[_type == "meeting" && defined(slug.current)] | order(date desc){title, "slug": slug.current, date}`
);
export const MEETING_GALLERY_IMAGES_QUERY = defineQuery(
  `*[_type == "meeting" && defined(gallery)] | order(date desc){
    _id,
    title,
    "slug": slug.current,
    date,
    "images": gallery[]{..., "alt": coalesce(alt, "")}
  }`
);
