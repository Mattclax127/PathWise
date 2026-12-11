/** Editable site details for the public landing page.
 *  Leave a field empty until you have the real, factual value: empty fields render as a clearly marked
 *  "to be added" placeholder rather than invented content. */
export const SITE = {
  /** Public contact address shown on the landing page, e.g. "hello@yourdomain.com". */
  contactEmail: "",
  founder: {
    /** Your name as you want it shown. */
    name: "",
    /** Short role line, e.g. "Founder". */
    role: "",
    /** Path to an authorized photo of you in /public, e.g. "/founder.jpg". Never a stock or generated image. */
    photoSrc: "",
    /** One to three short, factual paragraphs: why you are building PathWise. No claims you cannot back up. */
    story: [] as string[],
  },
  /** Six photos for the hero mosaic, in order: column 1 top/bottom, column 2 top/bottom, column 3 top/bottom.
   *  Put files in /public/landing/ and set src to "/landing/<file>". Use only photos you own or are licensed to use
   *  (for example Unsplash, credited). Never present stock models as PathWise users. Empty src shows a placeholder. */
  heroPhotos: [
    { src: "", alt: "", credit: "" },
    { src: "", alt: "", credit: "" },
    { src: "", alt: "", credit: "" },
    { src: "", alt: "", credit: "" },
    { src: "", alt: "", credit: "" },
    { src: "", alt: "", credit: "" },
  ] as { src: string; alt: string; credit: string }[],
} as const;
