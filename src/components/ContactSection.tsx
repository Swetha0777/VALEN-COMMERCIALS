"use client";

import React, { useState } from "react";
import { CATEGORIES, FEATURED_PRODUCTS } from "@/data/catalog";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "./Icons";

interface ContactSectionProps {
  selectedTopic: string;
  onTopicChange: (topic: string) => void;
  submitted: boolean;
  onSubmittedChange: (submitted: boolean) => void;
}

const ENQUIRY_OPTIONS = [
  "General Product Enquiry",
  "Business / Supply Enquiry",
  ...FEATURED_PRODUCTS.map((p) => p.name),
  ...CATEGORIES.map((c) => c.name),
];

export function ContactSection({
  selectedTopic,
  onTopicChange,
  submitted,
  onSubmittedChange,
}: ContactSectionProps) {
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmittedChange(true);
  };

  const handleReset = () => {
    setName("");
    setLocation("");
    setMessage("");
    onSubmittedChange(false);
  };

  return (
    <section
      id="contact"
      className="border-t border-[#e2e6df] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1e4d2b]">
            Contact &amp; Enquiries
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#18221b] sm:text-4xl">
            Contact VELAN COMMERCIALS
          </h2>
          <p className="mt-3 text-base text-[#4a5a4e]">
            Use the enquiry form below to draft a product or supply enquiry.
            Official business contact details below are currently marked as
            placeholders pending final confirmation.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Placeholder Contact Details */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-3xl border border-[#e2e6df] bg-[#faf9f5] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-[#18221b]">
                  Business Contact Details
                </h3>
                <span className="rounded-full border border-[#d6e2cf] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#5c6d60]">
                  Placeholders
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#5c6d60]">
                Actual store address, telephone, and email details will be added
                here once finalized.
              </p>

              <dl className="mt-6 space-y-5">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f1f5ee] text-[#1e4d2b]">
                    <MapPinIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#5c6d60]">
                      Business Address
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#18221b]">
                      [Business Address Placeholder — To be updated]
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f1f5ee] text-[#1e4d2b]">
                    <PhoneIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#5c6d60]">
                      Phone Number
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#18221b]">
                      [Phone Number Placeholder — To be updated]
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f1f5ee] text-[#1e4d2b]">
                    <MailIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#5c6d60]">
                      Email Address
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#18221b]">
                      [Email Address Placeholder — To be updated]
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f1f5ee] text-[#1e4d2b]">
                    <ClockIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#5c6d60]">
                      Business Hours
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#18221b]">
                      [Operating Hours Placeholder — To be updated]
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </div>

          {/* Frontend Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#e2e6df] bg-[#faf9f5] p-6 sm:p-8">
              {submitted ? (
                <div className="flex flex-col items-start py-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#e3efe5] text-[#1e4d2b]">
                    <CheckCircleIcon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-[#18221b]">
                    Enquiry Preview Recorded
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4a5a4e]">
                    Thank you,{" "}
                    <span className="font-semibold text-[#18221b]">
                      {name || "Visitor"}
                    </span>
                    . This is a frontend prototype preview—no backend message has
                    been transmitted yet. Once backend and contact channels are
                    connected, enquiries like this will be routed directly to
                    VELAN COMMERCIALS.
                  </p>

                  <div className="mt-5 w-full rounded-2xl border border-[#dce3d7] bg-white p-4 text-sm text-[#2c3b30]">
                    <p>
                      <span className="font-semibold">Topic:</span>{" "}
                      {selectedTopic}
                    </p>
                    {location && (
                      <p className="mt-1">
                        <span className="font-semibold">Area / State:</span>{" "}
                        {location}
                      </p>
                    )}
                    {message && (
                      <p className="mt-1">
                        <span className="font-semibold">Message:</span>{" "}
                        {message}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 inline-flex items-center rounded-full bg-[#1e4d2b] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#14361d]"
                  >
                    Prepare Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-[#18221b]">
                      Send a Product Enquiry
                    </h3>
                    <span className="text-xs text-[#5c6d60]">
                      Prototype Form (Frontend Only)
                    </span>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#3b4a3f]"
                      >
                        Your Name / Business Name
                      </label>
                      <input
                        id="enquiry-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your name"
                        className="mt-2 w-full rounded-xl border border-[#d6ded2] bg-white px-4 py-3 text-sm text-[#18221b] placeholder:text-[#869489] focus:border-[#1e4d2b] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-location"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#3b4a3f]"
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
                        className="mt-2 w-full rounded-xl border border-[#d6ded2] bg-white px-4 py-3 text-sm text-[#18221b] placeholder:text-[#869489] focus:border-[#1e4d2b] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-interest"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#3b4a3f]"
                    >
                      Product or Category of Interest
                    </label>
                    <select
                      id="enquiry-interest"
                      value={selectedTopic}
                      onChange={(e) => onTopicChange(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-[#d6ded2] bg-white px-4 py-3 text-sm text-[#18221b] focus:border-[#1e4d2b] focus:outline-none"
                    >
                      {ENQUIRY_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#3b4a3f]"
                    >
                      Enquiry Details
                    </label>
                    <textarea
                      id="enquiry-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share the products you are enquiring about and any relevant buyer questions..."
                      className="mt-2 w-full rounded-xl border border-[#d6ded2] bg-white px-4 py-3 text-sm text-[#18221b] placeholder:text-[#869489] focus:border-[#1e4d2b] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-[#5c6d60]">
                      Product showcase enquiry only — no online payments or
                      orders.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full bg-[#1e4d2b] px-7 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#14361d]"
                    >
                      Submit Enquiry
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
