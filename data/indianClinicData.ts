export const treatmentCategories = [
  "Dental Implants",
  "Clear Aligners & Braces",
  "Smile Makeover & Veneers",
  "Painless Root Canal (RCT)",
  "Maxillofacial & Kids Dentistry",
] as const;

export type TreatmentCategory = (typeof treatmentCategories)[number];

export type Branch = {
  id: string;
  name: string;
  city: string;
  address: string;
  waitMinutes: number;
  mapHref: string;
};

export type Treatment = {
  id: string;
  name: string;
  category: TreatmentCategory;
  time: string;
  price: number;
  unit: string;
  warranty: string;
  summary: string;
  imageUrl: string;
  imageAlt: string;
};

export type Doctor = {
  id: string;
  name: string;
  shortName: string;
  qualifications: string;
  dci: string;
  role: string;
  years: number;
  branchId: string;
  specializations: string[];
  bio: string;
  portrait: string;
  treatmentIds: string[];
};

export type SmileCase = {
  id: string;
  title: string;
  doctor: string;
  city: string;
  note: string;
  image: string;
  alt: string;
};

export type Review = {
  id: string;
  name: string;
  city: string;
  treatment: string;
  category: TreatmentCategory;
  quote: string;
  rating: number;
};

export type FaqItem = { id: string; question: string; answer: string };

export type SterileStep = { id: string; title: string; body: string };

export type TechTile = { id: string; title: string; body: string; image: string; alt: string };

export type TimeSlot = { label: string; minutes: number; period: "Morning" | "Evening" };

export type ClinicDay = { iso: string; weekday: string; date: number; month: string };

export type AppointmentDraft = {
  branchId: string;
  treatmentId: string;
  doctorId: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  age: string;
  notes: string;
};

export type Appointment = AppointmentDraft & {
  id: string;
  branchName: string;
  treatmentName: string;
  doctorName: string;
  createdAt: string;
};

export const APPOINTMENT_STORAGE_KEY = "aurelia-india-appointments";

export const clinic = {
  name: "AURELIA DENTAL & MAXILLOFACIAL INSTITUTE",
  shortName: "AURELIA DENTAL",
  helpline: "+91 98400 12345",
  helplineTel: "+919840012345",
  whatsapp: "919840012345",
  email: "care@aureliadental.in",
  hours: "All seven days, 9:00 AM – 9:00 PM",
  emergency: "The helpline is answered 24/7 for swelling, bleeding, trauma, and a knocked-out tooth.",
  accreditation: "NABH Accredited • ISO 9001:2015 Certified • 100% Class-B Autoclave Sterilization",
};

export const branches: Branch[] = [
  {
    id: "anna-nagar",
    name: "Chennai - Anna Nagar",
    city: "Chennai",
    address: "18, 2nd Avenue, Anna Nagar, Chennai 600040",
    waitMinutes: 8,
    mapHref: "https://www.google.com/maps/search/?api=1&query=Anna+Nagar+Chennai",
  },
  {
    id: "adyar",
    name: "Chennai - Adyar",
    city: "Chennai",
    address: "42, Lattice Bridge Road, Adyar, Chennai 600020",
    waitMinutes: 6,
    mapHref: "https://www.google.com/maps/search/?api=1&query=Adyar+Chennai",
  },
  {
    id: "indiranagar",
    name: "Bengaluru - Indiranagar",
    city: "Bengaluru",
    address: "100 Feet Road, Indiranagar, Bengaluru 560038",
    waitMinutes: 9,
    mapHref: "https://www.google.com/maps/search/?api=1&query=Indiranagar+Bengaluru",
  },
  {
    id: "jubilee-hills",
    name: "Hyderabad - Jubilee Hills",
    city: "Hyderabad",
    address: "Road No. 36, Jubilee Hills, Hyderabad 500033",
    waitMinutes: 7,
    mapHref: "https://www.google.com/maps/search/?api=1&query=Jubilee+Hills+Hyderabad",
  },
];

