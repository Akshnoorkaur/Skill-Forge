import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { apiFetch } from "../services/api";
import AppIcon, { CosmicIconBadge } from "../components/AppIcon";
import {
  getAcademicCourseById,
  getCodingNotesForCourse,
  getCompletedAcademicLessons,
  markAcademicLessonDone,
} from "../data/studyLibrary";
import "../styles/LessonPage.css";
import "../styles/StudyNotes.css";

function LessonPage() {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();

  const academicCourse = getAcademicCourseById(courseId);
  const [courseName, setCourseName] = useState(academicCourse?.course_name || "");
  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [completed, setCompleted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setMessage("");
    setCopied(false);

    if (academicCourse) {
      const found = academicCourse.lessons.find(
        (item) => String(item.lesson_id) === String(lessonId)
      );
      setCourseName(academicCourse.course_name);
      setLesson(found || null);
      setCompleted(found ? getCompletedAcademicLessons().includes(found.lesson_id) : false);
      setLoading(false);
      return;
    }

    setLoading(true);
    Promise.all([
      apiFetch("/api/courses").then((r) => (r.ok ? r.json() : [])),
      apiFetch(`/api/courses/${courseId}/lessons`).then((r) => (r.ok ? r.json() : [])),
    ])
      .then(([courses, data]) => {
        const matched = Array.isArray(courses)
          ? courses.find((c) => Number(c.course_id) === Number(courseId))
          : null;
        if (matched) setCourseName(matched.course_name);

        const selectedLesson = Array.isArray(data)
          ? data.find((item) => item.lesson_id === Number(lessonId))
          : null;
        setLesson(selectedLesson || null);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, [courseId, lessonId, academicCourse]);

  const handleCompleteLesson = async () => {
    if (academicCourse && lesson) {
      markAcademicLessonDone(lesson.lesson_id);
      setCompleted(true);
      setMessage("Chapter marked complete! Keep up the cosmic momentum.");
      return;
    }

    try {
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      const userId = user?.user_id || user?.id;
      if (!userId) {
        setMessage("Please login again.");
        return;
      }

      setSaving(true);
      setMessage("");

      const response = await apiFetch("/api/courses/complete-lesson", {
        method: "POST",
        body: JSON.stringify({
          userId: userId,
          courseId: Number(courseId),
          lessonId: Number(lessonId),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      setCompleted(true);
      setMessage("Lesson completed successfully!");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSaving(false);
    }
  };

  const handleCopyNotes = async () => {
    if (!lesson) return;
    const text = academicCourse
      ? [
          `${courseName} — ${lesson.lesson_title}`,
          "",
          lesson.summary,
          "",
          "Key Concepts:",
          ...(lesson.keyPoints || []).map((p) => `- ${p}`),
          "",
          "Formulas / Key Rules:",
          ...(lesson.formulas || []),
          "",
          lesson.example ? `Solved Example: ${lesson.example.problem}\nSolution: ${lesson.example.solution}` : "",
          lesson.examTip ? `Exam Tip: ${lesson.examTip}` : "",
        ].join("\n")
      : `${lesson.lesson_title}\n\n${lesson.lesson_content || ""}`;

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  if (loading) return <p style={{ padding: 24 }}>Loading lesson notes...</p>;
  if (!lesson) return <p style={{ padding: 24 }}>Lesson not found.</p>;

  const nextAcademicLesson = academicCourse
    ? academicCourse.lessons.find((l) => l.lesson_order === lesson.lesson_order + 1)
    : null;
  const extraCodingNotes = !academicCourse ? getCodingNotesForCourse(courseName) : [];

  return (
    <div className="lesson-page">
      <button
        type="button"
        className="lesson-back-btn"
        onClick={() => navigate(`/course/${courseId}`)}
      >
        ← Back to {academicCourse ? "Chapters" : "Lessons"}
      </button>

      <div className="lesson-content-card">
        <div className="notes-header-badges">
          <span className="notes-pill">
            <AppIcon name={academicCourse ? "graduate" : "code"} size={13} />
            {courseName || "Course Notes"}
          </span>
          {lesson.duration && (
            <span className="notes-pill cyan">
              <AppIcon name="clock" size={13} /> {lesson.duration}
            </span>
          )}
        </div>

        <h1>
          {lesson.lesson_order}. {lesson.lesson_title}
        </h1>

        <div className="lesson-divider"></div>

        {academicCourse ? (
          <div>
            <p className="lesson-text" style={{ marginBottom: 18 }}>
              {lesson.summary}
            </p>

            <h3 className="cosmic-heading-row" style={{ color: "#c4b5fd", marginBottom: 10 }}>
              <CosmicIconBadge name="sparkles" size={15} variant="violet" /> Key Concepts &amp; Notes
            </h3>
            <ul className="notes-points">
              {lesson.keyPoints.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>

            {lesson.formulas?.length > 0 && (
              <div className="notes-formulas-box">
                <div className="notes-box-label">
                  <AppIcon name="bolt" size={13} /> Key Formulas &amp; Quick Reference
                </div>
                {lesson.formulas.map((f) => (
                  <div className="notes-formula-line" key={f}>
                    {f}
                  </div>
                ))}
              </div>
            )}

            {lesson.example && (
              <div className="notes-example-box">
                <div className="notes-box-label" style={{ color: "#c4b5fd" }}>
                  <AppIcon name="target" size={13} /> Solved Example
                </div>
                <p style={{ margin: "0 0 8px" }}>
                  <strong>Question:</strong> {lesson.example.problem}
                </p>
                <p style={{ margin: 0 }}>
                  <strong>Solution:</strong> {lesson.example.solution}
                </p>
              </div>
            )}

            {lesson.examTip && (
              <div className="notes-tip-box">
                <AppIcon name="flame" size={16} style={{ color: "#fbbf24", marginTop: 2 }} />
                <span>
                  <strong>Board Exam Tip:</strong> {lesson.examTip}
                </span>
              </div>
            )}
          </div>
        ) : (
          <div>
            <div className="lesson-text">{lesson.lesson_content}</div>

            {extraCodingNotes.length > 0 && (
              <div className="notes-panel-wrap">
                <h3 className="notes-section-title" style={{ fontSize: 17 }}>
                  <CosmicIconBadge name="book" size={15} variant="cyan" /> Quick Revision Notes
                </h3>
                <div className="notes-grid">
                  {extraCodingNotes.map((note) => (
                    <div className="notes-card" key={note.title}>
                      <h3>{note.title}</h3>
                      <ul className="notes-points">
                        {note.keyPoints.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                      {note.formulas?.length > 0 && (
                        <div className="notes-formulas-box">
                          {note.formulas.map((f) => (
                            <div className="notes-formula-line" key={f}>
                              {f}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <div className="notes-actions-bar">
          <button
            type="button"
            className="complete-lesson-btn"
            style={{ marginTop: 0 }}
            onClick={handleCompleteLesson}
            disabled={completed || saving}
          >
            {completed
              ? "✓ Completed"
              : saving
              ? "Saving..."
              : "✓ Mark as Completed"}
          </button>

          <button type="button" className="notes-secondary-btn" onClick={handleCopyNotes}>
            <AppIcon name="book" size={15} />
            {copied ? "Copied!" : "Copy Notes"}
          </button>

          {nextAcademicLesson && (
            <button
              type="button"
              className="notes-secondary-btn"
              onClick={() =>
                navigate(`/course/${courseId}/lesson/${nextAcademicLesson.lesson_id}`)
              }
            >
              Next Chapter <AppIcon name="arrowRight" size={15} />
            </button>
          )}
        </div>

        {message && <p className="completion-message">{message}</p>}
      </div>
    </div>
  );
}

export default LessonPage;
