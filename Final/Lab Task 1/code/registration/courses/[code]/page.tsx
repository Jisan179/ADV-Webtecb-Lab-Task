import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, MAX_SEATS, student } from "../../data";

export default async function CourseDetail({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const course = initialCourses.find(c => c.code.replace(" ", "-") === code);
  if (!course) notFound();
  const missing = course.prereq.find(p => !student.completed.includes(p));
  return <><Link className="back" href="/registration/courses">← All courses</Link><div className="detail-card"><div className="eyebrow">COURSE DETAILS / {course.code}</div><h1>{course.name}</h1><p className="detail-code">{course.code}</p><div className="detail-grid"><div><span className="label">CREDITS</span><strong>{course.credits} credits</strong></div><div><span className="label">PREREQUISITES</span><strong>{course.prereq.length ? course.prereq.join(", ") : "None"}</strong></div><div><span className="label">ENROLLMENT</span><strong>{course.enrolled} / {MAX_SEATS} {course.enrolled >= MAX_SEATS ? "· FULL" : `· ${MAX_SEATS-course.enrolled} seats left`}</strong></div></div><div className={missing ? "notice error" : "notice success"}>{missing ? `Not eligible: missing ${missing}` : "Eligible — prerequisites completed"}</div><p>Eligibility is based on your completed courses. Seat and credit limits are checked when you register.</p><Link className="primary" href="/registration/register">Go to registration →</Link></div></>;
}
