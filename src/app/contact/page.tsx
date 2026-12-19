"use client";

import React, { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  MessageSquare,
  CheckCircle2,
  Clock,
  FileText,
  Package,
  Home,
} from "lucide-react";
import { COMPANY } from "@/data/logistics";
import { T } from "@/components/LanguageContext";
import { EaseHeading } from "@/components/story/EaseHeading";
import { RevealSection } from "@/components/story/RevealSection";

type InquiryMode = "quick" | "detailed" | "relocation";

const HUBS = [
  {
    name: "Dubai Command HQ (JAFZA)",
    address: "Jebel Ali Free Zone South, Plot S204, Dubai, UAE",
    phone: "+971 4 880 4200",
    hours: "24/7 Dispatch & Customs Desk",
  },
  {
    name: "Abu Dhabi Industrial Hub (KIZAD)",
    address: "Khalifa Industrial Zone, Sector B12, Abu Dhabi, UAE",
    phone: "+971 2 550 8100",
    hours: "Mon-Sat · 07:00 - 22:00 GST",
  },
  {
    name: "Sharjah Air-Sea Hub (SAIF)",
    address: "Sharjah Airport International Free Zone, Warehouse Q4",
    phone: "+971 6 557 3900",
    hours: "Mon-Sat · 07:00 - 21:00 GST",
  },
];

