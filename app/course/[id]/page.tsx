import CoursePlayerPage from "@/components/course-player/course-player-page";

export default function Page({ params }: { params: { id: string } }) {
  return <CoursePlayerPage courseId={params.id} />;
}