export const navLinks = [
  { href: "#treatments", label: "Treatments & Fees" },
  { href: "#emi", label: "EMI Calculator" },
  { href: "#smile-gallery", label: "Smile Gallery" },
  { href: "#specialists", label: "MDS Specialists" },
  { href: "#sterilization", label: "Sterilization & Tech" },
  { href: "#nri", label: "NRI Care" },
];

export const insurers = ["Star Health", "HDFC Ergo", "Medi Assist", "ICICI Lombard"];

export const emiBanks = ["HDFC", "ICICI", "SBI", "Bajaj Finserv"];

export const emiTenures = [3, 6, 9, 12] as const;

export function unsplash(photoId: string, width = 1600, height?: number) {
  const params = new URLSearchParams({ auto: "format", fit: "crop", w: String(width), q: "80" });
  if (height) params.set("h", String(height));
  return `https://images.unsplash.com/${photoId}?${params.toString()}`;
}

const SLOTS: TimeSlot[] = [
  { label: "9:00 AM", minutes: 9 * 60, period: "Morning" },
  { label: "10:30 AM", minutes: 10 * 60 + 30, period: "Morning" },
  { label: "12:00 PM", minutes: 12 * 60, period: "Morning" },
  { label: "4:00 PM", minutes: 16 * 60, period: "Evening" },
  { label: "5:30 PM", minutes: 17 * 60 + 30, period: "Evening" },
  { label: "7:00 PM", minutes: 19 * 60, period: "Evening" },
];

