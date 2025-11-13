"use client";

import { useState } from "react";
import { SearchIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import Image from "next/image";

const allCourses = [
  {
    id: 1,
    title: "Upwork Freelancer Mastery",
    progress: 65,
    level: "Intermediate",
    thumbnail: "/upwork-freelancer-course.jpg",
    modules: 7,
    category: "Business",
  },
  {
    id: 2,
    title: "Advanced Web Design",
    progress: 40,
    level: "Advanced",
    thumbnail: "/web-design-course.jpg",
    modules: 12,
    category: "Design",
  },
  {
    id: 3,
    title: "React Fundamentals",
    progress: 85,
    level: "Beginner",
    thumbnail: "/react-course.jpg",
    modules: 8,
    category: "Programming",
  },
  {
    id: 4,
    title: "Mobile App Development",
    progress: 20,
    level: "Intermediate",
    thumbnail: "/mobile-development.jpg",
    modules: 15,
    category: "Programming",
  },

  {
    id: 6,
    title: "Digital Marketing Pro",
    progress: 95,
    level: "Intermediate",
    thumbnail: "/digital-academy.jpg",
    modules: 9,
    category: "Business",
  },
];

export default function CoursesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);

  const filteredCourses = allCourses.filter((course) => {
    const matchesSearch = course.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesLevel = !selectedLevel || course.level === selectedLevel;
    return matchesSearch && matchesLevel;
  });

  return (
    <div className="h-screen bg-background">
      <div className="overflow-auto">
        <main className="space-y-8">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              My Courses
            </h1>
            <p className="text-muted-foreground">
              {filteredCourses.length} course
              {filteredCourses.length !== 1 ? "s" : ""} enrolled
            </p>
          </div>

          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search courses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Level Filter */}
            <div className="flex gap-2">
              {["Beginner", "Intermediate", "Advanced"].map((level) => (
                <Button
                  key={level}
                  variant={selectedLevel === level ? "default" : "outline"}
                  size="sm"
                  onClick={() =>
                    setSelectedLevel(selectedLevel === level ? null : level)
                  }
                >
                  {level}
                </Button>
              ))}
            </div>
          </div>

          {/* Courses Grid */}
          {filteredCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map((course) => (
                <Link key={course.id} href={`/course/${course.id}`}>
                  <div className="bg-card rounded-xl overflow-hidden border border-border shadow-sm hover:shadow-md hover:border-primary/50 transition-all cursor-pointer group h-full flex flex-col">
                    {/* Thumbnail */}
                    <div className="relative h-48 bg-muted overflow-hidden">
                      <Image
                        width={500}
                        height={500}
                        src={course.thumbnail || "/placeholder.svg"}
                        alt={course.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>

                    {/* Content */}
                    <div className="p-4 space-y-3 flex-1 flex flex-col">
                      <div>
                        <h3 className="font-semibold text-foreground line-clamp-2 mb-2">
                          {course.title}
                        </h3>
                        <div className="flex gap-2">
                          <Badge variant="secondary" className="text-xs">
                            {course.level}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {course.category}
                          </Badge>
                        </div>
                      </div>

                      {/* Progress */}
                      <div className="mt-auto">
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
                        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground mt-3"
                        size="sm"
                      >
                        Continue Learning
                      </Button>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <SearchIcon className="w-12 h-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">
                No courses found
              </h3>
              <p className="text-muted-foreground max-w-sm">
                Try adjusting your search or filters to find the course you`re
                looking for
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
