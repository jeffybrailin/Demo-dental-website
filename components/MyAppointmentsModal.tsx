"use client";

import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { formatLongDate, formatMobile, type Appointment } from "@/data/indianClinicData";

type MyAppointmentsModalProps = {
  open: boolean;
  appointments: Appointment[];
  onClose: () => void;
  onCancel: (id: string) => void;
  onReschedule: (appointment: Appointment) => void;
};

export function MyAppointmentsModal({ open, appointments, onClose, onCancel, onReschedule }: MyAppointmentsModalProps) {
  const [pendingCancel, setPendingCancel] = useState<string | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    const prior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") onCloseRef.current();
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prior;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!open) return null;

  const ordered = [...appointments].sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-obsidian/45 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="appointments-title"
        data-testid="appointments-modal"
        className="flex max-h-[min(720px,100dvh)] w-full max-w-lg flex-col overflow-hidden rounded-t-[2px] border border-line bg-white sm:rounded-[2px]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-line px-4 py-4 sm:px-6">
          <div>
            <p className="num text-[11px] tracking-[0.18em] text-gold uppercase">Saved on this device</p>
            <h2 id="appointments-title" className="mt-1 font-serif text-2xl leading-[0.98] sm:text-3xl">
              My Appointments
            </h2>
          </div>
          <button type="button" onClick={onClose} className="grid h-11 w-11 shrink-0 place-items-center border border-line" aria-label="Close appointments">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-4 sm:px-6">
          {ordered.length === 0 ? (
            <p className="py-6 text-sm leading-6 text-mist">No visits yet. A confirmed booking appears here with its AUR-IND reference, and you can cancel or move it.</p>
          ) : (
            ordered.map((appointment) => (
              <article key={appointment.id} className="border-b border-line py-4">
                <p className="num text-sm">{appointment.id}</p>
                <p className="mt-1 font-serif text-xl leading-[0.98]">{appointment.treatmentName}</p>
                <p className="mt-1 text-sm text-mist">
                  {appointment.doctorName} · {appointment.branchName}
                </p>
                <p className="num mt-1 text-sm text-mist">
                  {formatLongDate(appointment.date)} · {appointment.time}
                </p>
                <p className="num mt-1 text-sm text-mist">
                  {appointment.name} · {formatMobile(appointment.phone)}
                </p>
                {pendingCancel === appointment.id ? (
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onCancel(appointment.id);
                        setPendingCancel(null);
                      }}
                      className="inline-flex min-h-11 items-center bg-rose-800 px-4 text-sm text-white"
                    >
                      Confirm cancel
                    </button>
                    <button type="button" onClick={() => setPendingCancel(null)} className="inline-flex min-h-11 items-center border border-line px-4 text-sm">
                      Keep visit
                    </button>
                  </div>
                ) : (
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => onReschedule(appointment)}
                      className="inline-flex min-h-11 items-center bg-obsidian px-4 text-sm text-white hover:bg-teal"
                    >
                      Reschedule
                    </button>
                    <button type="button" onClick={() => setPendingCancel(appointment.id)} className="inline-flex min-h-11 items-center border border-line px-4 text-sm">
                      Cancel
                    </button>
                  </div>
                )}
              </article>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