export const treatments: Treatment[] = [
  {
    id: "free-scan",
    name: "Free 3D Scan & Consult",
    category: "Dental Implants",
    time: "30 Mins",
    price: 0,
    unit: "",
    warranty: "No treatment is booked unless you ask",
    summary: "Photographs, a specialist opinion, and a written INR plan. A CBCT is taken only when it changes the plan, and it is quoted before it is taken.",
    imageUrl: unsplash("photo-1666214280557-f1b5022eb634", 640, 480),
    imageAlt: "Dentist and patient reviewing a colour 3D jaw scan",
  },
  {
    id: "single-implant",
    name: "Single Implant & Crown",
    category: "Dental Implants",
    time: "Surgery 45 Mins",
    price: 32000,
    unit: "tooth",
    warranty: "Lifetime warranty on the implant fixture",
    summary: "A titanium fixture and a ceramic crown, planned on a low-dose CBCT. The lifetime warranty covers the fixture placed at Aurelia.",
    imageUrl: unsplash("photo-1593022356769-11f762e25ed9", 640, 480),
    imageAlt: "Cross-section model of a dental implant and ceramic crown",
  },
  {
    id: "basal-full-mouth",
    name: "Full-Mouth Basal Implants",
    category: "Dental Implants",
    time: "72 Hours",
    price: 249000,
    unit: "jaw",
    warranty: "Lifetime warranty on the implant fixtures",
    summary: "Fixed teeth on basal implants for a jaw that has lost height. The provisional bridge is fitted within 72 hours of surgery.",
    imageUrl: unsplash("photo-1600170311833-c2cf5280ce49", 640, 480),
    imageAlt: "Gloved hand reviewing a full-arch CBCT and 3D tooth model",
  },
  {
    id: "all-on-4",
    name: "All-on-4 Implant Bridge",
    category: "Dental Implants",
    time: "Surgery Day",
    price: 275000,
    unit: "arch",
    warranty: "Lifetime warranty on the implant fixtures",
    summary: "Four to six fixtures and a fixed provisional the same day, when the CBCT shows enough bone for immediate loading.",
    imageUrl: unsplash("photo-1629909613654-28e377c37b09", 640, 480),
    imageAlt: "Daylit dental operatory set for same-day implant surgery",
  },
  {
    id: "clear-aligners",
    name: "Invisible Clear Aligners",
    category: "Clear Aligners & Braces",
    time: "6 Months",
    price: 95000,
    unit: "both arches",
    warranty: "Retainers for the first year included",
    summary: "A digital plan you approve before the first tray. Mild to moderate crowding is typically finished in about six months.",
    imageUrl: unsplash("photo-1609840114035-3c981b782dfe", 640, 480),
    imageAlt: "Clear aligner being seated on the upper teeth",
  },
  {
    id: "ceramic-braces",
    name: "Ceramic Braces",
    category: "Clear Aligners & Braces",
    time: "14 Months",
    price: 65000,
    unit: "both arches",
    warranty: "Breakage reviewed at no fee during active treatment",
    summary: "Tooth-coloured brackets for bites that need the control of fixed braces. Reviews are every four to six weeks.",
    imageUrl: unsplash("photo-1525134479668-1bee5c7c6845", 640, 480),
    imageAlt: "Naturally lit smile with the even tooth line ceramic braces are planned toward",
  },
  {
    id: "metal-braces",
    name: "Metal Braces",
    category: "Clear Aligners & Braces",
    time: "16 Months",
    price: 42000,
    unit: "both arches",
    warranty: "Breakage reviewed at no fee during active treatment",
    summary: "The most precise option for growing bites and larger movements. The fee covers the appliance and scheduled reviews.",
    imageUrl: unsplash("photo-1595152772835-219674b2a8a6", 640, 480),
    imageAlt: "Young smile in even light, the kind of bite metal braces are planned for",
  },
  {
    id: "veneers",
    name: "Digital Porcelain Veneers",
    category: "Smile Makeover & Veneers",
    time: "2 Visits",
    price: 14000,
    unit: "tooth",
    warranty: "10-year warranty against fracture",
    summary: "A trial smile is worn before any enamel is prepared. The shade is signed off in the chair, not after the porcelain is cemented.",
    imageUrl: unsplash("photo-1542596594-649edbc13630", 640, 480),
    imageAlt: "Daylight laugh showing the teeth a veneer shade is matched to",
  },
  {
    id: "smile-design",
    name: "Digital Smile Design",
    category: "Smile Makeover & Veneers",
    time: "60 Mins",
    price: 5000,
    unit: "",
    warranty: "Fee is adjusted against veneers booked within 60 days",
    summary: "Photographs and a printed trial. You see the proposed length and shape before a bur touches a tooth.",
    imageUrl: unsplash("photo-1606811841689-23dfddce3e95", 640, 480),
    imageAlt: "Dentist indicating a digital smile on screen beside shade tabs",
  },
  {
    id: "laser-gum",
    name: "Laser Gum Contouring",
    category: "Smile Makeover & Veneers",
    time: "45 Mins",
    price: 15000,
    unit: "arch",
    warranty: "Review at 7 days included",
    summary: "A Waterlase reshapes the gumline with less bleeding than a scalpel. Most people return to work the same day.",
    imageUrl: unsplash("photo-1629909615184-74f495363b67", 640, 480),
    imageAlt: "Bright treatment room prepared for a soft-tissue visit",
  },
  {
    id: "rct",
    name: "Single-Sitting Root Canal",
    category: "Painless Root Canal (RCT)",
    time: "Single-Sitting 45 Mins",
    price: 8500,
    unit: "tooth",
    warranty: "5-year retreatment cover when a crown is placed within 30 days",
    summary: "Numb, isolated, and finished in one sitting for most molars. A crown is quoted separately before you leave.",
    imageUrl: unsplash("photo-1588776814546-1ffcf47267a5", 640, 480),
    imageAlt: "Clinician reading dental films on a lightbox",
  },
  {
    id: "re-rct",
    name: "Re-Root Canal Treatment",
    category: "Painless Root Canal (RCT)",
    time: "60 Mins",
    price: 12500,
    unit: "tooth",
    warranty: "5-year retreatment cover when a crown is placed within 30 days",
    summary: "For a tooth already treated elsewhere that still hurts. The old filling is removed under magnification.",
    imageUrl: unsplash("photo-1582719471384-894fbb16e074", 640, 480),
    imageAlt: "Clinician working at a microscope in window light",
  },
  {
    id: "wisdom",
    name: "Wisdom Tooth Surgery",
    category: "Maxillofacial & Kids Dentistry",
    time: "40 Mins",
    price: 12000,
    unit: "tooth",
    warranty: "Review the next day included",
    summary: "Impacted third molars removed under local anaesthetic. Sedation can be added when you book.",
    imageUrl: unsplash("photo-1551601651-2a8555f1a136", 640, 480),
    imageAlt: "Two surgeons operating in daylight from a window",
  },
  {
    id: "kids-pulp",
    name: "Kids Pulpectomy",
    category: "Maxillofacial & Kids Dentistry",
    time: "30 Mins",
    price: 4500,
    unit: "tooth",
    warranty: "Space review at 6 months included",
    summary: "A milk tooth is saved when it can hold the space for the permanent tooth. Parents stay in the room.",
    imageUrl: unsplash("photo-1598256989800-fe5f95da9787", 640, 480),
    imageAlt: "Sunlit dental chair in a paediatric treatment room",
  },
  {
    id: "jaw-surgery",
    name: "Jaw Cyst & Trauma Surgery",
    category: "Maxillofacial & Kids Dentistry",
    time: "Planned surgery",
    price: 35000,
    unit: "",
    warranty: "Surgeon review for 30 days included",
    summary: "CBCT-planned cyst removal, fracture wiring, or a biopsy. The starting fee is the surgical visit, not a hospital stay.",
    imageUrl: unsplash("photo-1516549655169-df83a0774514", 640, 480),
    imageAlt: "Operating theatre prepared for jaw surgery",
  },
];

