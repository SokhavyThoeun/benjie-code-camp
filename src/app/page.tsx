import { CatalogShell } from "@/components/CatalogShell";
import { PYTHON_COURSES } from "@/data/courses";

export default function HomePage() {
  return <CatalogShell courses={PYTHON_COURSES} />;
}
