
import React, { useState } from "react";
import "../styles/CareerRoadmap.css";

function CareerRoadmap() {
  const [selectedCareer, setSelectedCareer] = useState("Full Stack Developer");
  const [completedPhases, setCompletedPhases] = useState([0, 1]);

const handleComplete = (index) => {
  setCompletedPhases((prev) =>
    prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
  );
};

  const roadmap = [
    {
      phase: "01",
      title: "Programming Fundamentals",
      description: "Build a strong foundation in programming.",
      skills: ["Java", "Python", "OOP", "Problem Solving"],
      status: "Completed"
    },
    {
      phase: "02",
      title: "Frontend Development",
      description: "Learn how to create interactive websites.",
      skills: ["HTML", "CSS", "JavaScript", "React.js"],
      status: "Completed"
    },
    {
      phase: "03",
      title: "Backend Development",
      description: "Understand server-side development and databases.",
      skills: ["Node.js", "Express.js", "REST APIs", "MySQL"],
      status: "In Progress"
    },
    {
      phase: "04",
      title: "Advanced Development",
      description: "Learn professional development practices.",
      skills: ["Authentication", "Git & GitHub", "Deployment"],
      status: "Upcoming"
    },
    {
      phase: "05",
      title: "DSA & Interview Preparation",
      description: "Prepare for technical interviews.",
      skills: ["Data Structures", "Algorithms", "Coding Practice"],
      status: "Upcoming"
    }
  ];

  const totalPhases = roadmap.length;
  const completedCount = completedPhases.filter((i) => i >= 0 && i < totalPhases).length;
  const progressPercent = totalPhases ? Math.round((completedCount / totalPhases) * 100) : 0;
  const inProgressCount = completedCount < totalPhases ? 1 : 0;
  const upcomingCount = Math.max(0, totalPhases - completedCount - inProgressCount);

  return (
    <div className="career-roadmap-page">

      <div className="roadmap-header">
        <div>
          <h1>Career Roadmap</h1>
          <p>Plan your journey. Build your skills. Shape your future.</p>
        </div>
      </div>

      <div className="roadmap-overview">

        <div className="overview-card">
          <div className="overview-icon purple">
            <i className="fa-solid fa-chart-line"></i>
          </div>
          <div>
            <p>Overall Progress</p>
            <h2>{progressPercent}%</h2>
          </div>
        </div>

        <div className="overview-card">
          <div className="overview-icon green">
            <i className="fa-solid fa-circle-check"></i>
          </div>
          <div>
            <p>Completed Phases</p>
            <h2>{completedCount} / {totalPhases}</h2>
          </div>
        </div>

        <div className="overview-card">
          <div className="overview-icon blue">
            <i className="fa-solid fa-spinner"></i>
          </div>
          <div>
            <p>In Progress</p>
            <h2>{inProgressCount}</h2>
          </div>
        </div>

        <div className="overview-card">
          <div className="overview-icon orange">
            <i className="fa-solid fa-flag"></i>
          </div>
          <div>
            <p>Upcoming Phases</p>
            <h2>{upcomingCount}</h2>
          </div>
        </div>

      </div>


      <div className="career-selection">
        <div>
          <span className="section-label">YOUR CAREER PATH</span>
          <h2>{selectedCareer}</h2>
          <p>Follow your personalized learning journey.</p>
        </div>

        <select
          value={selectedCareer}
          onChange={(e) => setSelectedCareer(e.target.value)}
        >
          <option>Full Stack Developer</option>
          <option>Frontend Developer</option>
          <option>Backend Developer</option>
          <option>Data Scientist</option>
          <option>AI / ML Engineer</option>
          <option>Cybersecurity Engineer</option>
        </select>
      </div>

      <div className="roadmap-section">
        <div className="roadmap-section-heading">
          <div>
            <h2>Your Learning Journey</h2>
            <p>Follow each phase to reach your career goal.</p>
          </div>
          <span className="phase-count">5 PHASES</span>
        </div>

        
<div className="roadmap-timeline">
  {roadmap.map((item, index) => {
    const isCompleted = completedPhases.includes(index);
    const currentIndex = roadmap.findIndex(
      (_, i) => !completedPhases.includes(i)
    );

    const status = isCompleted
      ? "Completed"
      : index === currentIndex
      ? "In Progress"
      : "Upcoming";

    return (
      <div className="roadmap-item" key={item.phase}>

        <div className="timeline-marker">
          {isCompleted ? "✓" : item.phase}
        </div>

        <div className="roadmap-card">

          <div className="roadmap-card-top">
            <div>
              <span className="phase-number">
                PHASE {item.phase}
              </span>
              <h3>{item.title}</h3>
            </div>

            <span className={`roadmap-status ${
              isCompleted
                ? "completed"
                : status === "In Progress"
                ? "in-progress"
                : "upcoming"
            }`}>
              {status}
            </span>
          </div>

          <p className="phase-description">
            {item.description}
          </p>

          <div className="skill-tags">
            {item.skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>

          {status === "In Progress" && (
            <button
              type="button"
              className="complete-phase-btn"
              onClick={() => handleComplete(index)}
            >
              Mark as Completed ✓
            </button>
          )}
          {isCompleted && (
            <button
              type="button"
              className="complete-phase-btn"
              style={{ background: "rgba(255,255,255,0.08)" }}
              onClick={() => handleComplete(index)}
            >
              Undo Completion
            </button>
          )}

        </div>
      </div>
    );
  })}
</div>

      </div>

    </div>
  );
}

export default CareerRoadmap;

