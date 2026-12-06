"use client";

import {
  ArrowRight,
  BadgeCheck,
  ChevronDown,
  MessageCircle,
  Phone,
  Plane,
  ShieldCheck,
} from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { BookingModal, type BookingPrefill, type BookingRequest } from "@/components/BookingModal";
import { DoctorsSection } from "@/components/DoctorsSection";
import { EMICalculator } from "@/components/EMICalculator";
import { MyAppointmentsModal } from "@/components/MyAppointmentsModal";
import { Navbar } from "@/components/Navbar";
import { SmileSlider } from "@/components/SmileSlider";
import { TreatmentSection } from "@/components/TreatmentSection";
import {
  branches,
  clinic,
  faqs,
  getBranch,
  getDoctor,
  getNextSlotLabel,
  insurers,
  liveSlots,
  readAppointments,
  reviews,
  smileCases,
  sterilizationSteps,
  techTiles,
  treatmentCategories,
  unsplash,
  whatsappHref,
  writeAppointments,
  type Appointment,
  type TreatmentCategory,
} from "@/data/indianClinicData";

const shell = "mx-auto w-full max-w-[1280px] px-5 sm:px-8";
const inkButton = "inline-flex items-center justify-center gap-2 bg-obsidian px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal";
const lineButton = "inline-flex items-center justify-center gap-2 border border-line bg-transparent px-4 py-2.5 text-sm font-medium hover:border-obsidian";

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="num text-[11px] tracking-[0.18em] text-gold uppercase">{children}</p>;
}

