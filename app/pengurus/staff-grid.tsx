"use client";

import { StaffCard } from "./staff-card";

interface Staff {
  id: number;
  name: string;
  position: string;
  division: string;
  generation: string;
  image: string;
  socials: {
    linkedin: string;
    instagram: string;
    github: string;
  };
}

interface StaffGridProps {
  staff: Staff[];
}

export function StaffGrid({ staff }: StaffGridProps) {
  if (staff.length === 0) {
    return (
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-lg text-muted-foreground">
            Tidak ada data pengurus untuk filter yang dipilih
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="space-y-4">
          {staff.map((member, index) => (
            <StaffCard key={member.id} staff={member} delay={index * 50} />
          ))}
        </div>
      </div>
    </section>
  );
}
