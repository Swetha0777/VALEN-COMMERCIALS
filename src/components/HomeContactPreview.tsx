import React from "react";
import Link from "next/link";
import { BUSINESS_EMAIL, getDirectEmailUrl } from "@/lib/email";
import { WHATSAPP_DISPLAY, getWhatsAppUrl } from "@/lib/whatsapp";
import {
  ArrowRightIcon,
  ClockIcon,
  MailIcon,
  MapPinIcon,
  WhatsAppIcon,
} from "./Icons";
import { RevealOnScroll } from "./RevealOnScroll";

export function HomeContactPreview() {
  return (
    <section className="bg-[#faf7f0] py-16 sm:py-20">
      <RevealOnScroll className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#dfd8ca] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1c442d]">
              Contact Preview
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#1c221d] sm:text-4xl">
              Visit the Contact &amp; Enquiry Page
            </h2>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-[#1c442d] px-6 py-3 text-sm font-medium text-[#faf7f0] transition-colors hover:bg-[#153522]"
          >
            Open Contact Page
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <dl className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-start gap-3.5">
            <MapPinIcon className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#1c442d]" />
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#667268]">
                Address
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#1c221d]">
                [Business Address Placeholder]
              </dd>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <WhatsAppIcon className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#1c442d]" />
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#667268]">
                WhatsApp
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#1c221d]">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1c442d] hover:underline"
                >
                  {WHATSAPP_DISPLAY}
                </a>
              </dd>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <MailIcon className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#1c442d]" />
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#667268]">
                Email
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#1c221d]">
                <a
                  href={getDirectEmailUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`Opens Gmail compose to email ${BUSINESS_EMAIL}`}
                  className="text-[#1c442d] hover:underline"
                >
                  {BUSINESS_EMAIL}
                </a>
              </dd>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <ClockIcon className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#1c442d]" />
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#667268]">
                Hours
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#1c221d]">
                [Operating Hours Placeholder]
              </dd>
            </div>
          </div>
        </dl>
      </RevealOnScroll>
    </section>
  );
}
