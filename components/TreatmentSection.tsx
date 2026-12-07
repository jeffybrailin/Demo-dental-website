"use client";

import Image from "next/image";
import { useState } from "react";
import { formatINR, treatmentCategories, treatments, type TreatmentCategory } from "@/data/indianClinicData";

type TreatmentSectionProps = {
  onBook: (treatmentId: string) => void;
  onEstimate: (amount: number) => void;
};

const scanLine: Record<string, string> = {
  "free-scan": "Photographs, an opinion, and a written INR plan.",
  "single-implant": "Fixture and crown, planned on CBCT.",
  "basal-full-mouth": "Fixed basal teeth, fitted within 72 hours.",
  "all-on-4": "Four fixtures and a same-day bridge.",
  "clear-aligners": "A digital plan, approved before the first tray.",
  "ceramic-braces": "Tooth-coloured brackets, six-week review.",
  "metal-braces": "Fixed braces for growing bites.",
  veneers: "A trial smile, before any enamel is prepared.",
  "smile-design": "Length and shape, before enamel is prepared.",
  "laser-gum": "A Waterlase reshapes the gumline in one visit.",
  rct: "One sitting for most molars.",
  "re-rct": "The old filling comes out under magnification.",
  wisdom: "Third molars removed under local anaesthetic.",
  "kids-pulp": "A milk tooth kept for the permanent space.",
  "jaw-surgery": "Cyst removal, fracture wiring, or a biopsy.",
};

function TreatmentThumb({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="relative h-16 w-20 shrink-0 overflow-hidden border border-line bg-[#1c2422]">
      {failed ? null : (
        <Image src={src} alt={alt} fill sizes="96px" className="object-cover" onError={() => setFailed(true)} />
      )}
    </div>
  );
}

export function TreatmentSection({ onBook, onEstimate }: TreatmentSectionProps) {
  const [category, setCategory] = useState<TreatmentCategory>("Dental Implants");
  const [openId, setOpenId] = useState<string | null>(null);
  const visible = treatments.filter((treatment) => treatment.category === category);

  function choose(next: TreatmentCategory) {
    setCategory(next);
    setOpenId(null);
  }

  return (
    <section id="treatments" className="scroll-mt-48">
      <div className="flex flex-col gap-4 border-b border-line pb-4 md:flex-row md:items-end md:justify-between">
        <div className="min-w-0">
          <p className="num text-[11px] font-medium tracking-[0.18em] text-gold uppercase">For you and your family</p>
          <h2 className="mt-2 font-serif text-3xl leading-[0.98] sm:text-4xl lg:text-5xl">Know Your Treatment</h2>
        </div>
        <p className="max-w-sm text-sm font-normal leading-6 text-mist">
          Every starting fee is written in INR before you sit down, so you and your family can decide calmly. A crown, a scan, or a second jaw is quoted before it is booked.
        </p>
      </div>
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[188px_minmax(0,1fr)] lg:items-start">
        <div role="tablist" aria-label="Specialties" className="flex w-full min-w-0 gap-3 overflow-x-auto pb-1 lg:sticky lg:top-32 lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0">
          {treatmentCategories.map((item) => {
            const selected = item === category;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={selected}
                data-testid={`tab-${item}`}
                onClick={() => choose(item)}
                className={`min-h-11 shrink-0 border-b-[3px] px-1 text-left text-sm lg:border-b-0 lg:border-l-[3px] lg:px-3 ${
                  selected ? "border-gold font-semibold text-obsidian" : "border-transparent font-medium text-mist hover:text-obsidian"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
        <div className="min-w-0">
          <div className="border-t border-line">
          <div className="num hidden grid-cols-[5rem_minmax(0,1fr)_auto_auto_auto_3.25rem] gap-x-4 border-b border-line py-2 text-[10px] font-medium tracking-[0.16em] text-mist uppercase md:grid">
            <span className="sr-only">Image</span>
            <span>Procedure</span>
            <span>Time</span>
            <span>From</span>
            <span className="sr-only">Book</span>
            <span className="sr-only">Margin</span>
          </div>
          {visible.map((treatment) => {
            const open = openId === treatment.id;
            const price = treatment.price === 0 ? "Complimentary" : formatINR(treatment.price);
            return (
              <article key={treatment.id} className="border-b border-line">
                <div className="grid min-w-0 grid-cols-1 gap-3 py-3 md:grid-cols-[5rem_minmax(0,1fr)_auto_auto_auto_3.25rem] md:items-center md:gap-x-4">
                  <div className="flex min-w-0 items-center gap-3 md:contents">
                    <TreatmentThumb src={treatment.imageUrl} alt={treatment.imageAlt} />
                    <div className="min-w-0">
                      <h3 className="font-serif text-xl leading-[1.05]">{treatment.name}</h3>
                      <p className="mt-1 text-sm font-normal leading-5 text-mist">{scanLine[treatment.id] ?? treatment.summary}</p>
                    </div>
                  </div>
                  <p className="num text-sm font-semibold whitespace-nowrap">{treatment.time}</p>
                  <p className="num text-base font-semibold whitespace-nowrap">
                    {price}
                    {treatment.unit ? <span className="font-medium text-mist"> / {treatment.unit}</span> : null}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <button
                      type="button"
                      data-testid={`book-${treatment.id}`}
                      onClick={() => onBook(treatment.id)}
                      className="inline-flex min-h-11 w-full items-center justify-center bg-obsidian px-3 text-[13px] font-semibold text-white hover:bg-teal md:w-auto"
                    >
                      Book This Treatment
                    </button>
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setOpenId(open ? null : treatment.id)}
                      className="inline-flex min-h-11 items-center text-[12px] font-medium text-teal-deep underline decoration-gold underline-offset-4"
                    >
                      {open ? "Hide details" : "Details"}
                    </button>
                  </div>
                  <div className="hidden md:block" aria-hidden />
                </div>
                {open ? (
                  <div className="mb-4 max-w-2xl border border-line bg-white px-4 py-3">
                    <p className="text-sm font-normal leading-6">{treatment.summary}</p>
                    <p className="mt-2 text-sm font-medium">
                      Warranty. <span className="font-normal text-mist">{treatment.warranty}</span>
                    </p>
                    {treatment.price >= 10000 ? (
                      <button
                        type="button"
                        onClick={() => onEstimate(Math.min(treatment.price, 300000))}
                        className="mt-3 text-[12px] font-semibold text-teal-deep underline decoration-gold underline-offset-4"
                      >
                        Estimate 0% EMI
                      </button>
                    ) : null}
                  </div>
                ) : null}
              </article>
            );
          })}
          </div>
        </div>
      </div>
    </section>
  );
}
