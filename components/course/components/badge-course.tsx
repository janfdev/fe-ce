"use client";

import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface Badge {
  id: string;
  label: string;
}

const AVAILABLE_BADGES: Badge[] = [
  { id: "ui-ux", label: "UI/UX Design" },
  { id: "programming", label: "Programming" },
  { id: "microsoft-office", label: "Microsoft Office" },
  { id: "photography", label: "Photography" },
  { id: "graphic-design", label: "Graphic Design" },
  { id: "videography", label: "Videography" },
];

export function BadgeSlider() {
  const [badges, setBadges] = useState<Badge[]>(AVAILABLE_BADGES);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(5);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setItemsPerView(2);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(3);
      } else {
        setItemsPerView(5);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const canScrollPrev = currentIndex > 0;
  const canScrollNext = currentIndex < badges.length - itemsPerView;

  const scrollPrev = () => {
    if (canScrollPrev && !isTransitioning) {
      setIsTransitioning(true);
      setCurrentIndex(currentIndex - 1);
    }
  };

  const scrollNext = () => {
    if (canScrollNext && !isTransitioning) {
      setIsTransitioning(true);
      setCurrentIndex(currentIndex + 1);
    }
  };

  useEffect(() => {
    if (isTransitioning) {
      const timer = setTimeout(() => setIsTransitioning(false), 600);
      return () => clearTimeout(timer);
    }
  }, [isTransitioning]);

  const visibleBadges = badges.slice(currentIndex, currentIndex + itemsPerView);

  return (
    <Card className="bg-card p-6 rounded-lg mt-5">
      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        .badge-item {
          animation: slideIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
        
        .badge-container {
          display: flex;
          gap: 0.75rem;
          justify-content: center;
          width: 100%;
        }
        
        .badges-wrapper {
          transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
      `}</style>

      <div className="flex items-center justify-between gap-4">
        {/* Previous Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={scrollPrev}
          disabled={!canScrollPrev || isTransitioning}
          className="shrink-0 h-10 w-10 transition-opacity duration-300 hover:bg-secondary"
          aria-label="Previous badges"
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>

        {/* Badge Container */}
        <div className="flex-1 overflow-hidden">
          <div className="badges-wrapper" ref={containerRef}>
            <div className="badge-container">
              {visibleBadges.map((badge, index) => (
                <div
                  key={badge.id}
                  className="shrink-0 badge-item py-1"
                  style={{
                    animationDelay: `${index * 0.08}s`,
                  }}
                >
                  <button
                    className={cn(
                      "px-4 py-2 rounded-full font-medium whitespace-nowrap",
                      "border-2 border-border hover:border-foreground",
                      "text-foreground bg-background",
                      "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                      "transition-all duration-300 ease-out",
                      "active:scale-95 hover:scale-105"
                    )}
                    onClick={() => {
                      // Add your badge click handler here
                    }}
                  >
                    {badge.label}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Next Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={scrollNext}
          disabled={!canScrollNext || isTransitioning}
          className="shrink-0 h-10 w-10 transition-opacity duration-300 hover:bg-secondary"
          aria-label="Next badges"
        >
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>
    </Card>
  );
}
