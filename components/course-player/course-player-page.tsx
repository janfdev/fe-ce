"use client";

import { useState } from "react";
import { Sidebar } from "./sidebar";
import { VideoPlayer } from "./video-player";

export default function CoursePlayerPage({ courseId }: { courseId: string }) {
  const [selectedLesson, setSelectedLesson] = useState(1);

  return (
    <div className="flex h-screen bg-background">
      <Sidebar
        courseId={courseId}
        selectedLesson={selectedLesson}
        onSelectLesson={setSelectedLesson}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <VideoPlayer lessonId={selectedLesson} />
      </div>
    </div>
  );
}
