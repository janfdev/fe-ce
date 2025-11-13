"use client";

import { cn } from "@/lib/utils";

import { useState } from "react";
import { Play, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const lessonContent: Record<
  number,
  { title: string; description: string; videoUrl: string }
> = {
  1: {
    title: "Introduction to Upwork",
    description:
      "Learn the basics of Upwork and how to get started with your freelancing journey.",
    videoUrl: "/upwork-introduction-video.jpg",
  },
  2: {
    title: "Setting Up Your Profile",
    description:
      "Complete guide on creating a professional profile that attracts clients.",
    videoUrl: "/profile-setup-video.jpg",
  },
  3: {
    title: "Profile Best Practices",
    description:
      "Discover best practices to optimize your profile and increase visibility.",
    videoUrl: "/profile-tips-video.jpg",
  },
  4: {
    title: "Job Search Strategies",
    description: "Effective strategies to find the best jobs on Upwork.",
    videoUrl: "/job-search-video.jpg",
  },
};

export function VideoPlayer({ lessonId }: { lessonId: number }) {
  const [activeTab, setActiveTab] = useState<"video" | "materials">("video");
  const lesson = lessonContent[lessonId] || lessonContent[1];

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Video Player Section */}
      <div className="flex-1 flex flex-col p-8 overflow-auto">
        <div className="space-y-6">
          {/* Video Container */}
          <div className="bg-black rounded-lg overflow-hidden shadow-lg">
            <div
              className="relative w-full bg-black"
              style={{ paddingBottom: "56.25%" }}
            >
              <Image
                width={500}
                height={500}
                src={lesson.videoUrl || "/placeholder.svg"}
                alt="Video placeholder"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 hover:bg-black/30 transition-colors cursor-pointer group">
                <Play className="w-16 h-16 text-white/80 group-hover:text-white transition-colors" />
              </div>
            </div>
          </div>

          {/* Lesson Title */}
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              {lesson.title}
            </h1>
            <p className="text-muted-foreground mt-2">
              Lesson 1 of 3 in this module
            </p>
          </div>

          {/* Tabs */}
          <div className="flex gap-4 border-b border-border">
            <button
              onClick={() => setActiveTab("video")}
              className={cn(
                "px-4 py-3 font-medium border-b-2 transition-colors",
                activeTab === "video"
                  ? "text-primary border-primary"
                  : "text-muted-foreground border-transparent hover:text-foreground"
              )}
            >
              Video
            </button>
            <button
              onClick={() => setActiveTab("materials")}
              className={cn(
                "px-4 py-3 font-medium border-b-2 transition-colors flex items-center gap-2",
                activeTab === "materials"
                  ? "text-primary border-primary"
                  : "text-muted-foreground border-transparent hover:text-foreground"
              )}
            >
              <BookOpen className="w-4 h-4" />
              Course Materials
            </button>
          </div>

          {/* Tab Content */}
          {activeTab === "video" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-3">
                  About this lesson
                </h2>
                <p className="text-foreground/80 leading-relaxed">
                  {lesson.description}
                </p>
              </div>

              {/* Key Points */}
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-3">
                  Key Points
                </h3>
                <ul className="space-y-2">
                  {[
                    "Understand the Upwork platform structure",
                    "Create your first profile section",
                    "Set up your skills and expertise",
                    "Add your portfolio work samples",
                  ].map((point, i) => (
                    <li key={i} className="flex gap-3 text-foreground/80">
                      <span className="text-primary font-bold">✓</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <div className="flex gap-3">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  Mark as Complete
                </Button>
                <Button variant="outline">Download Transcript</Button>
              </div>
            </div>
          )}

          {activeTab === "materials" && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">
                Course Materials
              </h2>
              <div className="space-y-3">
                {[
                  { title: "Introduction Slides", type: "PDF", size: "2.4 MB" },
                  { title: "Upwork Checklist", type: "PDF", size: "1.1 MB" },
                  { title: "Resource Links", type: "Webpage", size: "—" },
                ].map((material, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-4 bg-card rounded-lg border border-border hover:border-primary/50 transition-colors cursor-pointer"
                  >
                    <div>
                      <p className="font-medium text-foreground">
                        {material.title}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {material.type}
                      </p>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {material.size}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
