import { Button } from "@/components/ui/button";
import { BookAlertIcon, Star } from "lucide-react";
import Image from "next/image";

const HeroSectionCourse = () => {
  return (
    <div className="pt-19 bg-green-100">
      <div className="flex md:flex-row md:gap-0 gap-4 flex-col items-center md:mx-35 mx-10">
        {/* right */}
        <div className="md:w-1/2 w-full">
          <p className="text-green-800 font-semibold text-sm">
            Start your favorite course
          </p>
          <h1 className="text-4xl">
            Now learning from <br /> anywhere, and build <br /> your bright
            career
          </h1>
          <div className="flex flex-col gap-3 mt-7">
            <p className="text-sm text-gray-500">
              It has survived not only five centuries but also <br /> the leap
              into electronic typesetting.
            </p>
            <Button className="w-fit text-xs bg-green-900" size={"sm"}>
              Start A Course
            </Button>
          </div>
        </div>
        {/* Left */}
        <div className="relative md:w-1/2 w-full">
          <div className="absolute -left-10 bottom-20 md:-left-15 md:bottom-50 rounded-full text-white md:py-3 py-1 md:px-6 px-3 bg-green-600 flex flex-col items-center gap-2">
            <BookAlertIcon />
            <h3 className="font-semibold md:text-md text-sm">1.235</h3>
            <p className="font-medium md:text-sm text-xs">courses</p>
          </div>
          <div className="absolute -right-15 bottom-10 rounded-full text-white py-4 px-3 bg-green-600 flex flex-col items-center gap-2">
            <h3 className="font-semibold flex items-center gap-1">
              4.8 <Star className="size-4 fill-yellow-400 text-yellow-300" />
            </h3>
            <p className="font-medium">courses</p>
          </div>
          {/* Image soon */}
          <Image
            className="rounded-md"
            src={
              "https://res.cloudinary.com/deifn0fgm/image/upload/v1762960691/pexels-divinetechygirl-1181233_ksfnqn.jpg"
            }
            width={700}
            height={500}
            loading="lazy"
            alt="hero-section-image"
          />
        </div>
      </div>
    </div>
  );
};

export default HeroSectionCourse;
