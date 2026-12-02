"use client";

import React, { useMemo, useState } from "react";
import { CATEGORIES } from "@/data/catalog";
import {
  BUSINESS_EMAIL,
  getDirectEmailUrl,
  getEmailEnquiryUrl,
} from "@/lib/email";
import { WHATSAPP_DISPLAY, getWhatsAppUrl } from "@/lib/whatsapp";
import { EmailSlot } from "./EmailSlot";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ClockIcon,
  MailIcon,
  MapPinIcon,
  WhatsAppIcon,
} from "./Icons";
import { WhatsAppSlot } from "./WhatsAppSlot";

interface ContactSectionProps {
  initialTopic?: string;
  availableProductNames?: string[];
}

export function ContactSection({
  initialTopic = "General Product Enquiry",
  availableProductNames = [],
}: ContactSectionProps) {
  const enquiryOptions = useMemo(
    () =>
      Array.from(
        new Set([
          "General Product Enquiry",
          "Business / Supply Enquiry",
          ...availableProductNames,
          ...CATEGORIES.map((c) => c.name),
        ])
      ),
    [availableProductNames]
  );

  const validInitial = enquiryOptions.includes(initialTopic)
    ? initialTopic
    : "General Product Enquiry";

  const [selectedTopic, setSelectedTopic] = useState(validInitial);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const selectedProductName = availableProductNames.includes(selectedTopic)
    ? selectedTopic
    : undefined;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setName("");
    setLocation("");
    setMessage("");
    setSubmitted(false);
  };

  return (
    <section
      id="enquiry"
      className="bg-[#faf7f0] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1c442d]">
            Contact &amp; Enquiry
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-[#1c221d] sm:text-5xl">
            Contact VELAN COMMERCIALS
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#4d594f] sm:text-lg">
            Reach out via WhatsApp or email for product information,
            availability enquiries, or business supply discussions.
          </p>
        </div>

        {/* Prominent WhatsApp & Email Enquiry Callout */}
        <div className="mt-10 flex flex-col items-start justify-between gap-6 border-y border-[#d6dfd0] bg-[#e9efe5] px-6 py-7 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1c442d]">
              Direct Messaging
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-semibold text-[#1c221d]">
              Prefer a Quick Product Enquiry?
            </h2>
            <p className="mt-1.5 text-sm text-[#465448]">
              Use WhatsApp for chat or open Gmail compose to write to{" "}
              <a
                href={getDirectEmailUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#1c442d] underline underline-offset-2"
              >
                {BUSINESS_EMAIL}
              </a>
              .
            </p>
          </div>
          <div className="flex w-full flex-col gap-2.5 sm:flex-row lg:w-auto">
            <WhatsAppSlot
              variant="primary"
              label="WhatsApp"
              className="w-full sm:w-auto"
            />
            <EmailSlot
              mode="enquiry"
              variant="light"
              label="Send Enquiry"
              productName={selectedProductName}
              className="w-full sm:w-auto"
            />
            <EmailSlot
              mode="direct"
              variant="light"
              label="Email Us"
              className="w-full sm:w-auto"
            />
          </div>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Business Contact Details */}
          <div className="lg:col-span-5">
            <h2 className="font-serif text-xl font-semibold text-[#1c221d]">
              Business Contact Details
            </h2>
            <p className="mt-2 text-xs text-[#667268]">
              Address and hours below are placeholders until finalized. WhatsApp
              and email links open your messaging or email application.
            </p>

            <dl className="mt-6 divide-y divide-[#dfd8ca] border-y border-[#dfd8ca]">
              <div className="flex items-start gap-4 py-5">
                <MapPinIcon className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#1c442d]" />
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#667268]">
                    Business Address
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#1c221d]">
                    [Business Address Placeholder]
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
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

              <div className="flex items-start gap-4 py-5">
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

              <div className="flex items-start gap-4 py-5">
                <ClockIcon className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#1c442d]" />
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#667268]">
                    Operating Hours
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#1c221d]">
                    [Operating Hours Placeholder]
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-7 flex flex-wrap gap-3">
              <WhatsAppSlot
                variant="light"
                label="Chat with us on WhatsApp"
                className="w-full sm:w-auto"
              />
              <EmailSlot
                mode="direct"
                variant="light"
                label="Email Us"
                className="w-full sm:w-auto"
              />
            </div>
            <p className="mt-2.5 text-xs text-[#667268]">
              Note: Email buttons open Gmail compose in a new tab; direct
              server-side email sending will be added later.
            </p>
          </div>

          {/* Enquiry Preview Form */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-[#dfd8ca] bg-[#f3efe4]/55 p-6 sm:p-9">
              {submitted ? (
                <div className="flex flex-col items-start py-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-md bg-[#e9efe5] text-[#1c442d]">
                    <CheckCircleIcon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-[#1c221d]">
                    Enquiry Draft Ready
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4d594f]">
                    Thank you,{" "}
                    <span className="font-semibold text-[#1c221d]">
                      {name || "Visitor"}
                    </span>
                    . This website does not send emails directly from the
                    browser yet. You can send your enquiry immediately via
                    WhatsApp or open it in your email application below.
                  </p>

                  <div className="mt-5 w-full rounded-md border border-[#dfd8ca] bg-[#faf7f0] p-5 text-sm text-[#2c382e]">
                    <p>
                      <span className="font-semibold">Topic:</span>{" "}
                      {selectedTopic}
                    </p>
                    {location && (
                      <p className="mt-1.5">
                        <span className="font-semibold">Location:</span>{" "}
                        {location}
                      </p>
                    )}
                    {message && (
                      <p className="mt-1.5">
                        <span className="font-semibold">Message:</span>{" "}
                        {message}
                      </p>
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <WhatsAppSlot
                      variant="primary"
                      label="Send on WhatsApp"
                      productName={selectedProductName}
                    />
                    <a
                      href={getEmailEnquiryUrl(selectedProductName)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-[#cfc8b6] bg-white px-5 py-3 text-sm font-medium text-[#1c221d] hover:border-[#1c442d]"
                    >
                      <MailIcon className="h-4 w-4 text-[#1c442d]" />
                      Open Gmail Compose
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="rounded-md px-4 py-3 text-sm font-medium text-[#4d594f] hover:text-[#1c221d]"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#dfd8ca] pb-4">
                    <h2 className="font-serif text-xl font-semibold text-[#1c221d]">
                      Product &amp; Business Enquiry Form
                    </h2>
                    <span className="text-xs text-[#667268]">
                      Frontend Preview
                    </span>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3b473d]"
                      >
                        Name / Business Name
                      </label>
                      <input
                        id="enquiry-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your name"
                        className="mt-2 w-full rounded-md border border-[#d6cfc0] bg-[#faf7f0] px-4 py-3 text-sm text-[#1c221d] placeholder:text-[#8c948c] transition-colors focus:border-[#1c442d] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-location"
                        className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3b473d]"
                      >
                        City / Area / State
                      </label>
                      <input
                        id="enquiry-location"
                        type="text"
                        required
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="e.g., Your city or state"
                        className="mt-2 w-full rounded-md border border-[#d6cfc0] bg-[#faf7f0] px-4 py-3 text-sm text-[#1c221d] placeholder:text-[#8c948c] transition-colors focus:border-[#1c442d] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-interest"
                      className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3b473d]"
                    >
                      Product or Category
                    </label>
                    <select
                      id="enquiry-interest"
                      value={selectedTopic}
                      onChange={(e) => setSelectedTopic(e.target.value)}
                      className="mt-2 w-full rounded-md border border-[#d6cfc0] bg-[#faf7f0] px-4 py-3 text-sm text-[#1c221d] transition-colors focus:border-[#1c442d] focus:bg-white focus:outline-none"
                    >
                      {enquiryOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3b473d]"
                    >
                      Enquiry Message
                    </label>
                    <textarea
                      id="enquiry-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share the products you are enquiring about and any questions..."
                      className="mt-2 w-full rounded-md border border-[#d6cfc0] bg-[#faf7f0] px-4 py-3 text-sm text-[#1c221d] placeholder:text-[#8c948c] transition-colors focus:border-[#1c442d] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-[#667268]">
                      Backend email sending will be connected later.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-md bg-[#1c442d] px-7 py-3 text-sm font-medium text-[#faf7f0] transition-colors hover:bg-[#153522]"
                    >
                      Prepare Enquiry
                      <ArrowRightIcon className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
