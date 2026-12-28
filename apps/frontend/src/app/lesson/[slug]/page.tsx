import { LessonPageContent } from "./lesson-page-content";

export function generateStaticParams() {
  return [{ slug: "first-steps" }, { slug: "sequence" }];
}

export default function LessonPage({ params }: { params: Promise<{ slug: string }> }) {
  return <LessonPageContent params={params} />;
}
