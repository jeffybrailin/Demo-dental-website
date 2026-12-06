"use client";

import {
  ArrowRight,
  BadgeCheck,
  ChevronDown,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Plane,
  ShieldCheck,
  Star,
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
const primary = "inline-flex items-center justify-center gap-2 rounded-full bg-obsidian px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-teal";
const secondary = "inline-flex items-center justify-center gap-2 rounded-full border border-line bg-white px-5 py-3 text-sm font-medium transition-colors hover:border-teal hover:text-teal-deep";

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-[11px] font-medium tracking-[0.2em] text-gold-deep uppercase">{children}</p>;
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
        <section className={`${shell} grid items-center gap-12 py-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:py-20`}>
          <div>
            <Eyebrow>{branch ? `${branch.city} · ${branch.name.replace(`${branch.city} - `, "")}` : "Four institutes"}</Eyebrow>
            <h1 className="mt-5 max-w-[16ch] text-[clamp(2.6rem,5.4vw,4.8rem)] leading-[0.96] font-medium tracking-tight">
              World-Class Precision Dentistry. Painless Care for Every Smile.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-mist sm:text-lg">
              Implants, aligners, veneers, and single-sitting root canals across Chennai, Bengaluru, and Hyderabad. The fee is in INR, and the first 3D consult is complimentary.
            </p>
            <p data-testid="trust-metrics" className="mt-6 max-w-xl text-sm leading-6">
              <Star className="mr-1 inline h-3.5 w-3.5 fill-gold text-gold" aria-hidden />
              4.9★ Google Rating (4,200+ Reviews) • 50,000+ Surgeries & Implants • 0% No-Cost EMI • Lifetime Implant Warranty
            </p>
            <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row">
              <button type="button" data-testid="book-appointment" onClick={() => openBooking({ branchId })} className={primary}>
                Book Appointment
                <ArrowRight className="h-4 w-4" aria-hidden />
              </button>
              <a data-testid="whatsapp-hero" href={consultLink} target="_blank" rel="noreferrer" className={secondary}>
                <MessageCircle className="h-4 w-4 text-teal" aria-hidden />
                Chat on WhatsApp
              </a>
            </div>
          </div>
          <div className="grid gap-4">
            <div className="relative min-h-[220px] overflow-hidden rounded-[1.75rem] border border-line bg-obsidian sm:min-h-[280px]">
              {heroFailed ? (
                <div className="absolute inset-0 bg-[#16324f]" />
              ) : (
                <Image
                  src={unsplash("photo-1606811841689-23dfddce3e95", 1600, 1100)}
                  alt="Aurelia treatment suite prepared for a 3D scan"
                  fill
                  priority
                  sizes="(min-width: 1024px) 540px, 100vw"
                  className="object-cover"
                  onError={() => setHeroFailed(true)}
                />
              )}
            </div>
            <aside className="rounded-[1.75rem] border border-line bg-white p-5 sm:p-6">
              <p className="text-[11px] tracking-[0.18em] text-gold-deep uppercase">Clinic live status</p>
              <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-lg font-medium tracking-tight">{branch?.name}</p>
                  <p className="mt-1 text-sm text-teal-deep">Wait time &lt; 10 mins</p>
                </div>
                <p className="inline-flex items-center gap-1.5 text-sm text-mist">
                  <Clock className="h-4 w-4" aria-hidden />
                  About {branch?.waitMinutes} min
                </p>
              </div>
              <p data-testid="next-slot" className="mt-4 text-base font-medium tracking-tight">
                {slotLabel ? `Next available: ${slotLabel}` : "Next available: —"}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {slots.map((slot) => (
                  <button
                    key={`${slot.iso}-${slot.label}`}
                    type="button"
                    onClick={() => openBooking({ branchId, treatmentId: "free-scan", date: slot.iso, time: slot.label })}
                    className="rounded-full border border-line px-3 py-2 text-sm hover:border-teal"
                  >
                    {slot.label}
                  </button>
                ))}
              </div>
            </aside>
          </div>
        </section>

        <div className={`${shell} space-y-16 pb-8`}>
          <TreatmentSection onBook={(treatmentId) => openBooking({ branchId, treatmentId })} onEstimate={estimate} />
          <EMICalculator amount={emiAmount} onAmount={setEmiAmount} />
        </div>

        <section id="smile-gallery" className="scroll-mt-32 py-16 lg:py-24">
          <div className={shell}>
            <Eyebrow>Smile Gallery</Eyebrow>
            <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <h2 className="max-w-xl text-4xl font-medium tracking-tight sm:text-5xl">Drag the line across an Indian case.</h2>
              <p className="max-w-sm text-sm leading-6 text-mist">
                Same portrait, two states. The warm side is the recorded baseline. The clear side is the shade the specialist approved. Illustrative studies, with the city underneath.
              </p>
            </div>
            <div className="mt-10 flex snap-x gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-3 lg:overflow-visible">
              {smileCases.map((item) => (
                <div key={item.id} className="w-[82%] shrink-0 snap-center sm:w-[46%] lg:w-auto">
                  <SmileSlider image={item.image} alt={item.alt} title={item.title} doctor={item.doctor} city={item.city} note={item.note} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="sterilization" className={`${shell} scroll-mt-32 pb-8`}>
          <Eyebrow>Sterilization & Tech</Eyebrow>
          <h2 className="mt-3 max-w-xl text-4xl font-medium tracking-tight sm:text-5xl">Seven steps. The pouch opens in front of you.</h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <ol className="grid gap-2">
                {sterilizationSteps.map((step, index) => {
                  const selected = step.id === activeStep?.id;
                  return (
                    <li key={step.id}>
                      <button
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setSterileId(step.id)}
                        className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm ${selected ? "border-teal bg-white" : "border-line bg-white/60"}`}
                      >
                        <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs ${selected ? "bg-obsidian text-white" : "bg-alabaster"}`}>
                          {index + 1}
                        </span>
                        {step.title}
                      </button>
                    </li>
                  );
                })}
              </ol>
              {activeStep ? <p className="mt-4 text-sm leading-6 text-mist">{activeStep.body}</p> : null}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {techTiles.map((tile) => (
                <TechCard key={tile.id} title={tile.title} body={tile.body} image={tile.image} alt={tile.alt} />
              ))}
            </div>
          </div>
        </section>

        <section id="nri" className={`${shell} scroll-mt-32 py-16`}>
          <div className="grid gap-8 overflow-hidden rounded-[2rem] border border-line bg-obsidian px-6 py-10 text-white sm:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:py-14">
            <div>
              <p className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] text-gold uppercase">
                <Plane className="h-3.5 w-3.5" aria-hidden />
                NRI & international care
              </p>
              <h2 className="mt-3 max-w-lg text-4xl font-medium tracking-tight sm:text-5xl">Five days. A fixed provisional. Then the flight home.</h2>
              <p className="mt-4 max-w-md text-sm leading-7 text-white/75">
                Immediate-load implants are usually 60–75% below typical US, UK, and UAE fees for the same systems. Share X-rays on WhatsApp before you fly. Surgery and a fixed provisional are planned across about five days, with airport pickup in Chennai, Bengaluru, and Hyderabad.
              </p>
              <a href={nriLink} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-obsidian hover:bg-gold">
                <MessageCircle className="h-4 w-4" aria-hidden />
                Send X-rays on WhatsApp
              </a>
            </div>
            <ul className="grid content-center gap-3 text-sm">
              {["60–75% savings vs US / UK / UAE", "5-day express implant completion", "Complimentary airport pickup", "Treatment plan confirmed before you fly"].map((item) => (
                <li key={item} className="rounded-2xl border border-white/15 px-4 py-4">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className={`${shell} pb-8`}>
          <DoctorsSection branchId={branchId} onBook={bookDoctor} />
        </div>

        <section id="reviews" className="scroll-mt-32 bg-white py-16 lg:py-24">
          <div className={shell}>
            <Eyebrow>Reviews</Eyebrow>
            <h2 className="mt-3 max-w-xl text-4xl font-medium tracking-tight sm:text-5xl">From the chair, with the treatment named.</h2>
            <div className="mt-6 flex gap-2 overflow-x-auto pb-1">
              {(["All", ...treatmentCategories] as const).map((item) => {
                const selected = reviewFilter === item;
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setReviewFilter(item)}
                    className={`shrink-0 rounded-full border px-4 py-2 text-sm ${selected ? "border-obsidian bg-obsidian text-white" : "border-line"}`}
                  >
                    {item === "All" ? "All treatments" : item}
                  </button>
                );
              })}
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {visibleReviews.map((review) => (
                <figure key={review.id} className="flex flex-col rounded-[1.5rem] border border-line bg-alabaster p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                      {Array.from({ length: review.rating }, (_, index) => (
                        <Star key={index} className="h-3.5 w-3.5 fill-gold text-gold" aria-hidden />
                      ))}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-teal-deep">
                      <BadgeCheck className="h-3.5 w-3.5" aria-hidden />
                      Verified patient
                    </span>
                  </div>
                  <blockquote className="mt-4 text-lg leading-7 tracking-tight">“{review.quote}”</blockquote>
                  <figcaption className="mt-5 text-sm">
                    <span className="font-medium">{review.name}</span>
                    <span className="mt-0.5 block text-mist">
                      {review.city} · {review.treatment}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="mt-10 rounded-[1.5rem] border border-line bg-alabaster px-5 py-5">
              <p className="flex items-center gap-2 text-[11px] tracking-[0.18em] text-gold-deep uppercase">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
                Corporate & insurance
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {insurers.map((name) => (
                  <li key={name} className="rounded-full border border-line bg-white px-4 py-2 text-sm font-medium">
                    {name}
                  </li>
                ))}
              </ul>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-mist">
                Planned care is sent for pre-authorisation when the policy allows cashless treatment. Cover varies by plan. The approved amount and your portion are written down before a procedure is scheduled.
              </p>
            </div>
          </div>
        </section>

        <section id="faq" className={`${shell} scroll-mt-32 py-16 lg:py-24`}>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <Eyebrow>Questions</Eyebrow>
              <h2 className="mt-3 text-4xl font-medium tracking-tight sm:text-5xl">Before the family books.</h2>
            </div>
            <div className="border-t border-line">
              {faqs.map((item) => {
                const open = item.id === faqId;
                return (
                  <div key={item.id} className="border-b border-line">
                    <button type="button" aria-expanded={open} onClick={() => setFaqId(open ? "" : item.id)} className="flex w-full items-center justify-between gap-6 py-5 text-left">
                      <span className="text-lg tracking-tight">{item.question}</span>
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
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {branches.map((item) => (
              <address key={item.id} className="rounded-[1.5rem] border border-line bg-white p-5 text-sm not-italic">
                <p className="font-medium tracking-tight">{item.name}</p>
                <a href={item.mapHref} target="_blank" rel="noreferrer" className="mt-2 flex items-start gap-2 text-mist hover:text-obsidian">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden />
                  {item.address}
                </a>
              </address>
            ))}
          </div>
          <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-mist">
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
          <p className="text-sm font-medium tracking-[0.18em]">{clinic.shortName}</p>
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
        className="fixed right-4 bottom-4 z-30 inline-flex items-center gap-2 rounded-full bg-teal p-3 text-sm font-medium text-white shadow-[0_16px_40px_rgba(11,25,44,0.18)] hover:bg-obsidian sm:px-4 sm:py-3"
      >
        <MessageCircle className="h-4 w-4" aria-hidden />
        <span className="hidden sm:inline">Chat on WhatsApp</span>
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
    <article className="relative min-h-[230px] overflow-hidden rounded-[1.5rem] border border-line">
      {failed ? (
        <div className="absolute inset-0 bg-[#16324f]" />
      ) : (
        <Image src={image} alt={alt} fill sizes="(min-width: 1024px) 280px, 100vw" className="object-cover" onError={() => setFailed(true)} />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/25 to-obsidian/10" />
      <div className="absolute inset-x-0 bottom-0 p-4 text-white">
        <h3 className="text-lg font-medium tracking-tight">{title}</h3>
        <p className="mt-2 text-xs leading-5 text-white/80">{body}</p>
      </div>
    </article>
  );
}
