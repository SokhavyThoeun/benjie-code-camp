export type CourseLevel = "Beginner" | "Intermediate" | "Advanced";

export type CourseType =
  | "Course"
  | "Skill Path"
  | "Career Path"
  | "Guided Project";

export type CourseTier = "Free" | "Pro";

export type DurationBucket =
  | "under-5"
  | "5-10"
  | "10-20"
  | "20-plus";

export interface SyllabusModule {
  title: string;
  lessons: number;
  duration: string;
  summary: string;
  topics: string[];
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  type: CourseType;
  level: CourseLevel;
  tier: CourseTier;
  durationHours: number;
  durationLabel: string;
  lessonCount: number;
  projectCount: number;
  rating: number;
  reviewCount: number;
  enrolledCount: string;
  badge?: "Popular" | "New" | "Top Rated" | "Certificate";
  certificateIncluded: boolean;
  topics: string[];
  prerequisites: string[];
  learningOutcomes: string[];
  syllabus: SyllabusModule[];
  instructor: {
    name: string;
    role: string;
  };
  updatedLabel: string;
}

export interface FilterState {
  search: string;
  levels: CourseLevel[];
  types: CourseType[];
  durations: DurationBucket[];
  tiers: CourseTier[];
  topic: string | null;
  sortBy: "popular" | "rating" | "shortest" | "newest";
}
