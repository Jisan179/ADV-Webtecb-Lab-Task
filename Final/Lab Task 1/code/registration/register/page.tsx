"use client";

import { useState } from "react";
import {
  initialCourses,
  MAX_CREDITS,
  MAX_SEATS,
  student,
  type Course,
} from "../data";

type Message = { text: string; type: "success" | "error" };

function CourseCard({
  course,
  onTake,
}: {
  course: Course;
  onTake: (course: Course) => void;
}) {
  const full = course.enrolled >= MAX_SEATS;
  return (
    <article className="register-card">
      <div className="card-heading">
        <div>
          <span className="code">{course.code}</span>
          <h3>{course.name}</h3>
        </div>
        <span className={full ? "status full" : "status"}>
          {full ? "FULL" : `${MAX_SEATS - course.enrolled} seats left`}
        </span>
      </div>
      <div className="course-meta">
        <span>
          {course.credits} {course.credits === 1 ? "credit" : "credits"}
        </span>
        <span>
          Prerequisite:{" "}
          {course.prereq.length ? course.prereq.join(", ") : "None"}
        </span>
        <span>
          {course.enrolled} / {MAX_SEATS} enrolled
        </span>
      </div>
      <button className="take" onClick={() => onTake(course)}>
        Take course <span>+</span>
      </button>
    </article>
  );
}

function RegisteredList({
  registered,
  total,
  onDrop,
}: {
  registered: Course[];
  total: number;
  onDrop: (code: string) => void;
}) {
  return (
    <aside className="summary">
      <div className="eyebrow">YOUR SEMESTER</div>
      <h2>Registered courses</h2>
      <p className="subtle">
        {student.name} · {student.id}
      </p>
      <div className="credit-box">
        <span>Total credits</span>
        <strong>
          {total} <small>/ {MAX_CREDITS}</small>
        </strong>
        <div className="progress">
          <div style={{ width: `${(total / MAX_CREDITS) * 100}%` }} />
        </div>
      </div>
      {registered.length === 0 ? (
        <p className="empty">
          No courses registered yet. Choose a course to get started.
        </p>
      ) : (
        <div className="registered-list">
          {registered.map((c) => (
            <div className="registered-item" key={c.code}>
              <div>
                <strong>{c.code}</strong>
                <p>
                  {c.name} · {c.credits} cr
                </p>
              </div>
              <button
                onClick={() => onDrop(c.code)}
                aria-label={`Drop ${c.code}`}
              >
                Drop
              </button>
            </div>
          ))}
        </div>
      )}
    </aside>
  );
}

export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<Message | null>(null);
  const total = registered.reduce((sum, c) => sum + c.credits, 0);

  function takeCourse(course: Course) {
    // Check in the required order: duplicate, prerequisite, seat, credit.
    if (registered.some((c) => c.code === course.code)) {
      setMessage({
        type: "error",
        text: `You have already taken ${course.code}.`,
      });
      return;
    }
    const missing = course.prereq.find((p) => !student.completed.includes(p));
    if (missing) {
      setMessage({
        type: "error",
        text: `Cannot take ${course.code}. Prerequisite not completed: ${missing}.`,
      });
      return;
    }
    if (course.enrolled >= MAX_SEATS) {
      setMessage({ type: "error", text: `${course.code} is FULL (40/40).` });
      return;
    }
    if (total + course.credits > MAX_CREDITS) {
      setMessage({
        type: "error",
        text: `Cannot take ${course.code}. Credit limit is 17 (you have ${total} cr).`,
      });
      return;
    }
    setRegistered((current) => [...current, course]);
    setCourses((current) =>
      current.map((c) =>
        c.code === course.code ? { ...c, enrolled: c.enrolled + 1 } : c,
      ),
    );
    setMessage({
      type: "success",
      text: `${course.code} registered successfully.`,
    });
  }

  function dropCourse(code: string) {
    setRegistered((current) => current.filter((c) => c.code !== code));
    setCourses((current) =>
      current.map((c) =>
        c.code === code ? { ...c, enrolled: c.enrolled - 1 } : c,
      ),
    );
    setMessage({ type: "success", text: `${code} dropped successfully.` });
  }

  return (
    <>
      <div className="eyebrow">COURSE REGISTRATION / {student.id}</div>
      <div className="page-heading">
        <div>
          <h1>Build your semester.</h1>
          <p>Choose your courses. We’ll check the requirements for you.</p>
        </div>
      </div>
      <div className="register-layout">
        <section>
          <div className="section-title">
            <h2>Available courses</h2>
            <span>{courses.length} courses</span>
          </div>
          <div className="message-slot" aria-live="polite">
            {message && (
              <div className={`notice ${message.type}`} role="status">
                {message.text}
              </div>
            )}
          </div>
          <div className="course-grid">
            {courses.map((c) => (
              <CourseCard key={c.code} course={c} onTake={takeCourse} />
            ))}
          </div>
        </section>
        <RegisteredList
          registered={registered}
          total={total}
          onDrop={dropCourse}
        />
      </div>
    </>
  );
}
