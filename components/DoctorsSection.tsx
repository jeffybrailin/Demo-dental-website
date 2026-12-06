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
    <section id="specialists" className="scroll-mt-32">
      <div className="max-w-2xl">
        <p className="text-[11px] font-medium tracking-[0.2em] text-gold-deep uppercase">MDS Specialists</p>
        <h2 className="mt-3 text-4xl font-medium tracking-tight sm:text-5xl">BDS, MDS, and a DCI number on the card.</h2>
      </div>
      <div className="mt-6 flex gap-2 overflow-x-auto pb-1">
        <button
          type="button"
          aria-pressed={filter === "all"}
          onClick={() => setFilter("all")}
          className={`shrink-0 rounded-full border px-4 py-2 text-sm ${filter === "all" ? "border-obsidian bg-obsidian text-white" : "border-line bg-white"}`}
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
              className={`shrink-0 rounded-full border px-4 py-2 text-sm ${selected ? "border-obsidian bg-obsidian text-white" : "border-line bg-white"}`}
            >
              {branch.name}
            </button>
          );
        })}
      </div>
      <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((doctor) => {
          const branch = getBranch(doctor.branchId);
          return (
            <article key={doctor.id} className="overflow-hidden rounded-[1.75rem] border border-line bg-white">
              <div className="relative aspect-[5/4] bg-alabaster">
                {failed[doctor.id] ? (
                  <div className="absolute inset-0 grid place-items-center text-lg tracking-tight">{doctor.shortName}</div>
                ) : (
                  <Image
                    src={doctor.portrait}
                    alt={`Portrait of Dr. ${doctor.name}`}
                    fill
                    sizes="(min-width: 1024px) 360px, 100vw"
                    className="object-cover"
                    onError={() => setFailed((current) => ({ ...current, [doctor.id]: true }))}
                  />
                )}
              </div>
              <div className="p-6">
                <p className="text-[11px] tracking-[0.16em] text-gold-deep uppercase">{doctor.role}</p>
                <h3 className="mt-2 text-2xl font-medium tracking-tight">Dr. {doctor.name}</h3>
                <p className="mt-1 text-sm text-mist">{doctor.qualifications}</p>
                <p className="mt-1 text-sm text-obsidian">DCI {doctor.dci}</p>
                <p className="mt-1 text-sm text-mist">
                  {doctor.years} years · {branch?.name}
                </p>
                <p className="mt-4 text-sm leading-6">{doctor.bio}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {doctor.specializations.map((item) => (
                    <li key={item} className="rounded-full border border-line px-3 py-1 text-xs">
                      {item}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  data-testid={`book-doctor-${doctor.id}`}
                  onClick={() => onBook(doctor.id)}
                  className="mt-5 rounded-full bg-obsidian px-4 py-2.5 text-sm font-medium text-white hover:bg-teal"
                >
                  Book with Dr. {doctor.name}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
