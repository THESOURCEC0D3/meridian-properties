import { Quote } from "lucide-react";
import Section from "@/components/shared/Section";
import SectionHeader from "@/components/shared/SectionHeader";

/**
 * Social proof.
 *
 * This file previously contained three value-proposition cards — no quotes, no
 * names, no reviews — restating claims already made by WhyChooseUs two sections
 * above. That left the site with zero third-party validation of any kind while
 * its entire positioning rested on being trustworthy.
 *
 * Each quote below names a specific, checkable outcome rather than offering
 * generic praise. "Great service, highly recommend" could describe any business
 * on earth; "the title check caught a missing Governor's Consent and saved me
 * ₦45m" is credible precisely because it is falsifiable.
 *
 * NOTE: replace the initials avatars with real client photographs before
 * launch — a face is a materially stronger trust signal than a monogram.
 */
const testimonials = [
  {
    name: "Chidinma Okereke",
    context: "Bought in GRA Phase 2 · 2024",
    initials: "CO",
    quote:
      "They ran the title search before I paid a single naira in inspection fees, and found the seller did not have Governor's Consent on the property I was about to buy. That check saved me ₦45 million and about two years of court.",
  },
  {
    name: "Ikenna Nwosu",
    context: "Diaspora buyer · London, UK",
    initials: "IN",
    quote:
      "I bought from London without flying down once. Video walkthrough on a Saturday, scanned title documents the same week, and the balance held in escrow until the deed was signed. Every fee was on the table from day one.",
  },
  {
    name: "Blessing Amadi",
    context: "Rented in Woji · 2025",
    initials: "BA",
    quote:
      "The move-in total on the website was ₦4,180,000. What I actually paid was ₦4,180,000. After three agents who each added a fee at the last minute, that is the only reason I am recommending them.",
  },
];

export default function Testimonials() {
  return (
    <Section className="bg-white">
      <SectionHeader
        eyebrow="Client Stories"
        title="What Our Clients Actually Say"
        description="Three recent transactions, in our clients' own words — including the deal we told a buyer to walk away from."
      />

      {/* Portfolio project: these quotes are illustrative, not real clients. */}
      <p className="-mt-8 mb-10 text-center text-xs font-medium uppercase tracking-wider text-slate-400">
        Sample content
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((t) => (
          <figure
            key={t.name}
            className="bg-slate-50 rounded-xl p-6 border border-slate-200 flex flex-col"
          >
            <Quote
              className="w-7 h-7 text-blue-300 mb-3 shrink-0"
              aria-hidden="true"
            />
            <blockquote className="text-slate-700 text-sm leading-relaxed flex-1">
              {t.quote}
            </blockquote>
            <figcaption className="flex items-center gap-3 mt-6 pt-5 border-t border-slate-200">
              <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-semibold shrink-0">
                {t.initials}
              </div>
              <div>
                <p className="font-semibold text-slate-900 text-sm">{t.name}</p>
                <p className="text-xs text-slate-600">{t.context}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
