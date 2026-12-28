import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../services/api";
import AppIcon, { CosmicIconBadge } from "../components/AppIcon";
import {
  ACADEMIC_COURSES,
  getEnrolledAcademicIds,
  saveEnrolledAcademicIds,
} from "../data/studyLibrary";
import "../styles/Courses.css";
import "../styles/StudyNotes.css";

function Courses() {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [enrolledIds, setEnrolledIds] = useState([]);
  const [academicEnrolled, setAcademicEnrolled] = useState(getEnrolledAcademicIds);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [enrollingId, setEnrollingId] = useState(null);
  const [unenrollingId, setUnenrollingId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const getUserId = () => {
    try {
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      return user.user_id || user.id || null;
    } catch {
      return null;
    }
  };

  const userId = getUserId();

  const courseDetails = {
    "Java Programming": { icon: "code", variant: "violet" },
    Python: { icon: "brain", variant: "cyan" },
    "React.js": { icon: "atom", variant: "cyan", animate: "spin" },
    "HTML & CSS": { icon: "globe", variant: "amber" },
    "SQL & Database": { icon: "database", variant: "emerald" },
  };

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await apiFetch("/api/courses");
        if (response.ok) {
          const data = await response.json();
          setCourses(Array.isArray(data) ? data : []);
        } else {
          setCourses([]);
        }

        if (userId) {
          const enrolledResponse = await apiFetch(`/api/courses/enrolled/${userId}`);
          if (enrolledResponse.ok) {
            const enrolledData = await enrolledResponse.json();
            setEnrolledIds(
              Array.isArray(enrolledData)
                ? enrolledData.map((course) => Number(course.course_id))
                : []
            );
          }
        }
      } catch (err) {
        console.log("Courses Error:", err);
        setError("Some live courses could not load. Class 10–12 study courses are ready below.");
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, [userId]);

  const handleEnroll = async (course) => {
    if (course.isAcademic) {
      const next = [...new Set([...academicEnrolled, course.course_id])];
      setAcademicEnrolled(next);
      saveEnrolledAcademicIds(next);
      setMessage(`Enrolled in ${course.course_name}! Open its study notes anytime.`);
      setError("");
      return;
    }

    if (!userId) {
      setMessage("Please log in to enroll in a course.");
      return;
    }

    try {
      setEnrollingId(course.course_id);
      setMessage("");
      setError("");
      const response = await apiFetch("/api/courses/enroll", {
        method: "POST",
        body: JSON.stringify({
          user_id: Number(userId),
          course_id: Number(course.course_id),
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        if (response.status === 409) {
          setEnrolledIds((prev) => [...new Set([...prev, Number(course.course_id)])]);
          setMessage("You are already enrolled in this course.");
          return;
        }
        throw new Error(data.message || "Enrollment failed.");
      }

      setEnrolledIds((prev) => [...new Set([...prev, Number(course.course_id)])]);
      setMessage(`Enrolled in ${course.course_name}!`);
    } catch (err) {
      setError(err.message || "Unable to enroll right now.");
    } finally {
      setEnrollingId(null);
    }
  };

  const handleUnenroll = async (course) => {
    if (course.isAcademic) {
      const next = academicEnrolled.filter((id) => id !== course.course_id);
      setAcademicEnrolled(next);
      saveEnrolledAcademicIds(next);
      setMessage(`Removed ${course.course_name} from My Learning.`);
      return;
    }

    try {
      setUnenrollingId(course.course_id);
      setMessage("");
      setError("");
      const response = await apiFetch("/api/courses/unenroll", {
        method: "DELETE",
        body: JSON.stringify({
          userId: Number(userId),
          courseId: Number(course.course_id),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Unenroll failed.");
      }
      setEnrolledIds((prev) => prev.filter((id) => id !== Number(course.course_id)));
      setMessage("Unenrolled successfully.");
    } catch (err) {
      setError(err.message || "Unable to unenroll.");
    } finally {
      setUnenrollingId(null);
    }
  };

  const allCourses = [...courses, ...ACADEMIC_COURSES];

  const filteredCourses = allCourses.filter((course) => {
    const matchesSearch =
      !search.trim() ||
      course.course_name?.toLowerCase().includes(search.toLowerCase()) ||
      course.description?.toLowerCase().includes(search.toLowerCase()) ||
      course.category?.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      activeFilter === "All" ||
      (activeFilter === "Class 10–12" ? Boolean(course.isAcademic) : course.category === activeFilter);

    return matchesSearch && matchesCategory;
  });

  const categories = [
    "All",
    "Class 10–12",
    ...new Set(allCourses.map((course) => course.category).filter(Boolean)),
  ];

  return (
    <div className="courses-page">
      <div className="courses-header">
        <div>
          <span className="courses-eyebrow">
            <AppIcon name="sparkles" size={13} glow animate="pulse" style={{ color: "#22d3ee" }} />{" "}
            CODING &amp; CLASS 10–12 STUDY HUB
          </span>

          <h1>
            Explore <span>Courses &amp; Notes</span>
          </h1>

          <p>
            Learn programming skills or master Class 10th–12th subjects — Physics, Chemistry,
            Biology, Math, English, Economics &amp; History — with complete revision notes.
          </p>
        </div>

        <div className="courses-header-count">
          <span>{allCourses.length}</span>
          <small>Available Courses</small>
        </div>
      </div>

      <div className="courses-toolbar">
        <div className="courses-search">
          <AppIcon name="target" size={16} style={{ color: "#a78bfa" }} />
          <input
            type="text"
            placeholder="Search Physics, Chemistry, Biology, English, React..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="courses-filters">
        {categories.map((category) => (
          <button
            type="button"
            key={category}
            className={activeFilter === category ? "course-filter-active" : ""}
            onClick={() => setActiveFilter(category)}
          >
            {category === "All" ? "All Courses" : category}
          </button>
        ))}
      </div>

      {message && <div className="courses-message success-message">{message}</div>}
      {error && <div className="courses-message error-message">{error}</div>}

      {loading ? (
        <div className="courses-empty">Loading courses...</div>
      ) : (
        <div className="courses-grid">
          {filteredCourses.map((course) => {
            const detail = course.isAcademic
              ? { icon: course.icon, variant: course.variant }
              : courseDetails[course.course_name] || { icon: "book", variant: "violet" };

            const isEnrolled = course.isAcademic
              ? academicEnrolled.includes(course.course_id)
              : enrolledIds.includes(Number(course.course_id));

            return (
              <div className="explore-course-card" key={course.course_id}>
                <div className="explore-card-top">
                  <CosmicIconBadge
                    name={detail.icon}
                    size={20}
                    variant={detail.variant}
                    animate={detail.animate || ""}
                  />
                  <span className="explore-course-category">{course.category}</span>
                </div>

                {course.isAcademic && (
                  <span className="academic-tag">
                    <AppIcon name="graduate" size={12} /> Class 10–12 + Notes
                  </span>
                )}

                <h2>{course.course_name}</h2>
                <p className="explore-course-description">{course.description}</p>

                <div className="explore-course-meta">
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                    <AppIcon name="book" size={13} style={{ color: "#a78bfa" }} />{" "}
                    {course.total_lessons} Chapters
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                    <AppIcon name="clock" size={13} style={{ color: "#22d3ee" }} /> Notes Included
                  </span>
                </div>

                <div className="explore-card-footer" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <button
                    type="button"
                    className="course-notes-btn"
                    style={{ width: "100%" }}
                    onClick={() => navigate(`/course/${course.course_id}`)}
                  >
                    <AppIcon name="book" size={15} />
                    {course.isAcademic ? "Open Notes & Chapters" : "Open Lessons & Notes"}
                  </button>

                  {isEnrolled ? (
                    <div className="enrolled-actions">
                      <button type="button" className="explore-enrolled-button" disabled>
                        <AppIcon name="check" size={14} /> Enrolled
                      </button>
                      <button
                        type="button"
                        className="explore-enroll-button"
                        onClick={() => handleUnenroll(course)}
                        disabled={unenrollingId !== null || enrollingId !== null}
                      >
                        {unenrollingId === course.course_id ? "Removing..." : "Unenroll"}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      className="explore-enroll-button"
                      onClick={() => handleEnroll(course)}
                      disabled={enrollingId !== null || unenrollingId !== null}
                    >
                      {enrollingId === course.course_id ? "Enrolling..." : "Enroll Now →"}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Courses;
