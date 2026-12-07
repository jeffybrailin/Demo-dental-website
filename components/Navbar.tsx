"use client";

import { Menu, X } from "lucide-react";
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
      <header ref={barRef} className="sticky top-0 z-40 overflow-x-clip border-b border-line bg-alabaster/95 backdrop-blur-md">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-3 focus:z-50 focus:bg-obsidian focus:px-3 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-1 px-4 py-2 text-[12px] min-[480px]:h-12 min-[480px]:flex-row min-[480px]:items-center min-[480px]:justify-end min-[480px]:gap-4 min-[480px]:py-0 sm:px-6 lg:px-10">
          <label className="min-w-0">
            <span className="sr-only">Branch</span>
            <select
              value={branchId}
              onChange={(event) => onBranch(event.target.value)}
              className="min-h-11 w-full max-w-full bg-transparent text-[12px] text-obsidian outline-none min-[480px]:w-auto min-[480px]:max-w-[11rem] sm:max-w-none"
              aria-label="Choose a branch"
            >
              {branches.map((branch) => (
                <option key={branch.id} value={branch.id}>
                  {branch.name}
                </option>
              ))}
            </select>
          </label>
          <a href={`tel:${clinic.helplineTel}`} className="num inline-flex min-h-11 shrink-0 items-center text-base font-semibold whitespace-nowrap text-obsidian sm:text-lg">
            24/7 {clinic.helpline}
          </a>
        </div>
        <div className="mx-auto flex h-[4.25rem] w-full max-w-[1280px] items-center gap-3 border-t border-line px-4 sm:gap-5 sm:px-6 lg:px-10">
          <a href="#top" className="shrink-0 font-serif text-[2rem] leading-none tracking-tight sm:text-[2.15rem]">
            Aurelia
          </a>
          <nav className="hidden min-w-0 items-center gap-x-4 xl:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="shrink-0 text-[12px] font-medium whitespace-nowrap text-mist hover:text-obsidian">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="ml-auto flex shrink-0 items-center gap-2">
            <button
              type="button"
              data-testid="appointment-count"
              onClick={onAppointments}
              className="inline-flex min-h-11 items-center gap-2 border border-line px-3 text-[12px] font-medium whitespace-nowrap hover:border-obsidian"
              aria-label={`${appointmentCount} appointments saved on this device`}
            >
              <span className="hidden sm:inline">Appointments</span>
              <span className="num min-w-4 text-center">{appointmentCount}</span>
            </button>
            <button
              type="button"
              data-testid="book-scan"
              onClick={book}
              className="hidden min-h-11 items-center bg-obsidian px-3.5 text-sm whitespace-nowrap text-white hover:bg-teal md:inline-flex"
            >
              Book an appointment
            </button>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center border border-line xl:hidden"
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>
      {open ? (
        <div
          className="fixed inset-x-0 z-40 max-h-[calc(100dvh-8rem)] overflow-y-auto border-b border-line bg-alabaster px-4 py-3 sm:px-6 lg:px-10 xl:hidden"
          style={{ top: barRef.current?.offsetHeight ?? 200 }}
        >
          <nav className="flex flex-col" aria-label="Mobile">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="flex min-h-11 items-center border-b border-line text-sm font-medium" onClick={() => setOpen(false)}>
                {link.label}
              </a>
            ))}
          </nav>
          <button type="button" onClick={book} className="mt-3 min-h-11 w-full bg-obsidian px-4 text-sm text-white">
            Book an appointment
          </button>
        </div>
      ) : null}
    </>
  );
}
