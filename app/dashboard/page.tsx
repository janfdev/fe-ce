"use client";

import { LearningOverview } from "@/components/dashboard/learning-overview";
import { MyCourses } from "@/components/dashboard/my-courses";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Perjalanan Belajarku
        </h1>
        <p className="text-muted-foreground">
          Pantau progres dan lanjutkan belajar
        </p>
      </div>
      <LearningOverview />
      <MyCourses />
    </div>
  );
}
