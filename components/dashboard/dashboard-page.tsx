"use client";

import { Header } from "./header"
import { Sidebar } from "./sidebar";
import { LearningOverview } from "./learning-overview";
import { MyCourses } from "./my-courses";

export default function DashboardPage() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <div className="flex-1 overflow-auto">
          <main className="p-8 space-y-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                My Learning Journey
              </h1>
              <p className="text-muted-foreground">
                Track your progress and continue learning
              </p>
            </div>
            <LearningOverview />
            <MyCourses />
          </main>
        </div>
      </div>
    </div>
  );
}