export const doctors: Doctor[] = [
  {
    id: "meera",
    name: "Meera Krishnan",
    shortName: "Dr. Krishnan",
    qualifications: "BDS, MDS (Prosthodontics)",
    dci: "TN DC 18442",
    role: "Prosthodontist",
    years: 18,
    branchId: "anna-nagar",
    specializations: ["Porcelain veneers", "Full-arch prosthetics", "Digital smile design"],
    bio: "MDS in Prosthodontics, Saveetha Dental College. Meera will not prepare a tooth until you have worn the trial smile at home.",
    portrait: unsplash("photo-1559839734-2b71ea197ec2", 900, 1100),
    treatmentIds: ["free-scan", "single-implant", "all-on-4", "veneers", "smile-design"],
  },
  {
    id: "fatima",
    name: "Fatima Qureshi",
    shortName: "Dr. Qureshi",
    qualifications: "BDS, MDS (Pediatric Dentistry)",
    dci: "TN DC 22108",
    role: "Pediatric dentist",
    years: 11,
    branchId: "anna-nagar",
    specializations: ["Milk-tooth pulp care", "First dental visits", "Growth guidance"],
    bio: "MDS in Pediatric Dentistry, Government Dental College, Chennai. Fatima books a parent chair in the room for every child.",
    portrait: unsplash("photo-1580489944761-15a19d654956", 900, 1100),
    treatmentIds: ["free-scan", "kids-pulp"],
  },
  {
    id: "vikram",
    name: "Vikram Shah",
    shortName: "Dr. Shah",
    qualifications: "BDS, MDS (Endodontics)",
    dci: "TN DC 15690",
    role: "Endodontist",
    years: 16,
    branchId: "adyar",
    specializations: ["Single-sitting RCT", "Re-treatment", "Microscope canals"],
    bio: "MDS in Conservative Dentistry and Endodontics, Manipal College of Dental Sciences. Vikram finishes most molars in one numb sitting.",
    portrait: unsplash("photo-1507003211169-0a1dd7228f2d", 900, 1100),
    treatmentIds: ["free-scan", "rct", "re-rct"],
  },
  {
    id: "ananya",
    name: "Ananya Iyer",
    shortName: "Dr. Iyer",
    qualifications: "BDS, MDS (Orthodontics)",
    dci: "KA DC 27441",
    role: "Orthodontist",
    years: 14,
    branchId: "indiranagar",
    specializations: ["Clear aligners", "Ceramic braces", "Teen bites"],
    bio: "MDS in Orthodontics, SDM College of Dental Sciences, Dharwad. Ananya shows the tooth movement on screen before a tray or bracket is ordered.",
    portrait: unsplash("photo-1594824476967-48c8b964273f", 900, 1100),
    treatmentIds: ["free-scan", "clear-aligners", "ceramic-braces", "metal-braces"],
  },
  {
    id: "nandini",
    name: "Nandini Desai",
    shortName: "Dr. Desai",
    qualifications: "BDS, MDS (Periodontics)",
    dci: "KA DC 30912",
    role: "Periodontist",
    years: 13,
    branchId: "indiranagar",
    specializations: ["Waterlase gum surgery", "Implant gums", "Crown lengthening"],
    bio: "MDS in Periodontics, Government Dental College, Bengaluru. Nandini uses the Waterlase when a scalpel would mean more stitches.",
    portrait: unsplash("photo-1573496359142-b8d87734a5a2", 900, 1100),
    treatmentIds: ["free-scan", "single-implant", "laser-gum"],
  },
  {
    id: "arjun",
    name: "Arjun Reddy",
    shortName: "Dr. Reddy",
    qualifications: "BDS, MDS (Oral & Maxillofacial Surgery)",
    dci: "TS DC 14277",
    role: "Oral & maxillofacial surgeon",
    years: 19,
    branchId: "jubilee-hills",
    specializations: ["Basal implants", "Wisdom teeth", "Jaw cysts and trauma"],
    bio: "MDS in Oral and Maxillofacial Surgery, AIIMS, New Delhi. Arjun reads every implant scan himself and shows you the slice that decides the plan.",
    portrait: unsplash("photo-1612349317150-e413f6a5b16d", 900, 1100),
    treatmentIds: ["free-scan", "single-implant", "basal-full-mouth", "all-on-4", "wisdom", "jaw-surgery"],
  },
];

