const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://emmanuel-asuva-portfolio.onrender.com";
const homeUrl = new URL("/", siteUrl).toString();
const personId = `${homeUrl}#person`;

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId,
    name: "Emmanuel Asuva",
    jobTitle: "Full-stack developer",
    description:
      "Full-stack developer, AWS Certified Cloud Practitioner, photographer and visual storyteller in Kenya.",
    url: homeUrl,
    image: new URL("/opengraph-image", siteUrl).toString(),
    sameAs: [
      "https://github.com/aligulaemmanuel-sketch",
      "https://www.linkedin.com/in/aligula-emmanuel-12tm/",
      "https://instagram.com/_by.manu.perspective",
    ],
    knowsAbout: [
      "Full-stack web development",
      "React",
      "TypeScript",
      "Python",
      "PostgreSQL",
      "AWS cloud fundamentals",
      "Photography",
      "Videography",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${homeUrl}#website`,
    url: homeUrl,
    name: "Emmanuel Asuva | Developer & Visual Storyteller",
    description:
      "Full-stack developer, AWS Cloud Practitioner, photographer and visual storyteller in Kenya.",
    inLanguage: "en-KE",
    publisher: { "@id": personId },
  },
];

const serializedStructuredData = JSON.stringify(structuredData).replace(
  /</g,
  "\\u003c",
);

export default function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializedStructuredData }}
    />
  );
}
