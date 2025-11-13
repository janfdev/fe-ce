import { Search } from "lucide-react";
import { BadgeSlider } from "./badge-course";

const AllCourse = () => {
  return (
    <div className="mx-35 mt-5">
      {/* header title */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl">
          All <span className="text-green-500">Courses</span> of Edule
        </h2>

        {/* Search bar */}
        <div className="border border-gray-200 w-[400px] rounded-md flex items-center justify-between focus-within:border-green-500 transition-all duration-200">
          <input
            type="text"
            className="ml-3 outline-none flex-1 bg-transparent"
            placeholder="Search your course"
          />
          <div className="bg-green-200 p-2 m-2 rounded-md">
            <Search className="text-green-500 size-3 font-semibold" />
          </div>
        </div>
      </div>

      {/* Badge UI */}
      <BadgeSlider />
    </div>
  );
};

export default AllCourse;