export const smileCases: SmileCase[] = [
  {
    id: "basal",
    title: "Full-Mouth Basal Implants (72 Hours)",
    doctor: "Dr. Arjun Reddy",
    city: "Hyderabad",
    note: "Lower jaw, four basal fixtures. The warm side is the recorded baseline. The clear side is the provisional bridge fitted 72 hours after surgery.",
    image: unsplash("photo-1494790108377-be9c29b29330", 960, 720),
    alt: "Illustrative portrait for a full-mouth basal implant shade comparison",
  },
  {
    id: "aligners",
    title: "Invisible Clear Aligners (6 Months)",
    doctor: "Dr. Ananya Iyer",
    city: "Bengaluru",
    note: "Lower-incisor crowding finished in six months of trays. Retainers for the first year are inside the comprehensive fee.",
    image: unsplash("photo-1508214751196-bcfd4ca60f91", 960, 720),
    alt: "Illustrative portrait for a clear aligner comparison",
  },
  {
    id: "veneers",
    title: "Digital Porcelain Veneers (2 Visits)",
    doctor: "Dr. Meera Krishnan",
    city: "Chennai",
    note: "Eight porcelain units. The shade was approved on a trial smile in Anna Nagar before any enamel was prepared.",
    image: unsplash("photo-1548142813-c348350df52b", 960, 720),
    alt: "Illustrative portrait for a porcelain veneer comparison",
  },
];

export const sterilizationSteps: SterileStep[] = [
  { id: "sort", title: "Segregation", body: "Used instruments are sorted in the operatory, not at the wash basin. Sharps go into a locked bin before anything is carried out." },
  { id: "ultrasonic", title: "Ultrasonic Cleaning", body: "A heated ultrasonic bath removes cement and blood from hinges that a brush cannot reach. This is the step families usually never see." },
  { id: "rinse", title: "Rinse & Dry", body: "Instruments are rinsed with purified water and dried. Moisture left inside a pouch is the usual reason a sterile pack fails." },
  { id: "pouch", title: "Pouch Sealing", body: "Each set is sealed with an internal chemical indicator. A pouch is opened in front of you, not before you sit down." },
  { id: "autoclave", title: "Class-B Autoclave", body: "A Class-B vacuum autoclave pushes steam into hollow handpieces. The cycle is logged with the date, load number, and operator." },
  { id: "indicator", title: "Indicator Check", body: "A failed chemical indicator or a failed weekly biological spore test holds the whole load. Those instruments are not released to a chair." },
  { id: "uv", title: "UV Chamber Storage", body: "Passed pouches wait in a UV chamber until the chair asks for them. Nothing unwrapped is stored overnight for the next patient." },
];

