import { useState } from "react";

const programs = [
  {
    title: "Creative Arts & Expression",
    description:
      "Nurturing the artist within through painting, theatre, and music, designed to enhance emotional intelligence and creative thinking in students.",
    image: "/images/programs/program-creative-arts.jpg",
  },
  {
    title: "Leadership & Communication",
    description:
      "Empowering students to master public speaking, critical thinking, and collaborative teamwork to become the visionary leaders of tomorrow.",
    image: "/images/programs/program-leadership.jpg",
  },
  {
    title: "Mindfulness & Well-being",
    description:
      "Focused on mental wellness and resilience, this program equips students with mindfulness tools for a balanced and fulfilling life.",
    image: "/images/programs/program-mindfulness.jpg",
  },
];

const socialLinks = [
  { label: "Facebook", short: "FB", href: "https://www.facebook.com" },
  { label: "Instagram", short: "IG", href: "https://www.instagram.com" },
  { label: "YouTube", short: "YT", href: "https://www.youtube.com" },
  { label: "X", short: "X", href: "https://x.com" },
  { label: "LinkedIn", short: "IN", href: "https://www.linkedin.com" },
  { label: "TikTok", short: "TT", href: "https://www.tiktok.com" },
];

const navLinks = [
  { id: "home", label: "Home" },
  { id: "programs", label: "Programs" },
  { id: "contact", label: "Book Online" },
  { id: "blog", label: "Gallery" },
];

