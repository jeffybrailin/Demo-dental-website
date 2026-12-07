"use client";

import { Check, ChevronLeft, MessageCircle, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  branches,
  doctorsFor,
  formatLongDate,
  formatMobile,
  getBranch,
  getDoctor,
  getTreatment,
  nextSevenDays,
  priceLabel,
  receiptWhatsapp,
  slotsForDate,
  treatments,
  validateAppointment,
  type Appointment,
  type AppointmentDraft,
} from "@/data/indianClinicData";

export type BookingPrefill = {
  branchId?: string;
  treatmentId?: string;
  doctorId?: string;
  date?: string;
  time?: string;
  name?: string;
  phone?: string;
  age?: string;
  notes?: string;
};

export type BookingRequest = {
  nonce: number;
  prefill?: BookingPrefill;
  editingId?: string;
};

type BookingModalProps = {
  request: BookingRequest | null;
  existing: Appointment[];
  onClose: () => void;
  onSave: (appointment: Appointment) => void;
};

const stepNames = ["Branch & treatment", "Specialist & time", "Patient details", "Receipt"] as const;

function makeBookingId(taken: string[]) {
  for (let attempt = 0; attempt < 12; attempt += 1) {
    const value = crypto.getRandomValues(new Uint32Array(1))[0] % 9000 + 1000;
    const id = `AUR-IND-${value}`;
    if (!taken.includes(id)) return id;
  }
  return `AUR-IND-${(Date.now() % 9000) + 1000}`;
}

