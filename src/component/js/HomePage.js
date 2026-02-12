import React from "react";
import "../css/Home.css"; // Import the CSS
const HomePage = () => {
  return (
    <div className="homepage">
      {/* Header */}
      <header className="header">
        <h1>Shree Genius IT Hub</h1>
        <p>Online Exam & Learning Platform</p>
      </header>

      {/* About Section */}
      <section className="about">
        <h2>About Our Exam Module</h2>
        <p>
          Our exam module is designed to provide students with a smooth and
          secure experience. It offers timed and monitored exams, instant
          results, and detailed performance reports to help you improve your
          skills. Practice tests are also available to help you prepare better.
        </p>
      </section>

      {/* Exam Info Section */}
      <section className="exam-info">
        <h2>Exam Information</h2>
        <ul>
          <li>Secure and monitored online exams.</li>
          <li>Timed exams to simulate real test conditions.</li>
          <li>Instant results with detailed performance analytics.</li>
          <li>Practice tests available for skill improvement.</li>
          <li>Easy access to exam schedules and notifications.</li>
        </ul>
      </section>

      {/* Footer */}
      <footer className="footer">
        © 2026 Shree Genius IT Hub. All rights reserved.
      </footer>
    </div>
  );
};

export default HomePage;
