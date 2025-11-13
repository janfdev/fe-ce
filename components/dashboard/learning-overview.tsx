"use client";
import { BookOpen, CircleCheck, ClockPlus, Trophy } from "lucide-react";

export function LearningOverview() {
  const stats = [
    { label: "Total Courses", value: "12", icon: <BookOpen /> },
    { label: "Modules Completed", value: "48", icon: <CircleCheck /> },
    { label: "Learning Hours", value: "156h", icon: <ClockPlus /> },
    { label: "Certificates", value: "5", icon: <Trophy /> },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="bg-card rounded-xl p-6 border border-border shadow-sm"
        >
          <div className="text-3xl mb-2">{stat.icon}</div>
          <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
          <p className="text-3xl font-bold text-foreground">{stat.value}</p>
        </div>
      ))}
    </div>
  );
}
