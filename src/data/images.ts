type FacilityImage = {
  src: string;
  srcWebp?: string;
  caption: string;
  alt: string;
  category: string;
  width: number;
  height: number;
};

export const facilityImages = [
  {
    src: "/images/tmc-inpatient-ward.jpeg",
    caption: "Reception & Welcome",
    alt: "Reception desk and patient check-in counter at Trinity Medical Centre.",
    category: "Patient Areas",
    width: 1200,
    height: 1600,
  },
  {
    src: "/images/tmc-operating-theatre.jpg",
    caption: "Reception & Waiting Area",
    alt: "Patient seating beside the reception counter.",
    category: "Patient Areas",
    width: 1200,
    height: 1600,
  },
  {
    src: "/images/tmc-consultation-room.jpeg",
    caption: "Consultation Room",
    alt: "Consultation room with chairs, a desk, and a privacy curtain.",
    category: "Clinical Spaces",
    width: 1200,
    height: 1600,
  },
  {
    src: "/images/tmc-reception.jpg",
    caption: "Diagnostic Laboratory",
    alt: "Laboratory workbench with diagnostic equipment and sample tubes.",
    category: "Diagnostics",
    width: 4032,
    height: 3024,
  },
  {
    src: "/images/tmc-childrens-ward.jpeg",
    caption: "Children's Ward",
    alt: "Children's ward with beds, chairs, and a crib.",
    category: "Inpatient",
    width: 1200,
    height: 1600,
  },
  {
    src: "/images/tmc-exterior.jpg",
    caption: "Trinity Medical Centre",
    alt: "Exterior view of Trinity Medical Centre building.",
    category: "Exterior",
    width: 4032,
    height: 3024,
  },
] satisfies FacilityImage[];

export const tmcPhotos = {
  logo: "/images/tmc-logo.svg",
  entrance: "/images/tmc-exterior.jpg",
  hero: facilityImages.map((image) => image.src),
};

export const stock = {
  medication: "/images/tmc-room-2.jpg",
  receptionDesk: "/images/tmc-inpatient-ward.jpeg",
  womanPortrait: "/images/tmc-room-1.jpg",
  surgeryTheatre: "/images/tmc-operating-theatre.jpg",
  newborn: "/images/tmc-maternity-ward.jpg",
  eyeglasses: "/images/tmc-room-2.jpg",
  recordsLaptop: "/images/tmc-staff-station.jpg",
  surgicalTeam: "/images/tmc-operating-theatre.jpg",
  doctorConsult: "/images/tmc-examination-room.jpg",
  compassionateCare: "/images/tmc-ward-1.jpg",
  stethoscope: "/images/tmc-room-3.jpg",
  facilityExterior: "/images/tmc-exterior.jpg",
  nursePortrait: "/images/tmc-room-4.jpg",
  doctorMale: "/images/tmc-room-5.jpg",
  clinicianSmile: "/images/tmc-room-6.jpg",
  doctorWhiteCoat: "/images/tmc-room-7.jpg",
  nursePatient: "/images/tmc-ward-2.jpg",
  labMicroscope: "/images/tmc-laboratory.jpg",
  labSamples: "/images/tmc-laboratory.jpg",
};
