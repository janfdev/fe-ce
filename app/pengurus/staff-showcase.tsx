"use client";

import { useState, useMemo } from "react";
import { StaffHero } from "./staff-hero";
import { StaffFilters } from "./staff-filters";
import { StaffGrid } from "./staff-grid";

const STAFF_DATA = [
  {
    id: 1,
    name: "Andhika Rachmat Fauzi",
    position: "Ketua Umum",
    division: "BPH",
    generation: "2024-2025",
    image: "/professional-man-in-blue-shirt-wearing-glasses.jpg",
    socials: {
      linkedin: "#",
      instagram: "#",
      github: "#",
    },
  },
  {
    id: 2,
    name: "Alfina Halisa Firdhaus",
    position: "Wakil Ketua Umum",
    division: "BPH",
    generation: "2024-2025",
    image: "/professional-woman-in-hijab-smiling.jpg",
    socials: {
      linkedin: "#",
      instagram: "#",
      github: "#",
    },
  },
  {
    id: 3,
    name: "Intan Purnama Putri Hidayah",
    position: "Sekretaris",
    division: "BPH",
    generation: "2024-2025",
    image: "/professional-woman-outdoor-smiling.jpg",
    socials: {
      linkedin: "#",
      instagram: "#",
      github: "#",
    },
  },
  {
    id: 4,
    name: "Alifia Luthfi Nadhifa",
    position: "Bendahara",
    division: "BPH",
    generation: "2024-2025",
    image: "/professional-woman-casual-indoor.jpg",
    socials: {
      linkedin: "#",
      instagram: "#",
      github: "#",
    },
  },
  {
    id: 5,
    name: "Naditya Putri Lestari",
    position: "Kepala Divisi",
    division: "PTI",
    generation: "2024-2025",
    image: "/professional-woman-outdoor-in-park.jpg",
    socials: {
      linkedin: "#",
      instagram: "#",
      github: "#",
    },
  },
  {
    id: 6,
    name: "Fahmi Firdausal Umam",
    position: "Anggota",
    division: "DOKOMINFO",
    generation: "2024-2025",
    image: "/professional-man-casual-portrait.png",
    socials: {
      linkedin: "#",
      instagram: "#",
      github: "#",
    },
  },
  {
    id: 7,
    name: "Bambang Sutrisno",
    position: "Ketua Umum",
    division: "PO",
    generation: "2023-2024",
    image: "/professional-man-senior-leader.jpg",
    socials: {
      linkedin: "#",
      instagram: "#",
      github: "#",
    },
  },
  {
    id: 8,
    name: "Siti Nurhaliza",
    position: "Wakil Ketua",
    division: "BISMIT",
    generation: "2023-2024",
    image: "/professional-woman-research-oriented.jpg",
    socials: {
      linkedin: "#",
      instagram: "#",
      github: "#",
    },
  },
  {
    id: 9,
    name: "Siti Nurhaliza",
    position: "Wakil Ketua",
    division: "ORGANISASI",
    generation: "2023-2024",
    image: "/professional-woman-research-oriented.jpg",
    socials: {
      linkedin: "#",
      instagram: "#",
      github: "#",
    },
  },
  {
    id: 10,
    name: "Siti Nurhaliza",
    position: "Wakil Ketua",
    division: "EKSTERNAL",
    generation: "2023-2024",
    image: "/professional-woman-research-oriented.jpg",
    socials: {
      linkedin: "#",
      instagram: "#",
      github: "#",
    },
  },
  {
    id: 11,
    name: "Siti Nurhaliza",
    position: "Wakil Ketua",
    division: "KADERISASI",
    generation: "2023-2024",
    image: "/professional-woman-research-oriented.jpg",
    socials: {
      linkedin: "#",
      instagram: "#",
      github: "#",
    },
  },
];

const DIVISIONS = [
  "ALL",
  "BPH",
  "DOKOMINFO",
  "KADERISASI",
  "PO",
  "BISMIT",
  "PTI",
  "ORGANISASI",
  "EKSTERNAL",
];
const GENERATIONS = ["2024-2025", "2023-2024"];

export function StaffShowcase() {
  const [selectedGeneration, setSelectedGeneration] = useState("2024-2025");
  const [selectedDivision, setSelectedDivision] = useState("ALL");

  const filteredStaff = useMemo(() => {
    return STAFF_DATA.filter((staff) => {
      const generationMatch = staff.generation === selectedGeneration;
      const divisionMatch =
        selectedDivision === "ALL" || staff.division === selectedDivision;
      return generationMatch && divisionMatch;
    });
  }, [selectedGeneration, selectedDivision]);

  return (
    <div className="min-h-screen bg-linear-to-br from-background via-background to-muted mt-10">
      <StaffHero />
      <StaffFilters
        generations={GENERATIONS}
        divisions={DIVISIONS}
        selectedGeneration={selectedGeneration}
        selectedDivision={selectedDivision}
        onGenerationChange={setSelectedGeneration}
        onDivisionChange={setSelectedDivision}
      />
      <StaffGrid staff={filteredStaff} />
    </div>
  );
}
