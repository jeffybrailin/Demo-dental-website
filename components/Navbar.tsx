"use client";

import { CalendarCheck, Menu, Phone, X } from "lucide-react";
import { useRef, useState } from "react";
import { branches, clinic, navLinks } from "@/data/indianClinicData";

type NavbarProps = {
  branchId: string;
  onBranch: (branchId: string) => void;
  appointmentCount: number;
  onBook: () => void;
  onAppointments: () => void;
};

export function Navbar({ branchId, onBranch, appointmentCount, onBook, onAppointments }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const barRef = useRef<HTMLElement>(null);

  function book() {
    setOpen(false);
    onBook();
  }

  return (
    <>
    <header ref={barRef} className="sticky top-0 z-40 overflow-x-clip">
      <div className="bg-obsidian text-white">
        <div className="scroll-thin mx-auto w-full max-w-[1280px] overflow-x-auto">
        <div className="flex h-11 w-max min-w-full items-center gap-4 px-5 whitespace-nowrap sm:px-8">
          <p className="text-[11px] tracking-wide text-white/85">{clinic.accreditation}</p>
          <label className="ml-auto flex items-center gap-2 text-[11px]">
            <span className="sr-only">Branch</span>
            <select
              value={branchId}
              onChange={(event) => onBranch(event.target.value)}
              className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] text-white outline-none"
              aria-label="Choose a branch"
            >
              {branches.map((branch) => (
                <option key={branch.id} value={branch.id} className="text-obsidian">
                  {branch.name}
                </option>
              ))}
            </select>
          </label>
          <a href={`tel:${clinic.helplineTel}`} className="inline-flex items-center gap-1.5 text-[11px] font-medium">
            <Phone className="h-3.5 w-3.5 text-gold" aria-hidden />
            24/7 {clinic.helpline}
          </a>
        </div>
        </div>
      </div>
      <div className="border-b border-line bg-white/85 backdrop-blur-md">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-14 focus:left-3 focus:z-50 focus:rounded-full focus:bg-obsidian focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>
        <div className="mx-auto flex h-[72px] w-full max-w-[1280px] items-center gap-3 px-5 sm:px-8">
          <a href="#top" className="shrink-0 text-[13px] font-medium tracking-[0.16em]">
            {clinic.shortName}
          </a>
          <nav className="ml-3 hidden min-w-0 items-center gap-x-4 xl:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="shrink-0 text-[13px] whitespace-nowrap text-mist transition-colors hover:text-obsidian">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="ml-auto flex shrink-0 items-center gap-2">
            <button
              type="button"
              data-testid="appointment-count"
              onClick={onAppointments}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-2 text-xs font-medium whitespace-nowrap"
              aria-label={`${appointmentCount} appointments saved on this device`}
            >
              <CalendarCheck className="h-3.5 w-3.5 text-teal" aria-hidden />
              <span className="hidden min-[1360px]:inline">My Appointments</span>
              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-obsidian px-1.5 text-[11px] text-white">
                {appointmentCount}
              </span>
            </button>
            <button
              type="button"
              data-testid="book-scan"
              onClick={book}
              className="hidden rounded-full bg-obsidian px-3.5 py-2 text-[13px] font-medium whitespace-nowrap text-white transition-colors hover:bg-teal md:inline-flex"
            >
              Book Free 3D Scan & Consult
            </button>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line xl:hidden"
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>
    </header>
    {open ? (
      <div className="fixed inset-x-0 z-40 border-b border-line bg-white px-5 py-4 shadow-lg xl:hidden" style={{ top: barRef.current?.offsetHeight ?? 117 }}>
        <nav className="flex flex-col" aria-label="Mobile">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="rounded-xl px-3 py-3 text-sm" onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
        <button type="button" onClick={book} className="mt-3 w-full rounded-full bg-obsidian px-4 py-3 text-sm font-medium text-white">
          Book Free 3D Scan & Consult
        </button>
      </div>
    ) : null}
    </>
  );
}
