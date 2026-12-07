"use client";

import { emiBanks, emiTenures, formatINR, monthlyInstallment } from "@/data/indianClinicData";
import { useState } from "react";

type EMICalculatorProps = {
  amount: number;
  onAmount: (amount: number) => void;
};

export function EMICalculator({ amount, onAmount }: EMICalculatorProps) {
  const [tenure, setTenure] = useState<(typeof emiTenures)[number]>(12);
  const clamped = Math.min(300000, Math.max(10000, amount));
  const monthly = monthlyInstallment(clamped, tenure);

  return (
    <section id="emi" className="scroll-mt-48">
      <div className="border-b border-line pb-4">
        <p className="num text-[11px] tracking-[0.18em] text-gold uppercase">0% No-Cost EMI</p>
        <h2 className="mt-2 font-serif text-3xl leading-[0.98] sm:text-4xl lg:text-5xl">Interest stays at zero.</h2>
      </div>
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <div className="flex items-end justify-between gap-4 border-b border-line pb-3">
            <label htmlFor="emi-cost" className="text-sm text-mist">
              Treatment cost
            </label>
            <p className="num text-2xl font-semibold">{formatINR(clamped)}</p>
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
            className="mt-5 h-px w-[calc(100%-3rem)] cursor-pointer appearance-none bg-obsidian accent-teal sm:w-full"
          />
          <div className="num mt-2 flex w-[calc(100%-3rem)] justify-between text-[11px] text-mist sm:w-full">
            <span>{formatINR(10000)}</span>
            <span>{formatINR(300000)}</span>
          </div>
          <p className="mt-6 text-sm text-mist">Tenure</p>
          <div className="mt-3 flex border border-line">
            {emiTenures.map((months) => {
              const selected = months === tenure;
              return (
                <button
                  key={months}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setTenure(months)}
                  className={`num min-h-11 flex-1 border-r border-line px-2 text-sm last:border-r-0 ${selected ? "bg-obsidian text-white" : "hover:bg-white"}`}
                >
                  {months} mo
                </button>
              );
            })}
          </div>
          <p className="num mt-4 text-[11px] tracking-wide text-mist uppercase">{emiBanks.join("  ·  ")}</p>
        </div>
        <div className="min-w-0 overflow-x-auto">
        <table className="w-full min-w-[20rem] border-collapse text-xs sm:text-sm">
          <caption className="sr-only">Zero-interest schedule for the selected treatment cost</caption>
          <thead>
            <tr className="num border-b border-line text-left text-[10px] tracking-[0.16em] text-mist uppercase">
              <th className="py-2 font-normal">Tenure</th>
              <th className="py-2 font-normal">Monthly</th>
              <th className="py-2 font-normal">Interest</th>
              <th className="py-2 font-normal">Total</th>
            </tr>
          </thead>
          <tbody>
            {emiTenures.map((months) => {
              const installment = monthlyInstallment(clamped, months);
              const selected = months === tenure;
              return (
                <tr key={months} className={selected ? "bg-white" : undefined}>
                  <th className="border-b border-line py-3 text-left font-normal">{months} months</th>
                  <td className="num border-b border-line py-3 font-semibold">
                    {selected ? (
                      <span data-testid="emi-monthly">
                        {formatINR(installment)}
                        <span className="font-medium text-mist">/month</span>
                      </span>
                    ) : (
                      formatINR(installment)
                    )}
                  </td>
                  <td className="num border-b border-line py-3 font-semibold">{formatINR(0)}</td>
                  <td className="num border-b border-line py-3 font-semibold">{formatINR(clamped)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        </div>
      </div>
      <p className="mt-4 max-w-2xl text-xs leading-5 text-mist">
        Illustrative 0% schedule for plans from ₹10,000. The desk confirms the partner bank at the visit. It is not a loan until that bank approves it.
      </p>
    </section>
  );
}
