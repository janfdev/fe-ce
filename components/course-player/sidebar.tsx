"use client";

import { useState } from "react";
import { ChevronDown, CheckCircle, Circle } from "lucide-react";
import { cn } from "@/lib/utils";

const modules = [
  {
    id: 1,
    title: "Getting Started with Upwork",
    duration: "29 min",
    lessons: [
      {
        id: 1,
        title: "Introduction to Upwork",
        duration: "08:35",
        completed: true,
      },
      {
        id: 2,
        title: "Setting Up Your Profile",
        duration: "12:45",
        completed: true,
      },
      {
        id: 3,
        title: "Profile Best Practices",
        duration: "08:20",
        completed: false,
      },
    ],
  },
  {
    id: 2,
    title: "Finding Your First Job",
    duration: "45 min",
    lessons: [
      {
        id: 4,
        title: "Job Search Strategies",
        duration: "15:30",
        completed: false,
      },
      {
        id: 5,
        title: "Creating Compelling Bids",
        duration: "14:25",
        completed: false,
      },
      {
        id: 6,
        title: "Communication Tips",
        duration: "15:15",
        completed: false,
      },
    ],
  },
  {
    id: 3,
    title: "Building Client Relationships",
    duration: "38 min",
    lessons: [
      {
        id: 7,
        title: "Managing Projects",
        duration: "12:10",
        completed: false,
      },
      {
        id: 8,
        title: "Client Communication",
        duration: "13:20",
        completed: false,
      },
      {
        id: 9,
        title: "Handling Disputes",
        duration: "12:30",
        completed: false,
      },
    ],
  },
];

export function Sidebar({
  courseId,
  selectedLesson,
  onSelectLesson,
}: {
  courseId: string;
  selectedLesson: number;
  onSelectLesson: (id: number) => void;
}) {
  const [expandedModule, setExpandedModule] = useState<number | null>(1);

  return (
    <aside className="w-80 bg-sidebar border-r border-sidebar-border h-screen flex flex-col overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-sidebar-border">
        <h2 className="text-xl font-bold text-sidebar-foreground">
          Upwork Freelancer Mastery
        </h2>
        <p className="text-xs text-sidebar-foreground/60 mt-1">
          7 modules • 3.5 hours total
        </p>
      </div>

      {/* Modules List */}
      <div className="flex-1 overflow-auto p-4 space-y-2">
        {modules.map((module) => (
          <div key={module.id}>
            {/* Module Header */}
            <button
              onClick={() =>
                setExpandedModule(
                  expandedModule === module.id ? null : module.id
                )
              }
              className={cn(
                "w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors",
                expandedModule === module.id
                  ? "bg-sidebar-accent"
                  : "hover:bg-sidebar-accent/50"
              )}
            >
              <div className="flex-1 text-left">
                <p className="font-semibold text-sidebar-foreground text-sm">
                  {module.title}
                </p>
                <p className="text-xs text-sidebar-foreground/60 mt-0.5">
                  {module.duration}
                </p>
              </div>
              <ChevronDown
                className={cn(
                  "w-4 h-4 text-sidebar-foreground/60 transition-transform",
                  expandedModule === module.id && "rotate-180"
                )}
              />
            </button>

            {/* Lessons */}
            {expandedModule === module.id && (
              <div className="space-y-1 mt-2 ml-2">
                {module.lessons.map((lesson) => (
                  <button
                    key={lesson.id}
                    onClick={() => onSelectLesson(lesson.id)}
                    className={cn(
                      "w-full flex items-start gap-3 px-4 py-2 rounded-lg transition-colors text-left",
                      selectedLesson === lesson.id
                        ? "bg-sidebar-primary/20 border border-sidebar-primary"
                        : "hover:bg-sidebar-accent"
                    )}
                  >
                    {lesson.completed ? (
                      <CheckCircle className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    ) : (
                      <Circle className="w-4 h-4 text-sidebar-foreground/40 mt-0.5 shrink-0" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-sidebar-foreground line-clamp-2">
                        {lesson.title}
                      </p>
                      <p className="text-xs text-sidebar-foreground/60">
                        {lesson.duration}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border">
        <p className="text-xs text-sidebar-foreground/60">
          Progress: 3 of 21 lessons
        </p>
        <div className="w-full h-1.5 bg-sidebar-accent rounded-full mt-2 overflow-hidden">
          <div className="h-full w-1/7 bg-sidebar-primary rounded-full" />
        </div>
      </div>
    </aside>
  );
}
