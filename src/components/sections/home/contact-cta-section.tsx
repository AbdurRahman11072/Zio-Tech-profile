"use client";

import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "./contact/contact-form";
import { ArrowUpRight, MapPin, Mail, Phone } from "lucide-react";
import { motion } from "framer-motion";
import { contactDetails } from "@/data/footer.data";

export function ContactCtaSection() {
  return (
    <section id="contact" className="w-full lg:px-10 flex justify-center">
      {/* Adaptive Card Container with ZIO TECH Cyan-to-Mint Gradient Border */}
      <div
        className="w-full text-foreground rounded-[20px] sm:rounded-[24px] p-6 sm:p-10 md:p-12 shadow-[0_20px_54px_rgba(16,58,94,0.12)] dark:shadow-[0_24px_64px_rgba(3,9,18,0.85)] flex flex-col lg:flex-row items-start justify-between gap-10 lg:gap-14 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(var(--card), var(--card)) padding-box, linear-gradient(225deg, #06B6D4 0%, rgba(5, 135, 202, 0.22) 46%, rgba(5, 135, 202, 0.16) 54%, #4DC9A0 100%) border-box",
          border: "1.5px solid transparent",
        }}
      >
        {/* Left Column: Headline, CEO Profile & Dhaka Office Details */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="w-full lg:w-5/12 flex flex-col items-start relative z-10"
        >
          <span className="text-[#0369A1] dark:text-[#06B6D4] font-mono text-xs sm:text-sm uppercase tracking-[0.14em] mb-3">
            [ Start A Conversation ]
          </span>
          <h2
            id="contact-section-heading"
            className="text-3xl md:text-4xl lg:text-[38px] font-display font-bold tracking-tight leading-[1.18] mb-7 text-foreground"
          >
            How Can{" "}
            <span className="italic font-serif font-normal text-[#0587CA] dark:text-[#5EC2F0]">
              ZIO TECH
            </span>{" "}
            Help You Scale?
          </h2>

          {/* CEO Portrait Card */}
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#F4F8FC] dark:bg-[#07111F]/90 border border-[#103A5E]/12 dark:border-[#5EC2F0]/15 w-full mb-6">
            <div className="w-20 h-20 rounded-xl overflow-hidden relative shrink-0 bg-[#E3EFFA] dark:bg-[#132338] border border-[#103A5E]/18 dark:border-[#5EC2F0]/25">
              <Image
                src="/zio/isar-uddin.png"
                alt="Md. Isar Uddin — CEO, ZIO TECH LIMITED"
                fill
                sizes="80px"
                className="object-cover object-top"
              />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-display font-bold text-foreground tracking-tight">
                Md. Isar Uddin
              </h3>
              <p className="text-xs sm:text-sm text-[#0369A1] dark:text-[#5EC2F0] font-medium">
                Chief Executive Officer
              </p>
              <p className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5">
                ZIO TECH LIMITED · Dhaka, Bangladesh
              </p>
            </div>
          </div>

          {/* Direct Office & Contact Info */}
          <div className="space-y-3.5 w-full mb-7 text-sm text-[#475569] dark:text-slate-300">
            <div className="flex items-start gap-3">
              <MapPin className="w-4.5 h-4.5 text-[#0F766E] dark:text-[#4DC9A0] shrink-0 mt-0.5" />
              <span className="leading-relaxed whitespace-pre-line">
                {contactDetails.address}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-4.5 h-4.5 text-[#0F766E] dark:text-[#4DC9A0] shrink-0" />
              <a
                href={`tel:${contactDetails.phone.replace(/\s+/g, "")}`}
                className="hover:text-[#0587CA] dark:hover:text-[#06B6D4] transition-colors"
              >
                {contactDetails.phone}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-4.5 h-4.5 text-[#0F766E] dark:text-[#4DC9A0] shrink-0" />
              <a
                href={`mailto:${contactDetails.email}`}
                className="hover:text-[#0587CA] dark:hover:text-[#06B6D4] transition-colors"
              >
                {contactDetails.email}
              </a>
            </div>
          </div>

          {/* Direct WhatsApp Button */}
          <Link
            href={`https://wa.me/${contactDetails.whatsappRaw}?text=${encodeURIComponent(
              "Hi ZIO TECH LIMITED, I'd like to discuss a project consultation."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-between gap-4 px-5 py-3.5 rounded-xl bg-[#F4F8FC] hover:bg-[#E7F2FA] dark:bg-[#07111F] dark:hover:bg-[#132338] border border-[#103A5E]/15 dark:border-[#5EC2F0]/20 text-foreground font-medium text-sm transition-all duration-200 group"
          >
            <span className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#25D366] animate-pulse" />
              Direct WhatsApp ({contactDetails.phone})
            </span>
            <ArrowUpRight className="w-4 h-4 text-[#0F766E] dark:text-[#4DC9A0] stroke-[2.5] group-hover:rotate-45 transition-transform" />
          </Link>
        </motion.div>

        {/* Right Column: Accessible Consultation Form */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="w-full lg:w-7/12 relative z-10 mt-2 lg:mt-0"
        >
          <ContactForm />
        </motion.div>
      </div>
    </section>
  );
}

export default ContactCtaSection;
