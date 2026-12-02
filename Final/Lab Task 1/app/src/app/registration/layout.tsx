import Link from "next/link";
import "./registration.css";

export default function RegistrationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="registration">
      <header className="site-header">
        <div className="shell nav">
          <Link className="brand" href="/registration">
            <span className="brand-mark">A</span>
            <span>
              AIUB <small>COURSE REGISTRATION</small>
            </span>
          </Link>
          <nav aria-label="Main navigation">
            <Link href="/registration">Home</Link>
            <Link href="/registration/courses">Courses</Link>
            <Link href="/registration/register">Register</Link>
          </nav>
        </div>
      </header>
      <main className="shell content">{children}</main>
      <footer className="shell footer">AIUB · Course registration</footer>
    </div>
  );
}
