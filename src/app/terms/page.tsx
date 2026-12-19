import { ShieldCheck } from "lucide-react";
import { EaseHeading } from "@/components/story/EaseHeading";

const CLAUSES = [
  {
    id: "scope",
    num: "01",
    label: "Scope & Validity",
    title: "Scope of Freight & Relocation Services",
    body: "Al-Masar Logistics UAE operates as a licensed freight forwarder, Dubai Customs broker, and relocation carrier under UAE Federal Maritime and Land Transport regulations. Written quotations remain valid for 14 calendar days unless carrier fuel or port surcharges adjust.",
  },
  {
    id: "customs",
    num: "02",
    label: "Customs & Demurrage",
    title: "Customs Clearance & Zero-Demurrage Terms",
    body: "All government duties, UAE VAT, and port authority fees are billed strictly at actuals with official Dubai Customs receipts. Pre-filed Bayan declarations require complete shipper documentation at least 24 hours prior to vessel berthing or aircraft arrival.",
  },
  {
    id: "insurance",
    num: "03",
    label: "Insurance & Liability",
    title: "All-Risk Marine & Domestic Transit Insurance",
    body: "Standard carrier liability applies unless All-Risk Marine or Domestic Transit Insurance (up to AED 5,000,000 per move certificate) is elected in writing prior to pickup. Any visible exterior damage must be noted on the signed delivery receipt at handover.",
  },
  {
    id: "incidents",
    num: "04",
    label: "Incident Support",
    title: "When & How We Help If Something Happens",
    body: "In the event of a customs hold, vehicle mechanical delay, or transit incident, Al-Masar Logistics UAE immediately assigns a dedicated JAFZA escalation officer, deploys a standby UAE vehicle within 90 minutes where applicable, and processes documented insurance claims within 7 business days.",
  },
  {
    id: "cancellation",
    num: "05",
    label: "Rescheduling",
    title: "Cancellation & Rescheduling Policy",
    body: "UAE relocation bookings may be rescheduled once at zero cost with at least 48 hours notice. Dedicated charter trucks or airfreight bookings cancelled within 24 hours of dispatch incur actual carrier positioning fees.",
  },
];

export default function TermsPage() {
  return (
    <div className="bg-[#F8FAFC] text-[#0F172A]">
      <section className="bg-[#0F172A] py-20 text-[#F8FAFC] lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#F59E0B]">
            LEGAL &amp; SLA GOVERNANCE
          </p>
          <EaseHeading className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Terms &amp; Conditions.
          </EaseHeading>
          <p className="mt-4 max-w-2xl text-base text-[#F8FAFC]/75">
            Transparent service-level commitments, customs liability terms, and
            all-risk transit coverage governing all Al-Masar Logistics UAE shipments.
          </p>
        </div>
      </section>

      {/* Sidebar Topics + Right-Side Clauses */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-28 rounded-2xl border border-[#0F172A]/12 bg-white p-6 shadow-sm">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#D97706]">
              Clauses Index
            </p>
            <nav className="mt-4 space-y-2">
              {CLAUSES.map((c) => (
                <a
                  key={c.id}
                  href={`#${c.id}`}
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-bold text-[#0F172A]/80 transition-colors hover:bg-[#0F172A]/5 hover:text-[#D97706]"
                >
                  <span className="font-mono text-xs text-[#D97706]">{c.num}</span>
                  <span>{c.label}</span>
                </a>
              ))}
            </nav>
          </div>
        </aside>

        <div className="space-y-6 lg:col-span-8">
          {CLAUSES.map((c) => (
            <article
              key={c.id}
              id={c.id}
              className="scroll-mt-28 rounded-2xl border border-[#0F172A]/12 bg-white p-8 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold text-[#D97706]">
                  CLAUSE {c.num}
                </span>
                <ShieldCheck className="h-4 w-4 text-[#D97706]" />
              </div>
              <h2 className="mt-2 text-2xl font-extrabold text-[#0F172A]">
                {c.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#0F172A]/75 sm:text-base">
                {c.body}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