export default function ContactPage() {
  const [mode, setMode] = useState<InquiryMode>("detailed");
  const [sent, setSent] = useState(false);

  return (
    <div className="bg-[#F8FAFC] text-[#0F172A]">
      {/* 01 / HERO */}
      <section className="bg-[#0F172A] py-20 text-[#F8FAFC] lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#F59E0B]">
            <T k="contact.eyebrow" />
          </p>
          <EaseHeading className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            <T k="contact.title1" /> <span className="text-[#F59E0B]"><T k="contact.title2" /></span>
          </EaseHeading>
          <p className="mt-4 max-w-2xl text-base text-[#F8FAFC]/75">
            <T k="contact.body" />
          </p>
        </div>
      </section>

      {/* 02 / MULTIPLE DIRECT APPROACH OPTIONS */}
      <section className="mx-auto -mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <a
            href={COMPANY.phoneHref}
            className="rounded-2xl border border-[#0F172A]/12 bg-white p-6 shadow-sm transition-all hover:border-[#D97706]"
          >
            <Phone className="h-5 w-5 text-[#D97706]" />
            <h2 className="mt-4 text-base font-extrabold text-[#0F172A]">
              24/7 Direct Call
            </h2>
            <p className="mt-1 text-sm font-bold text-[#D97706]">{COMPANY.phone}</p>
            <p className="mt-1 text-xs text-[#0F172A]/65">Instant Control Tower line</p>
          </a>

          <a
            href="https://wa.me/97148804200"
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl border border-[#0F172A]/12 bg-white p-6 shadow-sm transition-all hover:border-[#D97706]"
          >
            <MessageSquare className="h-5 w-5 text-[#D97706]" />
            <h2 className="mt-4 text-base font-extrabold text-[#0F172A]">
              WhatsApp Dispatch
            </h2>
            <p className="mt-1 text-sm font-bold text-[#D97706]">+971 4 880 4200</p>
            <p className="mt-1 text-xs text-[#0F172A]/65">Send photos &amp; packing lists</p>
          </a>

          <a
            href={`mailto:${COMPANY.email}`}
            className="rounded-2xl border border-[#0F172A]/12 bg-white p-6 shadow-sm transition-all hover:border-[#D97706]"
          >
            <Mail className="h-5 w-5 text-[#D97706]" />
            <h2 className="mt-4 text-base font-extrabold text-[#0F172A]">
              Email Desk
            </h2>
            <p className="mt-1 text-sm font-bold text-[#D97706]">{COMPANY.email}</p>
            <p className="mt-1 text-xs text-[#0F172A]/65">RFQs, tenders &amp; Bayan docs</p>
          </a>

          <a
            href="#quote-form"
            className="rounded-2xl border border-[#D97706] bg-[#0F172A] p-6 text-[#F8FAFC] shadow-sm transition-all hover:bg-[#1E293B]"
          >
            <FileText className="h-5 w-5 text-[#F59E0B]" />
            <h2 className="mt-4 text-base font-extrabold">Itemized Quote</h2>
            <p className="mt-1 text-sm font-bold text-[#F59E0B]">15-Min AED SLA</p>
            <p className="mt-1 text-xs text-[#F8FAFC]/70">Quick or full cargo specs</p>
          </a>
        </div>
      </section>

      {/* 03 / MULTI-MODE QUOTE & INQUIRY HUB */}
      <RevealSection className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div
          id="quote-form"
          className="scroll-mt-28 rounded-3xl border border-[#0F172A]/12 bg-white p-6 shadow-sm sm:p-10 lg:p-12"
        >
          <div className="flex flex-col justify-between gap-6 border-b border-[#0F172A]/10 pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#D97706]">
                02 / TAILORED QUOTE DESK
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A]">
                Choose Your Quote Depth.
              </h2>
            </div>

            {/* 3 Quote Approaches */}
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {[
                { id: "quick" as InquiryMode, label: "Quick Quote (3 Fields)", icon: Clock },
                { id: "detailed" as InquiryMode, label: "Full Freight Specs", icon: Package },
                { id: "relocation" as InquiryMode, label: "UAE Relocation", icon: Home },
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setMode(tab.id);
                      setSent(false);
                    }}
                    className={`inline-flex items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-bold transition-all ${
                      mode === tab.id
                        ? "border-[#D97706] bg-[#0F172A] text-[#F8FAFC]"
                        : "border-[#0F172A]/15 bg-[#F8FAFC] text-[#0F172A] hover:border-[#D97706]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 text-[#F59E0B]" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {sent ? (
            <div className="mt-8 flex items-center gap-3 rounded-2xl border border-[#D97706] bg-[#D97706]/10 p-6">
              <CheckCircle2 className="h-6 w-6 shrink-0 text-[#D97706]" />
              <div>
                <p className="text-sm font-extrabold text-[#0F172A]">
                  Quote request logged with JAFZA Dispatch.
                </p>
                <p className="text-xs text-[#0F172A]/75">
                  Expect your itemized AED quotation and transit schedule within 15 minutes.
                </p>
              </div>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2"
            >
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A]/75">
                  Full Name / Company *
                </label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Tariq Al-Mansoori · Gulf Tech LLC"
                  className="mt-2 w-full rounded-lg border border-[#0F172A]/15 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A]/75">
                  Phone / WhatsApp or Email *
                </label>
                <input
                  required
                  type="text"
                  placeholder="+971 50 123 4567 / ops@company.ae"
                  className="mt-2 w-full rounded-lg border border-[#0F172A]/15 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A]"
                />
              </div>

              {mode === "quick" && (
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A]/75">
                    Origin, Destination &amp; Brief Need *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Jebel Ali to Riyadh · 40ft Reefer next Tuesday"
                    className="mt-2 w-full rounded-lg border border-[#0F172A]/15 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A]"
                  />
                </div>
              )}

              {mode === "detailed" && (
                <>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A]/75">
                      Freight Mode
                    </label>
                    <select className="mt-2 w-full rounded-lg border border-[#0F172A]/15 bg-[#F8FAFC] px-4 py-3 text-sm font-semibold text-[#0F172A]">
                      <option>Sea Freight (20ft / 40ft FCL)</option>
                      <option>Sea Freight (LCL Consolidation)</option>
                      <option>Air Cargo (DXB / DWC Priority)</option>
                      <option>GCC Cold-Chain Road Corridor</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A]/75">
                      Weight (KG) or Container Count
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 1,450 kg or 2x 40ft High-Cube"
                      className="mt-2 w-full rounded-lg border border-[#0F172A]/15 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A]/75">
                      Origin &amp; Destination
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Jebel Ali Port -> Doha Industrial Area"
                      className="mt-2 w-full rounded-lg border border-[#0F172A]/15 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A]/75">
                      Target Budget / Price Expectation (AED)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. AED 8,500 - 11,000 (optional)"
                      className="mt-2 w-full rounded-lg border border-[#0F172A]/15 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A]/75">
                      Cargo / Item Details, HS Code &amp; Special Handling
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Describe commodity, temperature setpoint, hazardous class, or customs clearance requirements..."
                      className="mt-2 w-full rounded-lg border border-[#0F172A]/15 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A]"
                    />
                  </div>
                </>
              )}

              {mode === "relocation" && (
                <>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A]/75">
                      Property / Office Size
                    </label>
                    <select className="mt-2 w-full rounded-lg border border-[#0F172A]/15 bg-[#F8FAFC] px-4 py-3 text-sm font-semibold text-[#0F172A]">
                      <option>1-2 Bedroom Apartment</option>
                      <option>3-5 Bedroom Villa (Dubai / Abu Dhabi)</option>
                      <option>Corporate Office (20-100+ Workstations)</option>
                      <option>International Household Move (Sea / Air)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A]/75">
                      Preferred Move Date
                    </label>
                    <input
                      type="date"
                      className="mt-2 w-full rounded-lg border border-[#0F172A]/15 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A]/75">
                      Pickup / Dropoff Communities &amp; Fragile Items
                    </label>
                    <textarea
                      rows={3}
                      placeholder="e.g. Palm Jumeirah to Saadiyat Island · Piano, marble dining table, climate storage needed for 2 weeks..."
                      className="mt-2 w-full rounded-lg border border-[#0F172A]/15 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A]"
                    />
                  </div>
                </>
              )}

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-md bg-[#D97706] px-8 py-3.5 text-sm font-bold text-[#F8FAFC] transition-colors hover:bg-[#B45309]"
                >
                  Submit Quote Request
                </button>
              </div>
            </form>
          )}
        </div>
      </RevealSection>

      {/* 04 / UAE HUB OFFICES */}
      <RevealSection className="border-t border-[#0F172A]/10 bg-[#0F172A] py-20 text-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#F59E0B]">
            03 / PHYSICAL UAE HUBS
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Visit Our Bonded Operations Desks.
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {HUBS.map((hub) => (
              <div
                key={hub.name}
                className="rounded-2xl border border-[#F8FAFC]/12 bg-[#1E293B] p-6"
              >
                <MapPin className="h-5 w-5 text-[#F59E0B]" />
                <h3 className="mt-4 text-lg font-extrabold text-[#F8FAFC]">
                  {hub.name}
                </h3>
                <p className="mt-2 text-sm text-[#F8FAFC]/75">{hub.address}</p>
                <p className="mt-3 text-sm font-bold text-[#F59E0B]">{hub.phone}</p>
                <p className="mt-1 text-xs text-[#F8FAFC]/60">{hub.hours}</p>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>
    </div>
  );
}