export const techTiles: TechTile[] = [
  {
    id: "cbct",
    title: "3D CBCT Low-Radiation Scanner",
    body: "A focused cone-beam scan is a low dose, on the order of a few days of background radiation. Implants and impacted teeth are planned on the slice you can see.",
    image: unsplash("photo-1516549655169-df83a0774514", 1600, 1200),
    alt: "Clinical imaging suite used for cone-beam scans",
  },
  {
    id: "itero",
    title: "iTero 5D Digital Intraoral Scanner (No Goopy Impressions)",
    body: "The wand records the teeth in a few minutes. Aligners, crowns, and bite records are sent to the lab without a tray of impression material.",
    image: unsplash("photo-1629909613654-28e377c37b09", 1400, 1000),
    alt: "Dental operatory prepared for a digital scan",
  },
  {
    id: "waterlase",
    title: "Painless Waterlase Laser Dentistry",
    body: "Gum contouring and selected soft-tissue work are done with a Waterlase. Bleeding is lighter, and many visits need less anaesthetic.",
    image: unsplash("photo-1588776814546-1ffcf47267a5", 1400, 1000),
    alt: "Patient in a bright dental studio during laser care",
  },
  {
    id: "cadcam",
    title: "In-House German CAD/CAM Lab",
    body: "Crowns and provisional implant bridges are milled in the building. A single crown that used to take a week can be seated the same day.",
    image: unsplash("photo-1606811841689-23dfddce3e95", 1400, 1000),
    alt: "Treatment room beside the in-house milling lab",
  },
];

export const reviews: Review[] = [
  {
    id: "kavitha",
    name: "Kavitha Raman",
    city: "Chennai",
    treatment: "Digital Porcelain Veneers",
    category: "Smile Makeover & Veneers",
    quote: "They printed a trial smile and let me wear it to a family lunch before a single tooth was prepared. I shortened two laterals the next morning.",
    rating: 5,
  },
  {
    id: "imran",
    name: "Imran Sheikh",
    city: "Hyderabad",
    treatment: "Full-Mouth Basal Implants",
    category: "Dental Implants",
    quote: "Dr. Reddy walked me through the CBCT. The lower bridge was in place inside 72 hours, and the written estimate did not move.",
    rating: 5,
  },
  {
    id: "sneha",
    name: "Sneha Kulkarni",
    city: "Pune",
    treatment: "Invisible Clear Aligners",
    category: "Clear Aligners & Braces",
    quote: "I flew to Indiranagar for the scan and the rest was trays by courier. Six months, and the final fee matched the first sheet.",
    rating: 5,
  },
  {
    id: "joseph",
    name: "Joseph Mathew",
    city: "Dubai",
    treatment: "All-on-4 Implant Bridge",
    category: "Dental Implants",
    quote: "Five days in Hyderabad, airport pickup on the card they sent, and a fixed provisional before I flew back. The US quote was nearly three times this.",
    rating: 5,
  },
  {
    id: "divya",
    name: "Divya Menon",
    city: "Chennai",
    treatment: "Single-Sitting Root Canal",
    category: "Painless Root Canal (RCT)",
    quote: "One molar, one sitting at Adyar, home by lunch. They would not let me leave without the crown fee written down.",
    rating: 5,
  },
  {
    id: "harish",
    name: "Harish Patel",
    city: "Ahmedabad",
    treatment: "Kids Pulpectomy",
    category: "Maxillofacial & Kids Dentistry",
    quote: "Our six-year-old stayed on my lap. Dr. Qureshi saved the milk molar and booked the space check before we reached the car park.",
    rating: 5,
  },
];

