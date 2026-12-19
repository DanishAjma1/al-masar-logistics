"use client";

import Link from "next/link";
import { useState, useMemo } from "react";
import { Calculator, ArrowUpRight, Package, Ship, Home } from "lucide-react";
import { useLang } from "@/components/LanguageContext";

type Mode = "kg" | "container" | "relocation";

const CORRIDORS = [
  { id: "uae-local", label: "Dubai / Intra-UAE", mult: 1.0 },
  { id: "gcc-road", label: "GCC Road (KSA / Qatar / Oman)", mult: 1.55 },
  { id: "intl-sea-air", label: "International (Europe / Asia / US)", mult: 2.35 },
];

const TRANSIT_DAYS = [
  { id: "express", label: "1-2 Days (Express)", mult: 1.45 },
  { id: "priority", label: "3-4 Days (Priority)", mult: 1.15 },
  { id: "standard", label: "5-7 Days (Standard)", mult: 1.0 },
];

export function LogisticsCalculator() {
  const { t } = useLang();
  const [mode, setMode] = useState<Mode>("kg");
  const [weightKg, setWeightKg] = useState(250);
  const [containerSize, setContainerSize] = useState<"20ft" | "40ft">("40ft");
  const [containerCount, setContainerCount] = useState(1);
  const [rooms, setRooms] = useState(4);
  const [corridor, setCorridor] = useState(CORRIDORS[0].id);
  const [speed, setSpeed] = useState(TRANSIT_DAYS[1].id);
  const [coldChain, setColdChain] = useState(false);

  const estimate = useMemo(() => {
    const corrMult = CORRIDORS.find((c) => c.id === corridor)?.mult ?? 1;
    const speedMult = TRANSIT_DAYS.find((d) => d.id === speed)?.mult ?? 1;
    const tempMult = coldChain ? 1.25 : 1.0;

    let base = 0;
    if (mode === "kg") {
      base = Math.max(350, weightKg * 14);
    } else if (mode === "container") {
      base = (containerSize === "40ft" ? 6800 : 4200) * containerCount;
    } else {
      base = 2400 + rooms * 850;
    }

    const total = Math.round((base * corrMult * speedMult * tempMult) / 50) * 50;
    return {
      total,
      customsEst: Math.round(total * 0.08),
      insuranceEst: Math.round(total * 0.03),
    };
  }, [mode, weightKg, containerSize, containerCount, rooms, corridor, speed, coldChain]);

  return (
    <div className="rounded-2xl border border-[#0F172A]/12 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F172A] text-[#F59E0B]">
          <Calculator className="h-5 w-5" />
        </span>
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#D97706]">
            {t("calc.eyebrow")}
          </p>
          <h2 className="text-xl font-extrabold text-[#0F172A] sm:text-2xl">
            {t("calc.title")}
          </h2>
        </div>
      </div>

      {/* Mode Switcher */}
      <div className="mt-6 grid grid-cols-3 gap-2">
        {[
          { id: "kg" as Mode, label: t("calc.kg"), icon: Package },
          { id: "container" as Mode, label: t("calc.container"), icon: Ship },
          { id: "relocation" as Mode, label: t("calc.relocation"), icon: Home },
        ].map((m) => {
          const Icon = m.icon;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-xs font-bold transition-all sm:text-sm ${
                mode === m.id
                  ? "border-[#D97706] bg-[#0F172A] text-[#F8FAFC]"
                  : "border-[#0F172A]/15 bg-[#F8FAFC] text-[#0F172A] hover:border-[#D97706]"
              }`}
            >
              <Icon className="h-4 w-4 text-[#F59E0B]" />
              <span>{m.label}</span>
            </button>
          );
        })}
      </div>

      {/* Dynamic Inputs */}
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {mode === "kg" && (
          <div className="sm:col-span-2">
            <label className="flex justify-between text-xs font-bold uppercase tracking-wider text-[#0F172A]/75">
              <span>Cargo Weight (KG)</span>
              <span className="text-[#D97706]">{weightKg} kg</span>
            </label>
            <input
              type="range"
              min={20}
              max={5000}
              step={10}
              value={weightKg}
              onChange={(e) => setWeightKg(Number(e.target.value))}
              className="mt-2 w-full accent-[#D97706]"
            />
          </div>
        )}

        {mode === "container" && (
          <>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A]/75">
                Container Size
              </label>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {(["20ft", "40ft"] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setContainerSize(sz)}
                    className={`rounded-md border py-2 text-xs font-bold ${
                      containerSize === sz
                        ? "border-[#D97706] bg-[#D97706] text-[#F8FAFC]"
                        : "border-[#0F172A]/15 text-[#0F172A]"
                    }`}
                  >
                    {sz} FCL
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A]/75">
                Units ({containerCount})
              </label>
              <input
                type="number"
                min={1}
                max={20}
                value={containerCount}
                onChange={(e) => setContainerCount(Math.max(1, Number(e.target.value)))}
                className="mt-2 w-full rounded-md border border-[#0F172A]/15 bg-[#F8FAFC] px-3 py-2 text-sm font-bold text-[#0F172A]"
              />
            </div>
          </>
        )}

        {mode === "relocation" && (
          <div className="sm:col-span-2">
            <label className="flex justify-between text-xs font-bold uppercase tracking-wider text-[#0F172A]/75">
              <span>Villa Bedrooms / Office Zones</span>
              <span className="text-[#D97706]">{rooms} Rooms</span>
            </label>
            <input
              type="range"
              min={1}
              max={12}
              value={rooms}
              onChange={(e) => setRooms(Number(e.target.value))}
              className="mt-2 w-full accent-[#D97706]"
            />
          </div>
        )}

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A]/75">
            Corridor
          </label>
          <select
            value={corridor}
            onChange={(e) => setCorridor(e.target.value)}
            className="mt-2 w-full rounded-md border border-[#0F172A]/15 bg-[#F8FAFC] px-3 py-2.5 text-sm font-semibold text-[#0F172A]"
          >
            {CORRIDORS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A]/75">
            Transit Window (Days)
          </label>
          <select
            value={speed}
            onChange={(e) => setSpeed(e.target.value)}
            className="mt-2 w-full rounded-md border border-[#0F172A]/15 bg-[#F8FAFC] px-3 py-2.5 text-sm font-semibold text-[#0F172A]"
          >
            {TRANSIT_DAYS.map((d) => (
              <option key={d.id} value={d.id}>
                {d.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <label className="mt-4 flex items-center gap-2.5 text-xs font-bold text-[#0F172A]">
        <input
          type="checkbox"
          checked={coldChain}
          onChange={(e) => setColdChain(e.target.checked)}
          className="h-4 w-4 accent-[#D97706]"
        />
        <span>Add Cold-Chain Temperature Control (-22°C to +18°C)</span>
      </label>

      {/* Output Bar */}
      <div className="mt-6 flex flex-col justify-between gap-4 rounded-xl bg-[#0F172A] p-5 text-[#F8FAFC] sm:flex-row sm:items-center">
        <div>
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#F59E0B]">
            {t("calc.estimate")}
          </span>
          <div className="mt-1 text-3xl font-extrabold tracking-tight">
            AED {estimate.total.toLocaleString()}
          </div>
          <div className="mt-1 text-[11px] text-[#F8FAFC]/65">
            Est. Customs Filing: AED {estimate.customsEst.toLocaleString()} · All-Risk Cover: AED {estimate.insuranceEst.toLocaleString()}
          </div>
        </div>
        <Link
          href={`/contact?service=${encodeURIComponent(`Calculator Estimate: AED ${estimate.total.toLocaleString()} (${mode})`)}#quote-form`}
          className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#D97706] px-5 py-3 text-sm font-bold text-[#F8FAFC] transition-colors hover:bg-[#B45309]"
        >
          <span>{t("calc.lock")}</span>
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
