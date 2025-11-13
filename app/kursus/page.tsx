import AllCourse from "@/components/course/components/all-course";
import HeroSectionCourse from "@/components/course/components/hero-section";
import Footer from "@/components/footer";
import { Navigation } from "@/components/navigation";

const page = () => {
  return (
    <div className="h-screen">
      <Navigation />
      <HeroSectionCourse />
      <AllCourse />
      <Footer />
    </div>
  );
};

export default page;