export default function HomePage() {
  const nonceRef = useRef(0);
  const [branchId, setBranchId] = useState(branches[0]?.id ?? "anna-nagar");
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [request, setRequest] = useState<BookingRequest | null>(null);
  const [appointmentsOpen, setAppointmentsOpen] = useState(false);
  const [emiAmount, setEmiAmount] = useState(95000);
  const [slotLabel, setSlotLabel] = useState<string | null>(null);
  const [slots, setSlots] = useState<{ iso: string; label: string }[]>([]);
  const [reviewFilter, setReviewFilter] = useState<TreatmentCategory | "All">("All");
  const [faqId, setFaqId] = useState(faqs[0]?.id ?? "");
  const [sterileId, setSterileId] = useState(sterilizationSteps[0]?.id ?? "");
  const [heroFailed, setHeroFailed] = useState(false);
  const branch = getBranch(branchId) ?? branches[0];

  useEffect(() => {
    setAppointments(readAppointments());
    setSlotLabel(getNextSlotLabel());
    setSlots(liveSlots());
  }, []);

  const openBooking = useCallback((prefill?: BookingPrefill, editingId?: string) => {
    nonceRef.current += 1;
    setAppointmentsOpen(false);
    setRequest({ nonce: nonceRef.current, prefill, editingId });
  }, []);

  function saveAppointment(appointment: Appointment) {
    setAppointments((current) => {
      const exists = current.some((item) => item.id === appointment.id);
      const next = exists ? current.map((item) => (item.id === appointment.id ? appointment : item)) : [appointment, ...current];
      writeAppointments(next);
      return next;
    });
  }

  function cancelAppointment(id: string) {
    setAppointments((current) => {
      const next = current.filter((item) => item.id !== id);
      writeAppointments(next);
      return next;
    });
  }

  function bookDoctor(doctorId: string) {
    const doctor = getDoctor(doctorId);
    if (!doctor) return;
    const treatmentId = doctor.treatmentIds.find((id) => id !== "free-scan") ?? "free-scan";
    openBooking({ branchId: doctor.branchId, doctorId, treatmentId });
  }

  function estimate(amount: number) {
    setEmiAmount(amount);
    document.getElementById("emi")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const consultLink = whatsappHref("Hello Aurelia Dental, I would like to book a consultation.");
  const nriLink = whatsappHref("Hello Aurelia Dental, I am travelling to India and would like a treatment plan. I can share my X-rays on this chat.");
  const visibleReviews = reviewFilter === "All" ? reviews : reviews.filter((review) => review.category === reviewFilter);
  const activeStep = sterilizationSteps.find((step) => step.id === sterileId) ?? sterilizationSteps[0];

  return (
    <div id="top">
      <Navbar
        branchId={branchId}
        onBranch={setBranchId}
        appointmentCount={appointments.length}
        onBook={() => openBooking({ branchId, treatmentId: "free-scan" })}
        onAppointments={() => setAppointmentsOpen(true)}
      />
      <main id="main">
        <section className="border-b border-line">
          <div className={`${shell} grid lg:grid-cols-2 lg:items-stretch`}>
            <div className="flex flex-col justify-between py-10 lg:py-14 lg:pr-12">
              <div>
                <Eyebrow>{branch ? `${branch.city} · ${branch.name.replace(`${branch.city} - `, "")}` : "Four institutes"}</Eyebrow>
                <h1 className="mt-5 font-serif text-[clamp(3.1rem,5.4vw,4.75rem)] leading-[0.98] tracking-tight">
                  <span className="block">Precision dentistry.</span>
                  <span className="block italic">Painless care.</span>
                </h1>
                <p className="mt-6 max-w-md text-base leading-7 text-mist">
                  Implants, aligners, veneers, and single-sitting root canals in Chennai, Bengaluru, and Hyderabad. Fees in INR. The first 3D consult is complimentary.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <button type="button" data-testid="book-appointment" onClick={() => openBooking({ branchId })} className={inkButton}>
                    Book Appointment
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </button>
                  <a data-testid="whatsapp-hero" href={consultLink} target="_blank" rel="noreferrer" className={lineButton}>
                    <MessageCircle className="h-4 w-4 text-teal" aria-hidden />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
              <p data-testid="trust-metrics" className="num mt-10 max-w-lg border-t border-line pt-4 text-[11px] leading-5 tracking-wide text-mist">
                4.9★ Google Rating (4,200+ Reviews) · 50,000+ Surgeries & Implants · 0% No-Cost EMI · Lifetime Implant Warranty
              </p>
            </div>
            <div className="grid min-h-[460px] border-t border-line lg:border-t-0 lg:border-l">
              <div className="relative min-h-[240px]">
                {heroFailed ? (
                  <div className="absolute inset-0 bg-[#1c2422]" />
                ) : (
                  <Image
                    src={unsplash("photo-1606811841689-23dfddce3e95", 1600, 1100)}
                    alt="Aurelia treatment suite prepared for a 3D scan"
                    fill
                    priority
                    sizes="(min-width: 1024px) 640px, 100vw"
                    className="object-cover"
                    onError={() => setHeroFailed(true)}
                  />
                )}
              </div>
              <aside className="border-t border-line bg-alabaster">
                <div className="grid grid-cols-2 divide-x divide-line border-b border-line">
                  <div className="px-3 py-3">
                    <p className="num text-[10px] tracking-[0.16em] text-mist uppercase">Branch</p>
                    <p className="mt-1 text-sm">{branch?.name}</p>
                  </div>
                  <div className="px-3 py-3">
                    <p className="num text-[10px] tracking-[0.16em] text-mist uppercase">Wait</p>
                    <p className="num mt-1 text-sm text-teal-deep">&lt; 10 mins</p>
                    <p className="num text-[11px] text-mist">About {branch?.waitMinutes} min</p>
                  </div>
                </div>
                <p data-testid="next-slot" className="num border-b border-line px-3 py-2 text-sm">
                  {slotLabel ? `Next available: ${slotLabel}` : "Next available: —"}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4">
                  {slots.map((slot) => (
                    <button
                      key={`${slot.iso}-${slot.label}`}
                      type="button"
                      onClick={() => openBooking({ branchId, treatmentId: "free-scan", date: slot.iso, time: slot.label })}
                      className="num border-r border-b border-line px-2 py-3 text-sm last:border-r-0 hover:bg-white sm:border-b-0"
                    >
                      {slot.label}
                    </button>
                  ))}
                </div>
              </aside>
            </div>
          </div>
        </section>

        <div className={`${shell} space-y-16 pb-8`}>
          <TreatmentSection onBook={(treatmentId) => openBooking({ branchId, treatmentId })} onEstimate={estimate} />
          <EMICalculator amount={emiAmount} onAmount={setEmiAmount} />
        </div>

        <section id="smile-gallery" className="scroll-mt-32 py-16 lg:py-20">
          <div className={shell}>
            <div className="flex flex-col gap-4 border-b border-line pb-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <Eyebrow>Smile Gallery</Eyebrow>
                <h2 className="mt-2 max-w-xl font-serif text-4xl leading-[0.98] sm:text-5xl">Drag the line across a case.</h2>
              </div>
              <p className="max-w-sm text-sm leading-6 text-mist">
                The warm side is the recorded baseline. The clear side is the shade the specialist approved. Illustrative studies, city underneath.
              </p>
            </div>
            <div className="mt-8 grid items-start gap-8 sm:grid-cols-2 xl:grid-cols-3">
              {smileCases.map((item) => (
                <SmileSlider key={item.id} image={item.image} alt={item.alt} title={item.title} doctor={item.doctor} city={item.city} note={item.note} />
              ))}
            </div>
          </div>
        </section>

        <section id="sterilization" className={`${shell} scroll-mt-32 pb-8`}>
          <Eyebrow>Sterilization & Tech</Eyebrow>
          <h2 className="mt-2 max-w-xl font-serif text-4xl leading-[0.98] sm:text-5xl">The pouch opens in front of you.</h2>
          <div className="mt-8 grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <ol className="border-t border-line">
                {sterilizationSteps.map((step, index) => {
                  const selected = step.id === activeStep?.id;
                  return (
                    <li key={step.id} className="border-b border-line">
                      <button
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setSterileId(step.id)}
                        className="flex w-full items-baseline gap-4 py-3 text-left"
                      >
                        <span className="num w-6 text-sm text-gold">{String(index + 1).padStart(2, "0")}</span>
                        <span className={selected ? "text-obsidian" : "text-mist"}>{step.title}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>
              {activeStep ? <p className="mt-5 max-w-md text-sm leading-7 text-mist">{activeStep.body}</p> : null}
            </div>
            <div className="border-t border-line">
              {techTiles.map((tile) => (
                <TechCard key={tile.id} title={tile.title} body={tile.body} image={tile.image} alt={tile.alt} />
              ))}
            </div>
          </div>
        </section>

        <section id="nri" className={`${shell} scroll-mt-32 py-16`}>
          <div className="grid gap-10 border border-line lg:grid-cols-2">
            <div className="p-6 sm:p-10">
              <p className="num inline-flex items-center gap-2 text-[11px] tracking-[0.18em] text-gold uppercase">
                <Plane className="h-3.5 w-3.5" aria-hidden />
                NRI & international care
              </p>
              <h2 className="mt-3 max-w-md font-serif text-4xl leading-[0.98] sm:text-5xl">Five days, then the flight home.</h2>
              <p className="mt-4 max-w-md text-sm leading-7 text-mist">
                Immediate-load implants are usually 60–75% below typical US, UK, and UAE fees for the same systems. Share X-rays on WhatsApp before you fly. Surgery and a fixed provisional are planned across about five days, with airport pickup in Chennai, Bengaluru, and Hyderabad.
              </p>
              <a href={nriLink} target="_blank" rel="noreferrer" className={`${inkButton} mt-8`}>
                <MessageCircle className="h-4 w-4" aria-hidden />
                Send X-rays on WhatsApp
              </a>
            </div>
            <ol className="border-t border-line lg:border-t-0 lg:border-l">
              {["60–75% savings vs US / UK / UAE", "5-day express implant completion", "Complimentary airport pickup", "Treatment plan confirmed before you fly"].map((item, index) => (
                <li key={item} className="flex gap-4 border-b border-line px-6 py-5 last:border-b-0">
                  <span className="num text-sm text-gold">{String(index + 1).padStart(2, "0")}</span>
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <div className={`${shell} pb-8`}>
          <DoctorsSection branchId={branchId} onBook={bookDoctor} />
        </div>

        <section id="reviews" className="scroll-mt-32 border-y border-line bg-white py-16 lg:py-20">
          <div className={shell}>
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <Eyebrow>Reviews</Eyebrow>
                <h2 className="mt-2 max-w-xl font-serif text-4xl leading-[0.98] sm:text-5xl">From the chair, treatment named.</h2>
              </div>
              <div className="flex gap-4 overflow-x-auto">
                {(["All", ...treatmentCategories] as const).map((item) => {
                  const selected = reviewFilter === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setReviewFilter(item)}
                      className={`shrink-0 border-b pb-1 text-sm whitespace-nowrap ${selected ? "border-obsidian" : "border-transparent text-mist"}`}
                    >
                      {item === "All" ? "All treatments" : item}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="mt-6 border-t border-line">
              {visibleReviews.map((review) => (
                <figure key={review.id} className="grid gap-3 border-b border-line py-6 md:grid-cols-[180px_1fr]">
                  <figcaption>
                    <span className="num inline-flex items-center gap-1 text-[11px] tracking-[0.14em] text-teal-deep uppercase">
                      <BadgeCheck className="h-3.5 w-3.5" aria-hidden />
                      Verified
                    </span>
                    <p className="mt-2 text-sm">{review.name}</p>
                    <p className="text-sm text-mist">
                      {review.city} · {review.treatment}
                    </p>
                    <p className="num mt-2 text-[11px] text-gold" aria-label={`${review.rating} out of 5 stars`}>
                      {review.rating}.0 / 5
                    </p>
                  </figcaption>
                  <blockquote className="font-serif text-2xl leading-[1.15] italic">“{review.quote}”</blockquote>
                </figure>
              ))}
            </div>
            <div className="mt-10 grid gap-4 border-t border-line pt-6 md:grid-cols-[180px_1fr]">
              <p className="num flex items-center gap-2 text-[11px] tracking-[0.16em] text-gold uppercase">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
                Insurance
              </p>
              <div>
                <p className="text-sm">{insurers.join("  ·  ")}</p>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-mist">
                  Planned care is sent for pre-authorisation when the policy allows cashless treatment. Cover varies by plan. The approved amount and your portion are written down before a procedure is scheduled.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className={`${shell} scroll-mt-32 py-16 lg:py-24`}>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <Eyebrow>Questions</Eyebrow>
              <h2 className="mt-2 font-serif text-4xl leading-[0.98] sm:text-5xl">Before the family books.</h2>
            </div>
            <div className="border-t border-line">
              {faqs.map((item) => {
                const open = item.id === faqId;
                return (
                  <div key={item.id} className="border-b border-line">
                    <button type="button" aria-expanded={open} onClick={() => setFaqId(open ? "" : item.id)} className="flex w-full items-center justify-between gap-6 py-5 text-left">
                      <span className="font-serif text-xl leading-snug">{item.question}</span>
                      <ChevronDown className={`h-5 w-5 shrink-0 text-mist transition-transform ${open ? "rotate-180" : ""}`} />
                    </button>
                    <div className={`grid transition-[grid-template-rows] duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                      <div className="overflow-hidden">
                        <p className="max-w-2xl pb-5 text-sm leading-7 text-mist">{item.answer}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className={`${shell} pb-20`}>
          <div className="border-t border-line">
            {branches.map((item) => (
              <address key={item.id} className="grid gap-1 border-b border-line py-4 text-sm not-italic sm:grid-cols-[240px_1fr]">
                <p>{item.name}</p>
                <a href={item.mapHref} target="_blank" rel="noreferrer" className="text-mist hover:text-obsidian">
                  {item.address}
                </a>
              </address>
            ))}
          </div>
          <p className="num mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-mist">
            <a href={`tel:${clinic.helplineTel}`} className="inline-flex items-center gap-2 hover:text-obsidian">
              <Phone className="h-4 w-4" aria-hidden />
              {clinic.helpline}
            </a>
            <span>{clinic.hours}</span>
            <a href={`mailto:${clinic.email}`} className="hover:text-obsidian">
              {clinic.email}
            </a>
          </p>
        </section>
      </main>
      <footer className="border-t border-line">
        <div className={`${shell} flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between`}>
          <p className="font-serif text-2xl leading-none">{clinic.shortName}</p>
          <p className="max-w-xl text-xs leading-5 text-mist">
            {clinic.name}. Appointments on this page are saved in your browser. Swelling, bleeding, or trauma: call {clinic.helpline}. If breathing is difficult, call 112.
          </p>
        </div>
      </footer>
      <a
        href={consultLink}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed right-4 bottom-4 z-30 grid h-11 w-11 place-items-center bg-teal text-white hover:bg-obsidian"
      >
        <MessageCircle className="h-4 w-4" aria-hidden />
      </a>
      <BookingModal request={request} existing={appointments} onClose={() => setRequest(null)} onSave={saveAppointment} />
      <MyAppointmentsModal
        open={appointmentsOpen}
        appointments={appointments}
        onClose={() => setAppointmentsOpen(false)}
        onCancel={cancelAppointment}
        onReschedule={(appointment) =>
          openBooking(
            {
              branchId: appointment.branchId,
              treatmentId: appointment.treatmentId,
              doctorId: appointment.doctorId,
              date: appointment.date,
              time: appointment.time,
              name: appointment.name,
              phone: appointment.phone,
              age: appointment.age,
              notes: appointment.notes,
            },
            appointment.id,
          )
        }
      />
    </div>
  );
}

function TechCard({ title, body, image, alt }: { title: string; body: string; image: string; alt: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <article className="grid grid-cols-[92px_1fr] gap-4 border-b border-line py-4">
      <div className="relative aspect-square bg-[#1c2422]">
        {failed ? null : (
          <Image src={image} alt={alt} fill sizes="92px" className="object-cover" onError={() => setFailed(true)} />
        )}
      </div>
      <div>
        <h3 className="font-serif text-xl leading-[1.05]">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-mist">{body}</p>
      </div>
    </article>
  );
}