const programMap = {
  "Creative Arts & Expression": "Extra-curricular Trial Class",
  "Leadership & Communication": "Personality Development Workshop",
  "Mindfulness & Well-being": "Online Program Orientation",
};

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingStatus, setBookingStatus] = useState("idle");
  const [booking, setBooking] = useState({
    parentName: "",
    phone: "",
    email: "",
    studentName: "",
    studentClass: "Class 1",
    program: "Holistic Assessment Call (15 min)",
    mode: "Online",
    date: "",
    time: "",
    message: "",
  });

  function scrollToSection(id) {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function handleNavClick(id) {
    scrollToSection(id);
    setMenuOpen(false);
  }

  function handleProgramExplore(title) {
    setBooking((prev) => ({
      ...prev,
      program: programMap[title] || prev.program,
    }));
    handleNavClick("contact");
  }

  function updateBooking(field) {
    return (event) => {
      const value = event.target.value;
      setBooking((prev) => ({ ...prev, [field]: value }));
    };
  }

  function submitBooking(event) {
    event.preventDefault();
    const payload = {
      ...booking,
      createdAt: new Date().toISOString(),
    };
    const existing = JSON.parse(
      localStorage.getItem("holisticaBookings") || "[]"
    );
    localStorage.setItem(
      "holisticaBookings",
      JSON.stringify([payload, ...existing].slice(0, 25))
    );
    setBookingStatus("success");
    setTimeout(() => setBookingStatus("idle"), 5000);
    setBooking({
      parentName: "",
      phone: "",
      email: "",
      studentName: "",
      studentClass: "Class 1",
      program: "Holistic Assessment Call (15 min)",
      mode: "Online",
      date: "",
      time: "",
      message: "",
    });
  }

  return (
    <main className="h-site">
      <header className="h-header">
        <div className="h-logo-wrap">
          <img
            src="/holistica/logo-book-tree.svg"
            alt="Holistica Learning Hub"
            width="260"
            height="72"
          />
        </div>

        <nav className="h-nav" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.id}
              className={link.id === "home" ? "h-active" : ""}
              href={`#${link.id}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="h-actions">
          <button className="h-pill h-header-cta" onClick={() => handleNavClick("contact")}>
            Enroll / Book
          </button>
          <button
            className="h-mobile-toggle"
            type="button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <nav className={`h-mobile-dropdown ${menuOpen ? "open" : ""}`} aria-label="Mobile navigation">
        {navLinks.map((link) => (
          <button key={link.id} type="button" onClick={() => handleNavClick(link.id)}>
            {link.label}
          </button>
        ))}
      </nav>

      <div className="h-content">
        <section id="home" className="h-hero h-section">
          <p className="h-overline">Education for the Whole Child</p>
          <h1>Empowering Young Minds Through Holistic Learning</h1>
          <p>
            Nurturing students from class 1 to 12 with a unique blend of core
            academic excellence, creative extra-curricular programs, and focused
            personality development for a brighter future.
          </p>
          <div className="h-image-frame tall2">
            <img
              src="/images/hero/hero-classroom.jpg"
              alt="Students learning in class"
            />
          </div>
        </section>

        <section className="h-nurturing h-section">
          <div>
            <h2>NURTURING GROWTH</h2>
            <p>
              At Holistica Learning Hub, we provide a sanctuary for students from
              Class 1 to 12. Our mission is to balance academic excellence with
              deep-rooted personality development and extra-curricular passion. We
              believe education should be as unique as the student themselves.
            </p>
          </div>
          <div className="h-image-frame tall">
            <img
              src="/images/sections/section-group-learning.jpg"
              alt="Students in collaborative activity"
            />
          </div>
        </section>

        <section id="programs" className="h-programs h-section">
          <h2>HOLISTIC GROWTH PROGRAMS</h2>
          <div className="h-card-grid">
            {programs.map((program) => (
              <article key={program.title} className="h-card">
                <img src={program.image} alt={program.title} />
                <div className="h-card-body">
                  <h4>{program.title}</h4>
                  <p>{program.description}</p>
                  <button
                    className="h-small-pill"
                    onClick={() => handleProgramExplore(program.title)}
                  >
                    Explore More
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="h-cta h-section">
          <h2>CULTIVATING MINDFUL GROWTH FOR TOMORROW'S LEADERS</h2>
          <button
            className="h-white-pill"
            onClick={() => handleNavClick("contact")}
          >
            BOOK A FREE COUNSELLING SESSION
          </button>
        </section>

        <section className="h-intellectual h-section">
          <div className="h-image-frame">
            <img
              src="/images/sections/section-student-focus.jpg"
              alt="Classroom learning session"
            />
          </div>
          <div>
            <h2>NURTURING INTELLECTUAL WISDOM & CHARACTER</h2>
            <p>
              At Holistica Learning Hub, we integrate personality development with
              academic excellence for students in classes 1 to 12. Our curriculum
              encourages students to look beyond traditional boundaries, fostering
              a community where extracurricular growth is just as vital as
              classroom learning.
            </p>
            <ul>
              <li>Engaging personality development and social skill programs</li>
              <li>Diverse extracurricular subjects from arts to leadership</li>
              <li>Interactive online platforms for grade 1-12 curriculum</li>
              <li>
                Tailored learning paths focusing on individual student potential
              </li>
            </ul>
          </div>
        </section>

        <section id="contact" className="h-contact h-section">
          <div>
            <h2>GET IN TOUCH WITH HOLISTICA HUB</h2>
            <p>
              We are dedicated to nurturing the next generation through a holistic
              approach to learning. Whether you are inquiring about our grade 1-12
              curriculum, extra-curricular programs, or personality development
              workshops, our team is here to guide you.
            </p>
            <h3>EMAIL US</h3>
            <p>info@holisticaedu.com</p>
            <h3>VISIT OUR HUB</h3>
            <p>Vindhya Public School (in collaboration)</p>
            <p>Online Programs Available</p>
            <h3>WEBSITE</h3>
            <p>www.holisticaedu.com</p>
          </div>
          <div className="h-form">
            <div className="h-form-head">
              <h4>BOOK A SESSION</h4>
              <p>Share your details and we'll confirm a slot.</p>
              {bookingStatus === "success" ? (
                <div className="h-form-success">
                  Request sent. We'll contact you shortly.
                </div>
              ) : null}
            </div>

            <form onSubmit={submitBooking} className="h-form-grid">
              <label>
                <span>Parent / Guardian Name</span>
                <input
                  value={booking.parentName}
                  onChange={updateBooking("parentName")}
                  required
                  placeholder="Your name"
                />
              </label>
              <label>
                <span>Phone</span>
                <input
                  value={booking.phone}
                  onChange={updateBooking("phone")}
                  required
                  placeholder="+91 XXXXX XXXXX"
                />
              </label>
              <label>
                <span>Email</span>
                <input
                  value={booking.email}
                  onChange={updateBooking("email")}
                  type="email"
                  required
                  placeholder="you@email.com"
                />
              </label>
              <label>
                <span>Student Name</span>
                <input
                  value={booking.studentName}
                  onChange={updateBooking("studentName")}
                  placeholder="Student name"
                />
              </label>
              <label>
                <span>Class</span>
                <select
                  value={booking.studentClass}
                  onChange={updateBooking("studentClass")}
                >
                  {Array.from({ length: 12 }, (_, i) => `Class ${i + 1}`).map(
                    (c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    )
                  )}
                </select>
              </label>
              <label>
                <span>Program</span>
                <select
                  value={booking.program}
                  onChange={updateBooking("program")}
                >
                  <option>Holistic Assessment Call (15 min)</option>
                  <option>Online Program Orientation</option>
                  <option>Personality Development Workshop</option>
                  <option>Extra-curricular Trial Class</option>
                </select>
              </label>
              <label>
                <span>Mode</span>
                <select value={booking.mode} onChange={updateBooking("mode")}>
                  <option>Online</option>
                  <option>On-Campus</option>
                </select>
              </label>
              <label>
                <span>Preferred Date</span>
                <input
                  value={booking.date}
                  onChange={updateBooking("date")}
                  type="date"
                  required
                />
              </label>
              <label>
                <span>Preferred Time</span>
                <input
                  value={booking.time}
                  onChange={updateBooking("time")}
                  type="time"
                  required
                />
              </label>
              <label className="h-form-message">
                <span>Message (optional)</span>
                <textarea
                  value={booking.message}
                  onChange={updateBooking("message")}
                  rows={3}
                  placeholder="What are you looking for?"
                />
              </label>

              <button className="h-pill h-form-submit" type="submit">
                Submit Booking Request
              </button>
              <p className="h-form-note">
                Note: This demo stores requests in your browser (localStorage).
              </p>
            </form>
          </div>
        </section>

        <section className="h-gallery h-section" id="blog">
          <div className="h-gallery-grid">
            <img
              src="/images/gallery/gallery-circle-discussion.jpg"
              alt="Group circle activity"
            />
            <img src="/images/gallery/gallery-pottery.jpg" alt="Pottery class" />
            <img
              src="/images/gallery/gallery-group-activity.jpg"
              alt="Group activity"
            />
            <img
              src="/images/gallery/gallery-student-tablet.jpg"
              alt="Digital learning"
            />
            <img
              src="/images/gallery/gallery-meditation.jpg"
              alt="Outdoor mindfulness"
            />
          </div>
          <button
            className="h-pill discover"
            onClick={() => handleNavClick("programs")}
          >
            DISCOVER OUR PROGRAMS
          </button>
        </section>

        <footer className="h-footer">
          <img
            src="/holistica/logo-book-tree.svg"
            alt="Holistica Learning Hub"
            width="260"
            height="72"
          />
          <div className="h-socials" aria-label="social links">
            {socialLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
              >
                {item.short}
              </a>
            ))}
          </div>
          <p>© 2026 Holistica Learning Hub. All rights reserved.</p>
        </footer>
      </div>
    </main>
  );
}
