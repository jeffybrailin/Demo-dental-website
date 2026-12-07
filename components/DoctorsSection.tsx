"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { branches, doctors, getBranch } from "@/data/indianClinicData";

type DoctorsSectionProps = {
  branchId: string;
  onBook: (doctorId: string) => void;
};

export function DoctorsSection({ branchId, onBook }: DoctorsSectionProps) {
  const [filter, setFilter] = useState(branchId);
  const [failed, setFailed] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setFilter(branchId);
  }, [branchId]);

  const visible = filter === "all" ? doctors : doctors.filter((doctor) => doctor.branchId === filter);

  return (
    <section id="specialists" className="scroll-mt-48">
      <div className="flex flex-col gap-4 border-b border-line pb-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <p className="num text-[11px] tracking-[0.18em] text-gold uppercase">MDS Specialists</p>
          <h2 className="mt-2 font-serif text-3xl leading-[0.98] sm:text-4xl lg:text-5xl">Named, with a DCI number.</h2>
        </div>
        <div className="flex min-w-0 gap-3 overflow-x-auto pb-1 lg:max-w-[58%]">
          <button
            type="button"
            aria-pressed={filter === "all"}
            onClick={() => setFilter("all")}
            className={`inline-flex min-h-11 shrink-0 items-center border-b text-sm whitespace-nowrap ${filter === "all" ? "border-obsidian font-semibold text-obsidian" : "border-transparent font-medium text-mist"}`}
          >
            All institutes
          </button>
          {branches.map((branch) => {
            const selected = filter === branch.id;
            return (
              <button
                key={branch.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setFilter(branch.id)}
                className={`inline-flex min-h-11 shrink-0 items-center border-b text-sm whitespace-nowrap ${selected ? "border-obsidian font-semibold text-obsidian" : "border-transparent font-medium text-mist"}`}
              >
                {branch.name}
              </button>
            );
          })}
        </div>
      </div>
      <div className="border-b border-line">
        {visible.map((doctor) => {
          const branch = getBranch(doctor.branchId);
          return (
            <article key={doctor.id} className="grid grid-cols-1 gap-5 border-t border-line py-6 md:grid-cols-[132px_minmax(0,1fr)] lg:grid-cols-[132px_minmax(0,1fr)_auto] lg:items-start">
              <div className="relative aspect-square w-full max-w-[132px] bg-white">
                {failed[doctor.id] ? (
                  <div className="absolute inset-0 grid place-items-center border border-line font-serif text-xl">{doctor.shortName}</div>
                ) : (
                  <Image
                    src={doctor.portrait}
                    alt={`Portrait of Dr. ${doctor.name}`}
                    fill
                    sizes="132px"
                    className="object-cover"
                    onError={() => setFailed((current) => ({ ...current, [doctor.id]: true }))}
                  />
                )}
              </div>
              <div className="min-w-0">
                <p className="num text-[11px] tracking-[0.16em] text-gold uppercase">{doctor.role}</p>
                <h3 className="mt-1 font-serif text-2xl leading-[0.98] sm:text-3xl">Dr. {doctor.name}</h3>
                <p className="mt-2 text-sm text-mist">{doctor.qualifications}</p>
                <p className="num mt-1 text-sm">DCI {doctor.dci}</p>
                <p className="num mt-1 text-sm text-mist">
                  {doctor.years} years · {branch?.name}
                </p>
                <p className="mt-3 max-w-xl text-sm leading-6">{doctor.bio}</p>
                <p className="mt-3 text-sm leading-6 break-words text-mist">{doctor.specializations.join(" · ")}</p>
              </div>
              <button
                type="button"
                data-testid={`book-doctor-${doctor.id}`}
                onClick={() => onBook(doctor.id)}
                className="inline-flex min-h-11 items-center self-start border border-obsidian px-4 text-sm font-semibold hover:bg-obsidian hover:text-white md:col-span-2 lg:col-span-1"
              >
                Book with Dr. {doctor.name}
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
