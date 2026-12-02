import Link from "next/link";
import { student } from "./data";

export default function Home() {
  return (
    <>
      <div className="eyebrow">STUDENT PORTAL / SPRING REGISTRATION</div>
      <section className="hero">
        <div>
          <span className="pill">READY FOR REGISTRATION</span>
          <h1>
            Your next semester
            <br />
            <em>starts here.</em>
          </h1>
          <p>
            Explore your courses, check eligibility, and plan your semester in
            one place.
          </p>
          <div className="actions">
            <Link className="primary" href="/registration/register">
              Start registration <span>→</span>
            </Link>
            <Link className="secondary" href="/registration/courses">
              Explore courses
            </Link>
          </div>
        </div>
        <div className="student-card">
          <div className="card-top">
            <span>STUDENT PROFILE</span>
            <span className="avatar">RA</span>
          </div>
          <h2>{student.name}</h2>
          <p>{student.id}</p>
          <div className="divider" />
          <span className="label">COMPLETED COURSES</span>
          <div className="tags">
            {student.completed.map((code) => (
              <span key={code}>{code}</span>
            ))}
          </div>
        </div>
      </section>
      <section className="rules">
        <div>
          <div className="eyebrow">BEFORE YOU BEGIN</div>
          <h2>Registration guidelines</h2>
          <p>Four things to keep in mind when selecting your courses.</p>
        </div>
        <div className="rule-grid">
          {[
            ["01", "One of each", "You can register for a course only once."],
            [
              "02",
              "Check prerequisites",
              "Complete every prerequisite before taking a course.",
            ],
            [
              "03",
              "Seats are limited",
              "Each course has a maximum of 40 students.",
            ],
            [
              "04",
              "Stay within 17 credits",
              "Your registered courses cannot exceed 17 credits.",
            ],
          ].map(([n, title, description]) => (
            <article className="rule" key={n}>
              <span>{n}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
