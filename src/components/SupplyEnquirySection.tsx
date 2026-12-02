import React from "react";
import Link from "next/link";
import { EmailSlot } from "./EmailSlot";
import { ArrowRightIcon } from "./Icons";
import { RevealOnScroll } from "./RevealOnScroll";
import { WhatsAppSlot } from "./WhatsAppSlot";

const ENQUIRY_TOPICS = [
  "Product enquiries across retail & bulk needs",
  "Product information on dry powders & flakes",
  "Supply enquiries from local or outside areas",
  "General business enquiries with VELAN COMMERCIALS",
];

export function SupplyEnquirySection() {
  return (
    <section
      id="supply"
      className="border-y border-[#d6dfd0] bg-[#e9efe5] py-20 sm:py-24"
    >
      <RevealOnScroll className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1c442d]">
              Business &amp; Supply Enquiries
            </p>

            <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight tracking-tight text-[#1c221d] sm:text-4xl lg:text-[2.65rem]">
              Enquire Directly About Products &amp; Supply
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#465448] sm:text-lg">
              Customers and buyers from different areas or states can reach out
              to VELAN COMMERCIALS regarding product availability across fresh
              produce, spices, and dried &amp; processed food powders.
            </p>

            <div className="mt-8 grid gap-x-8 gap-y-4 border-t border-[#c4d0bd] pt-6 sm:grid-cols-2">
              {ENQUIRY_TOPICS.map((topic) => (
                <p
                  key={topic}
                  className="text-sm leading-relaxed text-[#2c382e]"
                >
                  &mdash;&nbsp;&nbsp;{topic}
                </p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border-l-2 border-[#1c442d] pl-6 sm:pl-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8a5b2e]">
                WhatsApp &amp; Email Enquiry
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-[#1c221d]">
                Connect with VELAN COMMERCIALS
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#465448]">
                Reach us directly on WhatsApp or open Gmail compose to send an
                enquiry.
              </p>

              <div className="mt-7 flex flex-col gap-3">
                <WhatsAppSlot
                  variant="primary"
                  label="Enquire on WhatsApp"
                  className="w-full"
                />

                <div className="grid gap-3 sm:grid-cols-2">
                  <EmailSlot
                    mode="enquiry"
                    variant="light"
                    label="Send Enquiry"
                    className="w-full"
                  />
                  <EmailSlot
                    mode="direct"
                    variant="light"
                    label="Email Us"
                    className="w-full"
                  />
                </div>

                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#1c442d] pt-1 hover:underline"
                >
                  Open Contact &amp; Enquiry Page
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
