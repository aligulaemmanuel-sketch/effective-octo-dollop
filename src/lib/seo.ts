import type { Metadata } from "next";

const siteName = "Emmanuel Asuva";
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://emmanuel-asuva-portfolio.onrender.com";
const socialImage = new URL("/opengraph-image", siteUrl).toString();

export function createPageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const canonicalUrl = new URL(path, siteUrl).toString();
  const socialTitle = `${title} | ${siteName}`;

  return {
    title,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: socialTitle,
      description,
      url: canonicalUrl,
      siteName,
      locale: "en_KE",
      type: "website",
      images: [
        {
          url: socialImage,
          width: 1200,
          height: 630,
          alt: socialTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [socialImage],
    },
  };
}
