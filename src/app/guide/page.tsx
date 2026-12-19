import { CheckCircle2, FileCheck2, AlertTriangle } from "lucide-react";
import { EaseHeading } from "@/components/story/EaseHeading";
import { QuoteTriggerButton } from "@/components/QuoteTriggerButton";

const TOPICS = [
  {
    id: "customs",
    code: "01",
    label: "Dubai Customs & Mirsal 2",
    title: "Required Import & Export Documentation",
    summary:
      "Pre-filing your Dubai Customs Bayan 24 hours before vessel berthing or DXB landing eliminates port demurrage and storage penalties.",
    steps: [
      "Commercial Invoice attested with 8-digit HS Codes and country of origin",
      "Packing List detailing gross weight, net weight, and pallet/carton count",
      "Original Bill of Lading (Sea FCL/LCL) or Master Air Waybill (DXB/DWC)",
      "Active UAE Trade License & Dubai Trade Importer Code (Mirsal 2)",
    ],
  },
  {
    id: "relocation",
    code: "02",
    label: "UAE Relocation Checklist",
    title: "48-Hour Pre-Move Preparation",
    summary:
      "Follow this sequence before our white-glove crew arrives so your villa or headquarters move finishes on schedule with zero damage.",
    steps: [
      "Secure community move-in / move-out permit (Emaar, Nakheel, Damac, Aldar)",
      "Set aside passports, Emirates IDs, jewelry, and personal laptops for hand carry",
      "Defrost refrigerators and drain washing machines 24 hours prior to packing",
      "Review and sign the barcoded digital room-by-room inventory manifest",
    ],
  },
  {
    id: "cold-chain",
    code: "03",
    label: "GCC Cold-Chain & Bayan",
    title: "Temperature-Controlled Cross-Border Rules",
    summary:
      "Pharma, food, and chemical loads moving across UAE, KSA, Qatar, and Oman require calibrated telemetry and pre-cleared border permits.",
    steps: [
      "Pre-cool reefer trailers to target setpoint (-22°C to +18°C) prior to loading",
      "Pair calibrated Bluetooth/GPS logger ID with the GCC Bayan manifest",
      "File Dubai Municipality / SFDA health certificates 24h before Al Ghuwaifat border",
      "Verify tamper-evident customs seal number at JAFZA gate departure",
    ],
  },
  {
    id: "incident-support",
    code: "04",
    label: "If Something Happens",
    title: "24/7 Incident Response & Claim Resolution",
    summary:
      "If a border delay, customs inspection hold, temperature excursion, or transit damage occurs, our JAFZA Control Tower steps in immediately.",
    steps: [
      "Immediate Alert: Automated SMS & WhatsApp notification within 15 minutes of any exception",
      "Dedicated Escalation Officer: Licensed broker dispatched directly to port or border gate",
      "Backup Vehicle Dispatch: Standby reefer or air-ride truck deployed within 90 minutes across UAE",
      "Fast-Track Claims: Photo-documented survey and marine insurance settlement within 7 business days",
    ],
  },
];

export default function GuidePage() {
  return (
    <div className="bg-[#F8FAFC] text-[#0F172A]">
      <section className="bg-[#0F172A] py-20 text-[#F8FAFC] lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#F59E0B]">
            OPERATIONAL HANDBOOK
          </p>
          <EaseHeading className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            UAE Shipping &amp; Relocation Guide.
          </EaseHeading>
          <p className="mt-4 max-w-2xl text-base text-[#F8FAFC]/75">
            Step-by-step customs procedures, relocation checklists, and exactly
            how our 24/7 Control Tower protects your cargo if an exception occurs.
          </p>
        </div>
      </section>

      {/* Desktop-Only Quick Overview Strip (short view for big screens) */}
      <section className="hidden border-b border-[#0F172A]/10 bg-white lg:block">
        <div className="mx-auto grid max-w-7xl grid-cols-4 divide-x divide-[#0F172A]/10 px-8 py-5">
          {TOPICS.map((t) => (
            <a
              key={t.id}
              href={`#${t.id}`}
              className="group px-5 first:pl-0 last:pr-0"
            >
              <span className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#D97706]">
                STEP {t.code}
              </span>
              <div className="mt-1 text-sm font-extrabold text-[#0F172A] transition-colors group-hover:text-[#D97706]">
                {t.label}
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Sidebar Topics + Right-Side Detailed Explanation */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-28 rounded-2xl border border-[#0F172A]/12 bg-white p-6 shadow-sm">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#D97706]">
              Guide Topics
            </p>
            <nav className="mt-4 space-y-2">
              {TOPICS.map((t) => (
                <a
                  key={t.id}
                  href={`#${t.id}`}
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-bold text-[#0F172A]/80 transition-colors hover:bg-[#0F172A]/5 hover:text-[#D97706]"
                >
                  <span className="font-mono text-xs text-[#D97706]">{t.code}</span>
                  <span>{t.label}</span>
                </a>
              ))}
            </nav>
            <div className="mt-6 rounded-xl bg-[#0F172A] p-4 text-xs text-[#F8FAFC]">
              <div className="flex items-center gap-2 font-bold text-[#F59E0B]">
                <AlertTriangle className="h-4 w-4" />
                <span>24/7 Emergency Desk</span>
              </div>
              <p className="mt-1.5 text-[#F8FAFC]/75">
                Active shipment hold or border issue? Call +971 4 880 4200 immediately.
              </p>
            </div>
          </div>
        </aside>

        <div className="space-y-10 lg:col-span-8">
          {TOPICS.map((t) => (
            <article
              key={t.id}
              id={t.id}
              className="scroll-mt-28 rounded-2xl border border-[#0F172A]/12 bg-white p-8 shadow-sm"
            >
              <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#D97706]">
                SECTION {t.code} · {t.label.toUpperCase()}
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                {t.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#0F172A]/75 sm:text-base">
                {t.summary}
              </p>
              <ul className="mt-6 space-y-3">
                {t.steps.map((step) => (
                  <li
                    key={step}
                    className="flex items-start gap-2.5 text-sm font-medium text-[#0F172A]/90"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}

          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#0F172A] p-8 text-[#F8FAFC] sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <FileCheck2 className="h-9 w-9 shrink-0 text-[#F59E0B]" />
              <div>
                <h3 className="text-lg font-extrabold">Need Pre-Clearance Review?</h3>
                <p className="text-xs text-[#F8FAFC]/70">
                  Our JAFZA brokerage desk audits invoices and HS codes before dispatch.
                </p>
              </div>
            </div>
            <QuoteTriggerButton
              service="Customs Pre-Verification"
              label="Submit Documents"
              className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#D97706] px-5 py-3 text-sm font-bold text-[#F8FAFC] hover:bg-[#B45309]"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
