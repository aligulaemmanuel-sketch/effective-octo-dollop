import { serviceFaqs } from "@/data/serviceFaqs";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: serviceFaqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: {
      "@type": "Answer",
      text: answer,
    },
  })),
};

const serializedStructuredData = JSON.stringify(structuredData).replace(
  /</g,
  "\\u003c",
);

export default function ServiceFaq() {
  return (
    <section
      className="theme-section py-24"
      aria-labelledby="service-faq-heading"
    >
      <div className="mx-auto max-w-4xl px-5">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-[#687386]">
          Helpful answers
        </p>
        <h2
          id="service-faq-heading"
          className="mt-3 text-4xl font-bold tracking-tight"
        >
          Frequently asked questions
        </h2>
        <div className="mt-8 divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {serviceFaqs.map(({ question, answer }) => (
            <details key={question} className="group py-5">
              <summary className="cursor-pointer text-lg font-bold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#087b8c]">
                {question}
              </summary>
              <p className="mt-3 max-w-3xl leading-7 text-[#687386]">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializedStructuredData }}
      />
    </section>
  );
}
