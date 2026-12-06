"use client";

import { Clock, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { priceLabel, treatmentCategories, treatments, type TreatmentCategory } from "@/data/indianClinicData";

type TreatmentSectionProps = {
  onBook: (treatmentId: string) => void;
  onEstimate: (amount: number) => void;
};

export function TreatmentSection({ onBook, onEstimate }: TreatmentSectionProps) {
  const [category, setCategory] = useState<TreatmentCategory>("Dental Implants");
  const visible = treatments.filter((treatment) => treatment.category === category);

  return (
    <section id="treatments" className="scroll-mt-32">
      <div className="max-w-2xl">
        <p className="text-[11px] font-medium tracking-[0.2em] text-gold-deep uppercase">Treatments & Fees</p>
        <h2 className="mt-3 text-4xl font-medium tracking-tight sm:text-5xl">INR fees, written before the chair.</h2>
      </div>
      <div role="tablist" aria-label="Specialties" className="mt-8 flex gap-2 overflow-x-auto pb-1">
        {treatmentCategories.map((item) => {
          const selected = item === category;
          return (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={selected}
              data-testid={`tab-${item}`}
              onClick={() => setCategory(item)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm ${
                selected ? "border-obsidian bg-obsidian text-white" : "border-line bg-white hover:border-teal"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {visible.map((treatment) => (
          <article key={treatment.id} className="flex flex-col rounded-[1.5rem] border border-line bg-white p-6">
            <p className="text-[11px] tracking-[0.16em] text-gold-deep uppercase">{treatment.category}</p>
            <h3 className="mt-2 text-2xl font-medium tracking-tight">{treatment.name}</h3>
            <p className="mt-3 flex-1 text-sm leading-6 text-mist">{treatment.summary}</p>
            <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
              <div className="rounded-2xl bg-alabaster px-3 py-3">
                <dt className="flex items-center gap-1.5 text-mist">
                  <Clock className="h-3.5 w-3.5" aria-hidden />
                  Procedure time
                </dt>
                <dd className="mt-1 font-medium">{treatment.time}</dd>
              </div>
              <div className="rounded-2xl bg-alabaster px-3 py-3">
                <dt className="flex items-center gap-1.5 text-mist">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
                  Warranty
                </dt>
                <dd className="mt-1 font-medium">{treatment.warranty}</dd>
              </div>
            </dl>
            <p className="mt-5 text-2xl font-medium tracking-tight">{priceLabel(treatment)}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                data-testid={`book-${treatment.id}`}
                onClick={() => onBook(treatment.id)}
                className="rounded-full bg-obsidian px-4 py-2.5 text-sm font-medium text-white hover:bg-teal"
              >
                Book This Treatment
              </button>
              {treatment.price >= 10000 ? (
                <button
                  type="button"
                  onClick={() => onEstimate(Math.min(treatment.price, 300000))}
                  className="text-sm font-medium text-teal-deep underline decoration-gold underline-offset-4"
                >
                  Estimate 0% EMI
                </button>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
