import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { apiFetch } from "../services/api";
import AppIcon, { CosmicIconBadge } from "../components/AppIcon";
import {
  getAcademicCourseById,
  getCodingNotesForCourse,
  getCompletedAcademicLessons,
} from "../data/studyLibrary";
import "../styles/CourseContent.css";
import "../styles/StudyNotes.css";

function CourseContent() {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const academicCourse = getAcademicCourseById(courseId);
  const [course, setCourse] = useState(academicCourse);
  const [lessons, setLessons] = useState(academicCourse ? academicCourse.lessons : []);
  const [completedAcademic, setCompletedAcademic] = useState(getCompletedAcademicLessons);
  const [loading, setLoading] = useState(!academicCourse);

  const iconList = ["book", "atom", "sparkles", "target", "trendUp", "database", "globe", "brain"];
  const variantList = ["violet", "cyan", "magenta", "emerald", "amber"];

  useEffect(() => {
    const foundAcademic = getAcademicCourseById(courseId);
    if (foundAcademic) {
      setCourse(foundAcademic);
      setLessons(foundAcademic.lessons);
      setCompletedAcademic(getCompletedAcademicLessons());
      setLoading(false);
      return;
    }

    setLoading(true);
    Promise.all([
      apiFetch("/api/courses").then((res) => (res.ok ? res.json() : [])),
      apiFetch(`/api/courses/${courseId}/lessons`).then((res) => (res.ok ? res.json() : [])),
    ])
      .then(([allCourses, lessonData]) => {
        const selectedCourse = Array.isArray(allCourses)
          ? allCourses.find((item) => item.course_id === Number(courseId))
          : null;
        setCourse(selectedCourse || null);
        setLessons(Array.isArray(lessonData) ? lessonData : []);
      })
      .catch((error) => console.log("Course load error:", error))
      .finally(() => setLoading(false));
  }, [courseId]);

  if (loading) {
    return <p className="course-loading">Loading course &amp; study notes...</p>;
  }

  if (!course) {
    return (
      <div className="course-content-page">
        <p className="no-lessons">Course not found.</p>
        <button type="button" className="course-back-button" onClick={() => navigate("/courses")}>
          ← Back to Courses
        </button>
      </div>
    );
  }

  const titleParts = course.course_name.split(" ");
  const codingNotes = !course.isAcademic ? getCodingNotesForCourse(course.course_name) : [];

  return (
    <div className="course-content-page">
      {/* COURSE BANNER */}
      <div className="course-banner">
        <div className="course-banner-icon">
          <CosmicIconBadge
            name={course.isAcademic ? course.icon : "code"}
            size={30}
            variant={course.isAcademic ? course.variant : "cyan"}
            animate="float"
          />
        </div>

        <div className="course-banner-divider"></div>

        <div className="course-banner-content">
          {course.isAcademic && (
            <span className="academic-tag">
              <AppIcon name="graduate" size={12} /> {course.category} · Full Notes
            </span>
          )}
          <h1>
            {titleParts[0]} <span>{titleParts.slice(1).join(" ")}</span>
          </h1>
          <p>{course.description}</p>
          <div className="banner-decoration">
            <span></span>
            <AppIcon name="sparkles" size={16} glow style={{ color: "#22d3ee" }} />
            <span></span>
          </div>
        </div>

        <button
          type="button"
          className="course-back-button"
          onClick={() => navigate(course.isAcademic ? "/courses" : "/learning")}
        >
          ← Back
        </button>
      </div>

      {/* LESSONS / CHAPTERS */}
      <div className="lessons-section">
        <h2 className="lessons-heading">
          <span></span>
          {course.isAcademic ? "Chapters & Study Notes" : "Lessons"}
        </h2>

        <div className="lessons-list">
          {lessons.length > 0 ? (
            lessons.map((lesson, index) => {
              const isDone =
                course.isAcademic && completedAcademic.includes(lesson.lesson_id);

              return (
                <div className="lesson-card" key={lesson.lesson_id}>
                  <div className="lesson-icon">
                    <CosmicIconBadge
                      name={isDone ? "checkCircle" : iconList[index % iconList.length]}
                      size={18}
                      variant={isDone ? "emerald" : variantList[index % variantList.length]}
                    />
                  </div>

                  <div className="lesson-info">
                    <h3>
                      {lesson.lesson_order}. {lesson.lesson_title}
                    </h3>
                    <p>{lesson.summary || lesson.lesson_content}</p>
                    {lesson.duration && (
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 5,
                          fontSize: 12,
                          color: "#67e8f9",
                          marginTop: 6,
                        }}
                      >
                        <AppIcon name="clock" size={12} /> {lesson.duration}
                        {isDone ? " · Completed" : ""}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    className="lesson-start-button"
                    onClick={() =>
                      navigate(`/course/${courseId}/lesson/${lesson.lesson_id}`)
                    }
                  >
                    <AppIcon name="book" size={15} />
                    {course.isAcademic ? "Read Notes" : "Start Lesson"}
                    <AppIcon name="arrowRight" size={15} />
                  </button>
                </div>
              );
            })
          ) : (
            <p className="no-lessons">No lessons available for this course yet.</p>
          )}
        </div>
      </div>

      {/* QUICK REVISION STUDY NOTES FOR EXISTING CODING COURSES */}
      {!course.isAcademic && codingNotes.length > 0 && (
        <div className="notes-panel-wrap" style={{ maxWidth: 1120, margin: "32px auto 0" }}>
          <h2 className="notes-section-title">
            <CosmicIconBadge name="sparkles" size={16} variant="cyan" animate="pulse" />
            Quick Revision Notes for {course.course_name}
          </h2>
          <div className="notes-grid">
            {codingNotes.map((note) => (
              <div className="notes-card" key={note.title}>
                <h3>
                  <AppIcon name="book" size={16} style={{ color: "#22d3ee" }} />
                  {note.title}
                </h3>
                <ul className="notes-points">
                  {note.keyPoints.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                {note.formulas?.length > 0 && (
                  <div className="notes-formulas-box">
                    <div className="notes-box-label">
                      <AppIcon name="code" size={13} /> Syntax / Key Snippet
                    </div>
                    {note.formulas.map((line) => (
                      <div className="notes-formula-line" key={line}>
                        {line}
                      </div>
                    ))}
                  </div>
                )}
                {note.examTip && (
                  <div className="notes-tip-box">
                    <AppIcon name="zap" size={15} style={{ color: "#fbbf24", marginTop: 2 }} />
                    <span>
                      <strong>Tip:</strong> {note.examTip}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default CourseContent;
