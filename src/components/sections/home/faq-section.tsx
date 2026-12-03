"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { DEFAULT_FAQS, FaqItem } from "@/data/faq.data";
import { FaqAccordionItem } from "./faq/faq-accordion-item";
import PrimaryButton from "@/components/ui/primary-button";

interface FaqSectionProps {
  items?: FaqItem[];
  limit?: number;
  showViewAll?: boolean;
}

export function FaqSection({
  items = DEFAULT_FAQS,
  limit = 6,
  showViewAll = true,
}: FaqSectionProps = {}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const displayedFaqs = limit ? items.slice(0, limit) : items;

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="w-full lg:px-10">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
        {/* Left Column: Titles & CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="w-full lg:w-4/12 flex flex-col items-start pt-2"
        >
          <span className="text-[#0369A1] dark:text-[#06B6D4] font-mono text-sm sm:text-base uppercase tracking-[0.14em] mb-4">
            [ Support Center ]
          </span>

          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-display font-bold text-foreground tracking-tight leading-[1.12] mb-5">
            Frequently <br />
            <span className="font-serif italic font-normal text-[#0587CA] dark:text-[#5EC2F0]">
              Asked Questions
            </span>
          </h2>

          <p className="text-primary-text text-[15px] leading-relaxed mb-8">
            Clear answers on ZIO TECH&apos;s delivery process, local payment
            gateways, ISO 27001 audits, and 24/7 support.
          </p>

          <PrimaryButton
            text="Book a Free Consultation"
            href="/#contact"
            size="md"
            glow="md"
          />
        </motion.div>

        {/* Right Column: FAQ Accordions */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="w-full lg:w-8/12 flex flex-col space-y-4"
        >
          {displayedFaqs.map((faq, index) => (
            <FaqAccordionItem
              key={faq.question}
              faq={faq}
              isOpen={openIndex === index}
              onToggle={() => toggleFaq(index)}
              indexNumber={index + 1}
              showCategory={true}
            />
          ))}

          {showViewAll && items.length > displayedFaqs.length && (
            <div className="pt-2 flex justify-start sm:justify-end">
              <Link
                href="/faqs"
                className="inline-flex items-center gap-2 text-[14px] md:text-[15px] font-medium text-[#0369A1] dark:text-[#06B6D4] hover:text-[#0F766E] dark:hover:text-[#4DC9A0] transition-colors group"
              >
                <span>View all {items.length} Support Center FAQs</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.5] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Link>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

export default FaqSection;
