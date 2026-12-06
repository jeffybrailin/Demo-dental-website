"use client";

import { emiBanks, emiTenures, formatINR, monthlyInstallment } from "@/data/indianClinicData";
import { useState } from "react";

type EMICalculatorProps = {
  amount: number;
  onAmount: (amount: number) => void;
};

export function EMICalculator({ amount, onAmount }: EMICalculatorProps) {
  const [tenure, setTenure] = useState<(typeof emiTenures)[number]>(12);
  const monthly = monthlyInstallment(amount, tenure);
  const clamped = Math.min(300000, Math.max(10000, amount));

  return (
    <section id="emi" className="scroll-mt-32">
      <div className="rounded-[1.75rem] border border-line bg-white p-6 sm:p-8">
        <p className="text-[11px] font-medium tracking-[0.2em] text-gold-deep uppercase">0% No-Cost EMI</p>
        <h2 className="mt-3 text-3xl font-medium tracking-tight sm:text-4xl">The fee, divided. Interest stays at zero.</h2>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <div className="flex items-end justify-between gap-4">
              <label htmlFor="emi-cost" className="text-sm text-mist">
                Treatment cost
              </label>
              <p className="text-2xl font-medium tracking-tight">{formatINR(clamped)}</p>
            </div>
            <input
              id="emi-cost"
              type="range"
              min={10000}
              max={300000}
              step={1000}
              value={clamped}
              onChange={(event) => onAmount(Number(event.target.value))}
              aria-valuemin={10000}
              aria-valuemax={300000}
              aria-valuenow={clamped}
              aria-label="Treatment cost"
              className="mt-4 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-line accent-teal"
            />
            <div className="mt-2 flex justify-between text-[11px] text-mist">
              <span>{formatINR(10000)}</span>
              <span>{formatINR(300000)}</span>
            </div>
            <p className="mt-6 text-sm text-mist">Tenure</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {emiTenures.map((months) => {
                const selected = months === tenure;
                return (
                  <button
                    key={months}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setTenure(months)}
                    className={`rounded-full border px-4 py-2 text-sm ${selected ? "border-obsidian bg-obsidian text-white" : "border-line"}`}
                  >
                    {months} Months
                  </button>
                );
              })}
            </div>
          </div>
          <div className="rounded-[1.5rem] bg-alabaster p-6">
            <p className="text-[11px] tracking-[0.18em] text-gold-deep uppercase">Monthly installment</p>
            <p data-testid="emi-monthly" className="mt-2 text-4xl font-medium tracking-tight">
              {formatINR(monthly)}
              <span className="text-lg text-mist">/month</span>
            </p>
            <p className="mt-3 text-sm leading-6 text-mist">
              {formatINR(clamped)} over {tenure} months. Interest {formatINR(0)}. You pay {formatINR(clamped)} in total.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {emiBanks.map((bank) => (
                <li key={bank} className="rounded-full border border-line bg-white px-3 py-1 text-xs font-medium">
                  {bank}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-5 text-mist">
              Illustrative 0% schedule for plans from ₹10,000. The desk confirms the partner bank at the visit. It is not a loan until that bank approves it.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