export const faqs: FaqItem[] = [
  {
    id: "sterile",
    question: "How do I know the instruments were sterilised for me?",
    answer: "Every handpiece and cassette is sealed after a Class-B autoclave cycle. The pouch is opened in the operatory, in front of you, and it carries the load date. A failed indicator holds the entire load.",
  },
  {
    id: "emi",
    question: "Is the 0% EMI actually zero interest?",
    answer: "On treatment from ₹10,000, the institute offers 3, 6, 9, or 12 month schedules at 0% through HDFC, ICICI, SBI, and Bajaj Finserv. The monthly figure is the fee divided by the months. It is confirmed at the visit, and it is not a loan until the bank approves it.",
  },
  {
    id: "insurance",
    question: "Do you take Star Health, HDFC Ergo, Medi Assist, and ICICI Lombard?",
    answer: "Yes. Planned treatment is sent for pre-authorisation before the procedure when the policy allows cashless care. Dental cover varies by policy. The desk shows the approved amount and the patient portion in writing before anything is scheduled.",
  },
  {
    id: "warranty",
    question: "What does the lifetime implant warranty cover?",
    answer: "The titanium fixture placed at Aurelia is warranted for life against fracture. The crown or bridge on top of it is warranted as written on that treatment card. A review every year keeps the fixture warranty active.",
  },
  {
    id: "nri",
    question: "Can an NRI finish implants in one trip?",
    answer: "Most immediate-load implant cases are planned before you fly, using X-rays shared on WhatsApp. Surgery and a fixed provisional are completed in about five days. Airport pickup is arranged from Chennai, Bengaluru, and Hyderabad. Savings against typical US, UK, and UAE fees are usually 60–75% for the same implant systems.",
  },
  {
    id: "pain",
    question: "Will the root canal or the implant hurt?",
    answer: "The tooth or the site is numbed before work starts. Buffered anaesthetic is used so it takes effect faster. You leave with a written plan for pain relief and the 24/7 helpline. Pain with swelling, fever, or bleeding that the plan does not cover is a reason to call, including overnight.",
  },
  {
    id: "emergency",
    question: "What should I do in a dental emergency?",
    answer: `${clinic.emergency} Call ${clinic.helpline}. Keep a knocked-out adult tooth in milk and come straight in. If breathing or swallowing is difficult, call 112 before the institute.`,
  },
];

