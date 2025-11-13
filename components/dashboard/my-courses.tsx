"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

const courses = [
  {
    id: 1,
    title: "Upwork Freelancer Mastery",
    progress: 65,
    level: "Intermediate",
    thumbnail: "/upwork-freelancer-course.jpg",
    modules: 7,
  },
  {
    id: 2,
    title: "Advanced Web Design",
    progress: 40,
    level: "Advanced",
    thumbnail: "/web-design-course.jpg",
    modules: 12,
  },
  {
    id: 3,
    title: "React Fundamentals",
    progress: 85,
    level: "Beginner",
    thumbnail: "/react-course.jpg",
    modules: 8,
  },
  {
    id: 4,
    title: "Mobile App Development",
    progress: 20,
    level: "Intermediate",
    thumbnail: "/mobile-development.jpg",
    modules: 15,
  },
];

export function MyCourses() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-foreground mb-6">My Courses</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {courses.map((course) => (
          <Link key={course.id} href={`/course/${course.id}`}>
            <div className="bg-card rounded-xl overflow-hidden border border-border shadow-sm hover:shadow-md hover:border-primary/50 transition-all cursor-pointer group">
              {/* Thumbnail */}
              <div className="relative h-40 bg-muted overflow-hidden">
                <Image
                  width={500}
                  height={500}
                  src={course.thumbnail || "/placeholder.svg"}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
              </div>

              {/* Content */}
              <div className="p-4 space-y-3">
                <div>
                  <h3 className="font-semibold text-foreground line-clamp-2 mb-2">
                    {course.title}
                  </h3>
                  <Badge variant="secondary" className="text-xs">
                    {course.level}
                  </Badge>
                </div>

                {/* Progress */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs text-muted-foreground">
                      {course.progress}% Complete
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {course.modules} modules
                    </span>
                  </div>
                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary transition-all"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                </div>

                {/* Button */}
                <Button
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                  size="sm"
                >
                  Continue Learning
                </Button>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
