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
        className="flex max-h-[min(720px,100dvh)] w-full max-w-lg flex-col overflow-hidden rounded-t-[1.75rem] border border-line bg-white sm:rounded-[1.75rem]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
          <div>
            <p className="text-[11px] tracking-[0.18em] text-gold-deep uppercase">Saved on this device</p>
            <h2 id="appointments-title" className="mt-1 text-xl font-medium tracking-tight">
              My Appointments
            </h2>
          </div>
          <button type="button" onClick={onClose} className="grid h-10 w-10 place-items-center rounded-full border border-line" aria-label="Close appointments">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="flex-1 space-y-3 overflow-y-auto px-5 py-5">
          {ordered.length === 0 ? (
            <p className="text-sm leading-6 text-mist">No visits yet. A confirmed booking appears here with its AUR-IND reference, and you can cancel or move it.</p>
          ) : (
            ordered.map((appointment) => (
              <article key={appointment.id} className="rounded-2xl border border-line p-4">
                <p className="text-sm font-medium tracking-tight">{appointment.id}</p>
                <p className="mt-1 text-sm">{appointment.treatmentName}</p>
                <p className="mt-1 text-sm text-mist">
                  {appointment.doctorName} · {appointment.branchName}
                </p>
                <p className="mt-1 text-sm text-mist">
                  {formatLongDate(appointment.date)} · {appointment.time}
                </p>
                <p className="mt-1 text-sm text-mist">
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
                      className="rounded-full bg-rose-700 px-4 py-2 text-sm font-medium text-white"
                    >
                      Confirm cancel
                    </button>
                    <button type="button" onClick={() => setPendingCancel(null)} className="rounded-full border border-line px-4 py-2 text-sm">
                      Keep visit
                    </button>
                  </div>
                ) : (
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => onReschedule(appointment)}
                      className="rounded-full bg-obsidian px-4 py-2 text-sm font-medium text-white hover:bg-teal"
                    >
                      Reschedule
                    </button>
                    <button type="button" onClick={() => setPendingCancel(appointment.id)} className="rounded-full border border-line px-4 py-2 text-sm">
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
