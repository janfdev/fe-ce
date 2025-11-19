"use client";

import Image from "next/image";
import { Linkedin, Instagram, Github } from "lucide-react";

interface StaffCardProps {
  staff: {
    id: number;
    name: string;
    position: string;
    division: string;
    image: string;
    socials: {
      linkedin: string;
      instagram: string;
      github: string;
    };
  };
  delay?: number;
}

export function StaffCard({ staff, delay = 0 }: StaffCardProps) {
  const divisionColors: Record<
    string,
    { bg: string; text: string; dot: string }
  > = {
    BPI: { bg: "bg-blue-50", text: "text-blue-700", dot: "bg-blue-500" },
    HUMAS: {
      bg: "bg-purple-50",
      text: "text-purple-700",
      dot: "bg-purple-500",
    },
    KWU: {
      bg: "bg-emerald-50",
      text: "text-emerald-700",
      dot: "bg-emerald-500",
    },
    LITBANG: { bg: "bg-amber-50", text: "text-amber-700", dot: "bg-amber-500" },
    MEDIATEK: { bg: "bg-rose-50", text: "text-rose-700", dot: "bg-rose-500" },
    PSDM: { bg: "bg-cyan-50", text: "text-cyan-700", dot: "bg-cyan-500" },
  };

  const colors = divisionColors[staff.division] || {
    bg: "bg-slate-50",
    text: "text-slate-700",
    dot: "bg-slate-500",
  };

  return (
    <div
      style={{
        animation: `slideIn 0.5s ease-out ${delay}ms both`,
      }}
    >
      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>

      <div className="flex items-center justify-between gap-4 p-5 bg-card rounded-xl border border-border hover:border-primary/30 hover:shadow-md transition-smooth group cursor-pointer">
        {/* Avatar */}
        <div className="flex items-center gap-5">
          <div className="relative shrink-0">
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-border group-hover:border-primary/50 transition-smooth">
              <Image
                src={staff.image || "/placeholder.svg"}
                alt={staff.name}
                width={64}
                height={64}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Division dot indicator */}
            <div
              className={`absolute bottom-0 right-0 w-4 h-4 ${colors.dot} rounded-full border-2 border-card`}
            />
          </div>

          {/* Content */}
          <div className="grow-0 min-w-0">
            <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-smooth">
              {staff.name}
            </h3>
            <p className="text-sm text-muted-foreground mb-2">
              {staff.position}
            </p>
            <div
              className={`inline-block px-2.5 py-1 rounded-md text-xs font-semibold ${colors.bg} ${colors.text}`}
            >
              {staff.division}
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex gap-2 shrink-0">
          <a
            href={staff.socials.linkedin}
            className="p-2 rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground transition-smooth"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={staff.socials.instagram}
            className="p-2 rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground transition-smooth"
            aria-label="Instagram"
          >
            <Instagram className="w-4 h-4" />
          </a>
          <a
            href={staff.socials.github}
            className="p-2 rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground transition-smooth"
            aria-label="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
