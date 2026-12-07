import { notFound } from "next/navigation";
import { CourseDetailClient } from "@/components/CourseDetailClient";
import { PYTHON_COURSES } from "@/data/courses";

interface CoursePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PYTHON_COURSES.map((course) => ({
    slug: course.slug,
  }));
}

export default async function CourseDetailPage({ params }: CoursePageProps) {
  const { slug } = await params;
  const course = PYTHON_COURSES.find((c) => c.slug === slug);

  if (!course) {
    notFound();
  }

  const relatedCourses = PYTHON_COURSES.filter(
    (c) =>
      c.id !== course.id &&
      c.topics.some((topic) => course.topics.includes(topic))
  ).slice(0, 3);

  return <CourseDetailClient course={course} relatedCourses={relatedCourses} />;
}