export function formatINR(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function priceLabel(treatment: Treatment) {
  if (treatment.price === 0) return "Complimentary";
  const unit = treatment.unit ? ` / ${treatment.unit}` : "";
  return `From ${formatINR(treatment.price)}${unit}`;
}

export function monthlyInstallment(amount: number, months: number) {
  if (months <= 0) return 0;
  return Math.round(amount / months);
}

export function getBranch(id: string) {
  return branches.find((branch) => branch.id === id);
}

export function getTreatment(id: string) {
  return treatments.find((treatment) => treatment.id === id);
}

export function getDoctor(id: string) {
  return doctors.find((doctor) => doctor.id === id);
}

export function doctorsFor(treatmentId: string, branchId: string) {
  const matched = doctors.filter((doctor) => doctor.treatmentIds.includes(treatmentId));
  const local = matched.filter((doctor) => doctor.branchId === branchId);
  return local.length > 0 ? local : matched;
}

function toIso(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseIso(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day, 12, 0, 0, 0);
}

export function slotsForDate(iso: string, now = new Date()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return [];
  const day = parseIso(iso);
  const today = new Date(now);
  today.setHours(12, 0, 0, 0);
  if (day.getTime() < today.getTime()) return [];
  return SLOTS.filter((slot) => {
    if (toIso(day) !== toIso(now)) return true;
    return slot.minutes > now.getHours() * 60 + now.getMinutes() + 20;
  });
}

export function nextSevenDays(now = new Date()): ClinicDay[] {
  const days: ClinicDay[] = [];
  const cursor = new Date(now);
  cursor.setHours(12, 0, 0, 0);
  for (let index = 0; index < 14 && days.length < 7; index += 1) {
    const iso = toIso(cursor);
    if (slotsForDate(iso, now).length > 0) {
      days.push({
        iso,
        weekday: cursor.toLocaleDateString("en-IN", { weekday: "short" }),
        date: cursor.getDate(),
        month: cursor.toLocaleDateString("en-IN", { month: "short" }),
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

export function getNextSlotLabel(now = new Date()) {
  const day = nextSevenDays(now)[0];
  const slot = day ? slotsForDate(day.iso, now)[0] : undefined;
  if (!day || !slot) return "Call the helpline";
  const when = day.iso === toIso(now) ? "Today" : `${day.weekday}, ${day.month} ${day.date}`;
  return `${when}, ${slot.label}`;
}

export function liveSlots(now = new Date()) {
  const day = nextSevenDays(now)[0];
  if (!day) return [];
  return slotsForDate(day.iso, now).slice(0, 4).map((slot) => ({ iso: day.iso, label: slot.label }));
}

export function formatLongDate(iso: string) {
  return parseIso(iso).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function formatMobile(phone: string) {
  const digits = phone.replace(/\D/g, "").slice(-10);
  return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
}

export function whatsappHref(text: string) {
  return `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function receiptWhatsapp(appointment: Appointment) {
  const text = [
    `Hello ${clinic.name}, please confirm booking ${appointment.id}.`,
    `${appointment.treatmentName} with ${appointment.doctorName}.`,
    `${appointment.branchName}.`,
    `${formatLongDate(appointment.date)} at ${appointment.time}.`,
    `Name: ${appointment.name}. Mobile: ${formatMobile(appointment.phone)}. Age: ${appointment.age}.`,
  ].join(" ");
  return whatsappHref(text);
}

export function readAppointments(): Appointment[] {
  if (typeof window === "undefined") return [];
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(APPOINTMENT_STORAGE_KEY) ?? "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isAppointment);
  } catch {
    return [];
  }
}

export function writeAppointments(items: Appointment[]) {
  window.localStorage.setItem(APPOINTMENT_STORAGE_KEY, JSON.stringify(items));
}

export function isAppointment(value: unknown): value is Appointment {
  if (!value || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  return [
    "id",
    "branchId",
    "branchName",
    "treatmentId",
    "treatmentName",
    "doctorId",
    "doctorName",
    "date",
    "time",
    "name",
    "phone",
    "age",
    "notes",
    "createdAt",
  ].every((key) => typeof record[key] === "string");
}

export function validateAppointment(input: unknown): { ok: true; data: AppointmentDraft } | { ok: false; error: string } {
  if (!input || typeof input !== "object") return { ok: false, error: "Add the visit details to book." };
  const record = input as Record<string, unknown>;
  const branchId = typeof record.branchId === "string" ? record.branchId : "";
  const treatmentId = typeof record.treatmentId === "string" ? record.treatmentId : "";
  const doctorId = typeof record.doctorId === "string" ? record.doctorId : "";
  const date = typeof record.date === "string" ? record.date : "";
  const time = typeof record.time === "string" ? record.time : "";
  const name = typeof record.name === "string" ? record.name.trim() : "";
  const phone = typeof record.phone === "string" ? record.phone.replace(/\D/g, "").slice(-10) : "";
  const age = typeof record.age === "string" ? record.age.trim() : "";
  const notes = typeof record.notes === "string" ? record.notes.trim() : "";
  const treatment = getTreatment(treatmentId);
  const doctor = getDoctor(doctorId);
  const branch = getBranch(branchId);

  if (!branch) return { ok: false, error: "Choose a branch." };
  if (!treatment) return { ok: false, error: "Choose a treatment." };
  if (!doctor || !doctor.treatmentIds.includes(treatment.id)) {
    return { ok: false, error: "Choose a specialist who provides that treatment." };
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return { ok: false, error: "Choose a date in the next 7 days." };
  if (!SLOTS.some((slot) => slot.label === time)) return { ok: false, error: "Choose a morning or evening slot." };
  if (!/^[A-Za-z][A-Za-z .']{1,79}$/.test(name)) return { ok: false, error: "Enter a patient name using letters." };
  if (!/^[6-9]\d{9}$/.test(phone)) return { ok: false, error: "Enter a 10-digit Indian mobile number." };
  const ageNumber = Number(age);
  if (!/^\d{1,3}$/.test(age) || ageNumber < 1 || ageNumber > 110) {
    return { ok: false, error: "Enter an age from 1 to 110." };
  }
  if (notes.length > 400) return { ok: false, error: "Keep notes under 400 characters." };

  return {
    ok: true,
    data: { branchId, treatmentId, doctorId, date, time, name, phone, age, notes },
  };
}
