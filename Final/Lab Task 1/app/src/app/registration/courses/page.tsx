import Link from "next/link";
import { initialCourses, MAX_SEATS } from "../data";

export default function CoursesPage() {
  return <><div className="eyebrow">COURSE CATALOG / {initialCourses.length} COURSES</div><div className="page-heading"><div><h1>Explore courses.</h1><p>Find your next course and review its prerequisites.</p></div><Link className="primary" href="/registration/register">Go to registration →</Link></div><div className="table-wrap"><table><thead><tr><th>COURSE</th><th>CREDITS</th><th>PREREQUISITE</th><th>ENROLLMENT</th><th>STATUS</th></tr></thead><tbody>{initialCourses.map(c => <tr key={c.code}><td><Link className="course-link" href={`/registration/courses/${c.code.replace(" ", "-")}`}>{c.code} ↗</Link><div className="course-name">{c.name}</div></td><td>{c.credits} cr</td><td>{c.prereq.length ? c.prereq.join(", ") : "None"}</td><td>{c.enrolled} / {MAX_SEATS}</td><td><span className={c.enrolled >= MAX_SEATS ? "status full" : "status"}>{c.enrolled >= MAX_SEATS ? "FULL" : `${MAX_SEATS-c.enrolled} seats left`}</span></td></tr>)}</tbody></table></div></>;
}