export function BookingModal({ request, existing, onClose, onSave }: BookingModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const requestRef = useRef(request);
  requestRef.current = request;

  const [step, setStep] = useState(1);
  const [branchId, setBranchId] = useState(branches[0]?.id ?? "");
  const [treatmentId, setTreatmentId] = useState("");
  const [doctorId, setDoctorId] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [age, setAge] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState<Appointment | null>(null);

  useEffect(() => {
    const current = requestRef.current;
    if (!current) return;
    const prefill = current.prefill;
    const nextBranch = prefill?.branchId || branches[0]?.id || "";
    const nextTreatment = prefill?.treatmentId || "";
    setBranchId(nextBranch);
    setTreatmentId(nextTreatment);
    setDoctorId(prefill?.doctorId || "");
    setDate(prefill?.date || "");
    setTime(prefill?.time || "");
    setName(prefill?.name || "");
    setPhone(prefill?.phone || "");
    setAge(prefill?.age || "");
    setNotes(prefill?.notes || "");
    setError("");
    setReceipt(null);
    setStep(nextTreatment && nextBranch ? 2 : 1);
  }, [request?.nonce]);

  useEffect(() => {
    if (!request) return;
    const node = dialogRef.current;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const prior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => {
      node?.querySelector<HTMLElement>("button, input, select, textarea")?.focus();
    }, 0);
    function onKey(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") onCloseRef.current();
    }
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prior;
      previous?.focus();
    };
  }, [request, step]);

  if (!request) return null;
  const editingId = request.editingId;

  const treatment = getTreatment(treatmentId);
  const branch = getBranch(branchId);
  const clinicians = treatment ? doctorsFor(treatment.id, branchId) : [];
  const days = nextSevenDays();
  const slots = date ? slotsForDate(date) : [];
  const morning = slots.filter((slot) => slot.period === "Morning");
  const evening = slots.filter((slot) => slot.period === "Evening");

  function chooseTreatment(id: string) {
    setTreatmentId(id);
    const next = getTreatment(id);
    const doctor = getDoctor(doctorId);
    if (!next || !doctor || !doctor.treatmentIds.includes(next.id)) setDoctorId("");
    setError("");
  }

  function chooseDoctor(id: string) {
    const doctor = getDoctor(id);
    setDoctorId(id);
    if (doctor) setBranchId(doctor.branchId);
    setError("");
  }

  function continueBranch() {
    if (!branchId || !treatmentId) {
      setError("Choose a branch and a treatment.");
      return;
    }
    setError("");
    setStep(2);
  }

  function continueSchedule() {
    if (!getDoctor(doctorId) || !date || !time) {
      setError("Choose a specialist, a day, and a time.");
      return;
    }
    if (!slotsForDate(date).some((slot) => slot.label === time)) {
      setError("That slot has passed. Choose another opening.");
      return;
    }
    setError("");
    setStep(3);
  }

  function submit() {
    const checked = validateAppointment({ branchId, treatmentId, doctorId, date, time, name, phone, age, notes });
    if (!checked.ok) {
      setError(checked.error);
      return;
    }
    const draft: AppointmentDraft = checked.data;
    const chosenBranch = getBranch(draft.branchId);
    const chosenTreatment = getTreatment(draft.treatmentId);
    const chosenDoctor = getDoctor(draft.doctorId);
    if (!chosenBranch || !chosenTreatment || !chosenDoctor) {
      setError("Choose a branch, treatment, and specialist.");
      return;
    }
    const previous = editingId ? existing.find((item) => item.id === editingId) : undefined;
    const appointment: Appointment = {
      ...draft,
      id: previous?.id ?? makeBookingId(existing.map((item) => item.id)),
      branchName: chosenBranch.name,
      treatmentName: chosenTreatment.name,
      doctorName: `Dr. ${chosenDoctor.name}`,
      createdAt: previous?.createdAt ?? new Date().toISOString(),
    };
    onSave(appointment);
    setReceipt(appointment);
    setStep(4);
    setError("");
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-obsidian/45 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
        data-testid="booking-modal"
        className="flex max-h-[min(780px,100dvh)] w-full max-w-xl flex-col overflow-hidden rounded-t-[2px] border border-line bg-white sm:max-h-[min(780px,calc(100dvh-3rem))] sm:rounded-[2px]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-line px-4 py-4 sm:px-6">
          <div>
            <p className="num text-[11px] tracking-[0.18em] text-gold uppercase">
              Step {step} of 4 · {stepNames[step - 1]}
            </p>
            <h2 id="booking-title" className="mt-1 font-serif text-2xl leading-[0.98] sm:text-3xl">
              {step === 4 ? "You are on the book" : editingId ? "Reschedule this visit" : "Book an appointment"}
            </h2>
          </div>
          <button type="button" onClick={onClose} className="grid h-11 w-11 shrink-0 place-items-center border border-line" aria-label="Close booking">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6">
          {step === 1 ? (
            <div className="space-y-6">
              <fieldset>
                <legend className="text-[11px] tracking-[0.18em] text-gold-deep uppercase">Branch</legend>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {branches.map((item) => {
                    const selected = item.id === branchId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => {
                          setBranchId(item.id);
                          setDoctorId("");
                          setError("");
                        }}
                        className={`border px-4 py-3 text-left text-sm ${selected ? "border-obsidian bg-white" : "border-line"}`}
                      >
                        {item.name}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
              <fieldset>
                <legend className="text-[11px] tracking-[0.18em] text-gold-deep uppercase">Treatment</legend>
                <div className="mt-3 grid max-h-72 gap-2 overflow-y-auto pr-1">
                  {treatments.map((item) => {
                    const selected = item.id === treatmentId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => chooseTreatment(item.id)}
                        className={`flex items-center justify-between gap-3 border px-4 py-3 text-left ${selected ? "border-obsidian bg-white" : "border-line"}`}
                      >
                        <span>
                          <span className="block font-serif text-lg leading-[0.98]">{item.name}</span>
                          <span className="block text-xs text-mist">{item.category}</span>
                        </span>
                        <span className="num shrink-0 text-sm font-semibold">{priceLabel(item)}</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            </div>
          ) : null}

          {step === 2 && treatment ? (
            <div className="space-y-6">
              <p className="text-sm text-mist">
                <span className="num">{branch?.name} · {treatment.name} · {priceLabel(treatment)}</span>
              </p>
              <fieldset>
                <legend className="text-[11px] tracking-[0.18em] text-gold-deep uppercase">MDS specialist</legend>
                <div className="mt-3 grid gap-2">
                  {clinicians.map((doctor) => {
                    const selected = doctor.id === doctorId;
                    const home = getBranch(doctor.branchId);
                    return (
                      <button
                        key={doctor.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => chooseDoctor(doctor.id)}
                        className={`border px-4 py-3 text-left ${selected ? "border-obsidian bg-white" : "border-line"}`}
                      >
                        <span className="block font-serif text-lg leading-[0.98]">Dr. {doctor.name}</span>
                        <span className="num mt-0.5 block text-xs text-mist">
                          {doctor.qualifications} · DCI {doctor.dci}
                        </span>
                        <span className="mt-0.5 block text-xs text-mist">{home?.name}</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
              <fieldset>
                <legend className="text-[11px] tracking-[0.18em] text-gold-deep uppercase">Date</legend>
                <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                  {days.map((day) => {
                    const selected = day.iso === date;
                    return (
                      <button
                        key={day.iso}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => {
                          setDate(day.iso);
                          setTime("");
                          setError("");
                        }}
                        className={`num min-w-[4.5rem] border px-3 py-2 text-center ${selected ? "border-obsidian bg-obsidian text-white" : "border-line"}`}
                      >
                        <span className="block text-[11px] uppercase">{day.weekday}</span>
                        <span className="mt-1 block text-lg">{day.date}</span>
                        <span className="block text-[11px]">{day.month}</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
              {date ? (
                <div className="space-y-4">
                  <SlotGroup label="Morning" slots={morning} time={time} onPick={setTime} />
                  <SlotGroup label="Evening" slots={evening} time={time} onPick={setTime} />
                </div>
              ) : null}
            </div>
          ) : null}

          {step === 3 && treatment ? (
            <div className="space-y-4">
              <p className="text-sm leading-6 text-mist">
                <span className="num">{treatment.name} with {getDoctor(doctorId)?.shortName} · {branch?.name} · {date ? formatLongDate(date) : ""} at {time}</span>
              </p>
              <label className="block text-sm">
                <span className="text-mist">Patient name</span>
                <input value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" className="mt-1.5 w-full rounded-[2px] border border-line bg-alabaster px-4 py-3 outline-none" placeholder="Kavitha Raman" />
              </label>
              <label className="block text-sm">
                <span className="text-mist">Mobile</span>
                <span className="mt-1.5 flex overflow-hidden rounded-[2px] border border-line bg-alabaster">
                  <span className="num grid place-items-center border-r border-line px-3 text-sm text-mist">+91</span>
                  <input
                    value={phone}
                    onChange={(event) => setPhone(event.target.value.replace(/\D/g, "").slice(0, 10))}
                    inputMode="numeric"
                    autoComplete="tel"
                    className="num w-full bg-transparent px-3 py-3 outline-none"
                    placeholder="9840012345"
                    aria-label="10-digit Indian mobile number"
                  />
                </span>
              </label>
              <label className="block text-sm">
                <span className="text-mist">Age</span>
                <input value={age} onChange={(event) => setAge(event.target.value.replace(/\D/g, "").slice(0, 3))} inputMode="numeric" className="num mt-1.5 w-full rounded-[2px] border border-line bg-alabaster px-4 py-3 outline-none" placeholder="34" />
              </label>
              <label className="block text-sm">
                <span className="text-mist">Notes</span>
                <textarea value={notes} onChange={(event) => setNotes(event.target.value)} rows={3} maxLength={400} className="mt-1.5 w-full resize-none rounded-[2px] border border-line bg-alabaster px-4 py-3 outline-none" placeholder="A date you are travelling, or a tooth that has been hurting." />
              </label>
            </div>
          ) : null}

          {step === 4 && receipt ? (
            <div className="space-y-5">
              <div className="border border-line bg-alabaster px-5 py-6">
                <p className="num text-[11px] tracking-[0.18em] text-gold uppercase">Booking ID</p>
                <p data-testid="booking-receipt" className="num mt-2 text-4xl leading-none">
                  {receipt.id}
                </p>
                <dl className="mt-5 text-sm">
                  <Row label="Treatment" value={receipt.treatmentName} />
                  <Row label="Specialist" value={receipt.doctorName} />
                  <Row label="Branch" value={receipt.branchName} />
                  <Row label="When" value={`${formatLongDate(receipt.date)} · ${receipt.time}`} mono />
                  <Row label="Patient" value={`${receipt.name} · ${formatMobile(receipt.phone)} · ${receipt.age} yrs`} mono />
                </dl>
              </div>
              <p className="flex items-start gap-2 text-sm leading-6 text-mist">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden />
                Saved on this device. Open My Appointments any time to cancel or reschedule.
              </p>
              <a
                data-testid="whatsapp-receipt"
                href={receiptWhatsapp(receipt)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 bg-obsidian px-4 py-3 text-sm text-white hover:bg-teal"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                Send Receipt to WhatsApp
              </a>
            </div>
          ) : null}
          {error ? (
            <p role="alert" className="mt-4 text-sm text-rose-700">
              {error}
            </p>
          ) : null}
        </div>
        {step < 4 ? (
          <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-4 sm:px-6">
            {step > 1 ? (
              <button type="button" onClick={() => { setError(""); setStep((value) => value - 1); }} className="inline-flex min-h-11 items-center gap-1 text-sm text-mist">
                <ChevronLeft className="h-4 w-4" aria-hidden />
                Back
              </button>
            ) : (
              <span />
            )}
            {step === 1 ? (
              <button type="button" data-testid="booking-next" onClick={continueBranch} className="inline-flex min-h-11 items-center bg-obsidian px-5 text-sm text-white hover:bg-teal">
                Continue
              </button>
            ) : null}
            {step === 2 ? (
              <button type="button" data-testid="booking-next" onClick={continueSchedule} className="inline-flex min-h-11 items-center bg-obsidian px-5 text-sm text-white hover:bg-teal">
                Continue
              </button>
            ) : null}
            {step === 3 ? (
              <button type="button" data-testid="booking-next" onClick={submit} className="inline-flex min-h-11 items-center bg-obsidian px-5 text-sm text-white hover:bg-teal">
                Confirm visit
              </button>
            ) : null}
          </div>
        ) : (
          <div className="border-t border-line px-4 py-4 sm:px-6">
            <button type="button" onClick={onClose} className="min-h-11 w-full border border-line px-4 text-sm">
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function SlotGroup({
  label,
  slots,
  time,
  onPick,
}: {
  label: string;
  slots: { label: string }[];
  time: string;
  onPick: (value: string) => void;
}) {
  if (slots.length === 0) return null;
  return (
    <fieldset>
      <legend className="text-[11px] tracking-[0.18em] text-gold-deep uppercase">{label}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {slots.map((slot) => {
          const selected = slot.label === time;
          return (
            <button
              key={slot.label}
              type="button"
              aria-pressed={selected}
              onClick={() => onPick(slot.label)}
              className={`num border px-3 py-2 text-sm ${selected ? "border-obsidian bg-obsidian text-white" : "border-line"}`}
            >
              {slot.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

function Row({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex justify-between gap-4 border-b border-line py-2 last:border-b-0">
      <dt className="text-mist">{label}</dt>
      <dd className={mono ? "num text-right" : "text-right"}>{value}</dd>
    </div>
  );
}
