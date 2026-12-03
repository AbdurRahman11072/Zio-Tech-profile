"use client";

import { useState, useEffect, useRef } from "react";
import { Check, Loader2, AlertCircle, MessageSquare } from "lucide-react";
import { PrimaryButton } from "@/components/ui/primary-button";
import { SERVICE_SCOPE_OPTIONS } from "@/data/contact.data";
import { contactDetails } from "@/data/footer.data";
import { contactService } from "@/services/contact.service";

export function ContactForm() {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [selectedScope, setSelectedScope] = useState(SERVICE_SCOPE_OPTIONS[0]);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const [lastSubmittedInfo, setLastSubmittedInfo] = useState({
    name: "",
    scope: "",
  });
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    whatsapp: "",
    productDetails: "",
  });

  // Listen for scope pre-selection from EngagementFinderSection
  useEffect(() => {
    const handleScopeSelect = (event: Event) => {
      const custom = event as CustomEvent<{ scope?: string }>;
      if (custom.detail?.scope) {
        setSelectedScope(custom.detail.scope);
      }
    };
    window.addEventListener("zio-select-scope", handleScopeSelect);
    return () =>
      window.removeEventListener("zio-select-scope", handleScopeSelect);
  }, []);

  // Sync ARIA invalid/describedby with :user-invalid after interaction
  const syncFieldAria = (
    el: HTMLInputElement | HTMLTextAreaElement,
    announce = false
  ) => {
    const isInvalid =
      typeof el.matches === "function" &&
      (el.matches(":user-invalid") || el.classList.contains("user-invalid-fallback"));

    const errorId = el.dataset.error;
    const baseDescribed = el.dataset.hint ? [el.dataset.hint] : [];

    if (isInvalid) {
      el.setAttribute("aria-invalid", "true");
      if (errorId) {
        el.setAttribute("aria-describedby", [...baseDescribed, errorId].join(" "));
        if (announce) {
          const errorNode = document.getElementById(errorId);
          if (errorNode) {
            setAnnouncement(errorNode.textContent?.trim() || "");
          }
        }
      }
    } else {
      el.setAttribute("aria-invalid", "false");
      if (baseDescribed.length > 0) {
        el.setAttribute("aria-describedby", baseDescribed.join(" "));
      } else {
        el.removeAttribute("aria-describedby");
      }
      if (announce) setAnnouncement("");
    }
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const el = e.currentTarget;
    if (!CSS.supports?.("selector(:user-invalid)") && !el.validity.valid) {
      el.classList.add("user-invalid-fallback");
    } else {
      el.classList.remove("user-invalid-fallback");
    }
    syncFieldAria(el, true);
  };

  const handleFieldInput = (
    e: React.FormEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const el = e.currentTarget;
    if (el.validity.valid) {
      el.classList.remove("user-invalid-fallback");
    }
    syncFieldAria(el, false);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = formRef.current;
    if (form && !form.checkValidity()) {
      const firstInvalid = form.querySelector<
        HTMLInputElement | HTMLTextAreaElement
      >(":invalid");
      form
        .querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
          "input[required], textarea[required]"
        )
        .forEach((field) => {
          if (!field.validity.valid) {
            field.classList.add("user-invalid-fallback");
          }
          syncFieldAria(field, false);
        });
      firstInvalid?.focus();
      setAnnouncement(
        "Please fix the highlighted fields before sending your consultation request."
      );
      return;
    }

    setIsSubmitting(true);
    try {
      await contactService.createContact({
        ...formData,
        budget: selectedScope,
      });
      setLastSubmittedInfo({ name: formData.fullName, scope: selectedScope });
      setSubmitted(true);
      setAnnouncement(
        "Consultation request received. ZIO TECH LIMITED will respond within one business day."
      );
      setFormData({
        fullName: "",
        email: "",
        whatsapp: "",
        productDetails: "",
      });
    } catch {
      setAnnouncement("Unable to submit inquiry. Please email info@ziotechnology.net.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    const waText = encodeURIComponent(
      `Hi ZIO TECH LIMITED, I am ${lastSubmittedInfo.name} inquiring about ${lastSubmittedInfo.scope}.`
    );
    return (
      <div
        role="status"
        aria-live="polite"
        className="py-20 text-center flex flex-col items-center space-y-5"
      >
        <div className="w-20 h-20 rounded-full bg-[#0F766E]/12 dark:bg-[#4DC9A0]/20 border border-[#0F766E]/35 dark:border-[#4DC9A0]/40 text-[#0F766E] dark:text-[#4DC9A0] flex items-center justify-center">
          <Check className="w-10 h-10 stroke-[3]" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-foreground">
          Consultation Request Received
        </h3>
        <p className="text-[#475569] dark:text-slate-300 max-w-md text-sm sm:text-base leading-relaxed">
          Thank you, <strong className="text-foreground">{lastSubmittedInfo.name}</strong>.
          Our engineering leads will review your{" "}
          <span className="text-[#0369A1] dark:text-[#5EC2F0]">{lastSubmittedInfo.scope}</span> scope
          and respond with concrete next steps—not a sales pitch.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href={`https://wa.me/${contactDetails.whatsappRaw}?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#1fb857] text-white font-semibold text-sm transition-colors"
          >
            <MessageSquare className="w-4 h-4" />
            Fast-Track on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="px-5 py-3 rounded-xl bg-[#EEF4F9] hover:bg-[#E1EDF7] dark:bg-[#132338] dark:hover:bg-[#1C3A5E] border border-[#103A5E]/15 dark:border-[#5EC2F0]/20 text-foreground text-sm font-medium transition-colors cursor-pointer"
          >
            Send Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      method="POST"
      noValidate
      onSubmit={handleSubmit}
      aria-labelledby="contact-section-heading"
      className="space-y-6"
    >
      {/* Single polite live announcer for post-interaction errors */}
      <div aria-live="polite" className="visually-hidden">
        {announcement}
      </div>

      {/* Full Name */}
      <div className="space-y-1.5">
        <label
          htmlFor="zio-full-name"
          className="text-sm md:text-[15px] font-medium text-foreground block"
        >
          Full Name <span aria-hidden="true" className="text-[#0587CA] dark:text-[#06B6D4]">*</span>
        </label>
        <input
          id="zio-full-name"
          name="fullName"
          type="text"
          required
          autoComplete="name"
          enterKeyHint="next"
          aria-invalid="false"
          data-error="zio-name-error"
          placeholder="Your full name"
          value={formData.fullName}
          onBlur={handleBlur}
          onInput={handleFieldInput}
          onChange={(e) =>
            setFormData({ ...formData, fullName: e.target.value })
          }
          className="zio-field-input w-full min-h-[48px] bg-[#F4F8FC] dark:bg-[#07111F] border border-[#103A5E]/18 dark:border-[#5EC2F0]/18 focus:border-[#0587CA] dark:focus:border-[#06B6D4] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0587CA] dark:focus-visible:outline-[#06B6D4] rounded-[12px] px-4 py-3 text-foreground placeholder-slate-400 dark:placeholder-slate-500 text-base transition-all"
        />
        <div id="zio-name-error" className="zio-field-error">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Error: Please enter your full name.</span>
        </div>
      </div>

      {/* Email & Phone / WhatsApp Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label
            htmlFor="zio-email"
            className="text-sm md:text-[15px] font-medium text-foreground block"
          >
            Business Email <span aria-hidden="true" className="text-[#0587CA] dark:text-[#06B6D4]">*</span>
          </label>
          <span id="zio-email-hint" className="block text-xs text-[#64748B] dark:text-slate-400">
            Format: name@company.com
          </span>
          <input
            id="zio-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            aria-invalid="false"
            aria-describedby="zio-email-hint"
            data-hint="zio-email-hint"
            data-error="zio-email-error"
            placeholder="you@company.com"
            value={formData.email}
            onBlur={handleBlur}
            onInput={handleFieldInput}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            className="zio-field-input w-full min-h-[48px] bg-[#F4F8FC] dark:bg-[#07111F] border border-[#103A5E]/18 dark:border-[#5EC2F0]/18 focus:border-[#0587CA] dark:focus:border-[#06B6D4] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0587CA] dark:focus-visible:outline-[#06B6D4] rounded-[12px] px-4 py-3 text-foreground placeholder-slate-400 dark:placeholder-slate-500 text-base transition-all"
          />
          <div id="zio-email-error" className="zio-field-error">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Error: Enter a valid email address like you@company.com.</span>
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="zio-phone"
            className="text-sm md:text-[15px] font-medium text-foreground block"
          >
            Phone / WhatsApp
          </label>
          <span id="zio-phone-hint" className="block text-xs text-[#64748B] dark:text-slate-400">
            Optional · Include country code
          </span>
          <input
            id="zio-phone"
            name="whatsapp"
            type="tel"
            autoComplete="tel"
            enterKeyHint="next"
            aria-invalid="false"
            aria-describedby="zio-phone-hint"
            placeholder="+880 17XX-XXXXXX"
            value={formData.whatsapp}
            onChange={(e) =>
              setFormData({ ...formData, whatsapp: e.target.value })
            }
            className="w-full min-h-[48px] bg-[#F4F8FC] dark:bg-[#07111F] border border-[#103A5E]/18 dark:border-[#5EC2F0]/18 focus:border-[#0587CA] dark:focus:border-[#06B6D4] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0587CA] dark:focus-visible:outline-[#06B6D4] rounded-[12px] px-4 py-3 text-foreground placeholder-slate-400 dark:placeholder-slate-500 text-base transition-all"
          />
        </div>
      </div>

      {/* Semantic Fieldset for Service Scope Radio Pills */}
      <fieldset className="space-y-3 pt-1 border-0 p-0 m-0">
        <legend className="text-sm md:text-[15px] font-medium text-foreground block mb-3">
          How Can ZIO TECH Help?
        </legend>
        <div className="flex flex-wrap gap-2.5">
          {SERVICE_SCOPE_OPTIONS.map((option) => {
            const isSelected = selectedScope === option;
            const radioId = `scope-${option.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
            return (
              <label
                key={option}
                htmlFor={radioId}
                className={`px-4 py-2.5 min-h-[44px] inline-flex items-center rounded-[10px] text-xs sm:text-[13.5px] font-medium transition-all cursor-pointer border has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[#0587CA] dark:has-[:focus-visible]:outline-[#06B6D4] ${
                  isSelected
                    ? "bg-[#0587CA]/12 dark:bg-[#0587CA]/20 text-[#0369A1] dark:text-white border-[#0587CA] dark:border-[#06B6D4] shadow-[0_0_14px_rgba(5,135,202,0.16)] dark:shadow-[0_0_16px_rgba(6,182,212,0.2)]"
                    : "bg-[#F4F8FC] dark:bg-[#07111F] text-[#475569] dark:text-slate-300 border-[#103A5E]/15 dark:border-[#5EC2F0]/15 hover:text-foreground dark:hover:text-white hover:border-[#0587CA]/40 dark:hover:border-[#5EC2F0]/35"
                }`}
              >
                <input
                  id={radioId}
                  type="radio"
                  name="serviceScope"
                  value={option}
                  checked={isSelected}
                  onChange={() => setSelectedScope(option)}
                  className="visually-hidden"
                />
                <span>{option}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Project Details */}
      <div className="space-y-1.5 pt-1">
        <label
          htmlFor="zio-details"
          className="text-sm md:text-[15px] font-medium text-foreground block"
        >
          Project or Security Requirements{" "}
          <span aria-hidden="true" className="text-[#0587CA] dark:text-[#06B6D4]">*</span>
        </label>
        <textarea
          id="zio-details"
          name="productDetails"
          rows={4}
          required
          aria-invalid="false"
          data-error="zio-details-error"
          placeholder="Tell us what you are building, your current stack, security goals, or target timeline..."
          value={formData.productDetails}
          onBlur={handleBlur}
          onInput={handleFieldInput}
          onChange={(e) =>
            setFormData({
              ...formData,
              productDetails: e.target.value,
            })
          }
          className="zio-field-input w-full bg-[#F4F8FC] dark:bg-[#07111F] border border-[#103A5E]/18 dark:border-[#5EC2F0]/18 focus:border-[#0587CA] dark:focus:border-[#06B6D4] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0587CA] dark:focus-visible:outline-[#06B6D4] rounded-[12px] px-4 py-3.5 text-foreground placeholder-slate-400 dark:placeholder-slate-500 text-base transition-all resize-y min-h-[130px]"
        />
        <div id="zio-details-error" className="zio-field-error">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Error: Please briefly describe your project or IT requirements.</span>
        </div>
      </div>

      <PrimaryButton
        type="submit"
        disabled={isSubmitting}
        text={isSubmitting ? "Sending Inquiry..." : "Request Technical Consultation"}
        size="md"
        glow="sm"
        customArrow={
          isSubmitting ? (
            <Loader2 className="w-4 h-4 animate-spin text-primary" />
          ) : undefined
        }
      />
    </form>
  );
}
