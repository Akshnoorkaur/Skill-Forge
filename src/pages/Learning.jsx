
import { useState, useEffect } from "react";
import { apiFetch } from "../services/api";
import AppIcon from "../components/AppIcon";
import {
  ACADEMIC_COURSES,
  getEnrolledAcademicIds,
  getCompletedAcademicLessons,
} from "../data/studyLibrary";
import "../styles/Learning.css";
import { useNavigate } from "react-router-dom";

function Learning() {

  const [activeFilter, setActiveFilter] = useState("All");
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Additional UI details for each course
  const courseDetails = {
    "Java Programming": {
      progress: 45,
      icon: <AppIcon name="code" size={20} />,
      color: "java"
    },
    "Python": {
      progress: 30,
      icon: <AppIcon name="brain" size={20} />,
      color: "python"
    },
    "React.js": {
      progress: 0,
      icon: <AppIcon name="atom" size={20} animate="spin" />,
      color: "react"
    },
    "HTML & CSS": {
      progress: 100,
      icon: <AppIcon name="globe" size={20} />,
      color: "html"
    },
    "SQL & Database": {
      progress: 0,
      icon: <AppIcon name="database" size={20} />,
      color: "sql"
    }
  };

  // FETCH COURSES FROM MYSQL BACKEND

useEffect(() => {

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.user_id;

  if (!userId) {
    setError("User not found. Please login again.");
    setLoading(false);
    return;
  }

  apiFetch(`/api/courses/enrolled/${userId}`)

    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to fetch courses");
      }
      return response.json();
    })

    .then((data) => {
      const updatedCourses = data.map((course) => {

        const details = courseDetails[course.course_name] || {
          progress: 0,
          icon: <AppIcon name="book" size={20} />,
          color: "java"
        };

        return {
          id: course.course_id,
          name: course.course_name,
          category: course.category,
          description: course.description,
          lessons: course.total_lessons,
          progress: course.progress ?? 0,
          icon: details.icon,
          color: details.color
        };
      });

      const academicIds = getEnrolledAcademicIds();
      const completedAcademic = getCompletedAcademicLessons();
      const academicEnrolled = ACADEMIC_COURSES.filter((c) =>
        academicIds.includes(c.course_id)
      ).map((c) => {
        const doneCount = c.lessons.filter((l) =>
          completedAcademic.includes(l.lesson_id)
        ).length;
        const pct = c.lessons.length
          ? Math.round((doneCount / c.lessons.length) * 100)
          : 0;
        return {
          id: c.course_id,
          name: c.course_name,
          category: c.category,
          description: c.description,
          lessons: c.total_lessons,
          progress: pct,
          icon: <AppIcon name={c.icon} size={20} />,
          color: c.variant === "cyan" ? "react" : c.variant === "emerald" ? "sql" : "java"
        };
      });

      setCourses([...updatedCourses, ...academicEnrolled]);
      setLoading(false);
    })

    .catch((error) => {
      console.log("Courses API Error:", error);
      setError("Unable to load courses. Please try again.");
      setLoading(false);
    });

}, []);


  // FILTER COURSES
  const filteredCourses = courses.filter((course) => {

    if (activeFilter === "All") return true;

    if (activeFilter === "In Progress") {
      return course.progress > 0 && course.progress < 100;
    }

    if (activeFilter === "Completed") {
      return course.progress === 100;
    }

    if (activeFilter === "Not Started") {
      return course.progress === 0;
    }

    return true;

  });

  return (

    <div className="learning-page">

      {/* PAGE HEADING */}

      <div className="learning-header">
        <h1>My Learning</h1>
        <p>Continue your learning journey and build your skills.</p>
      </div>

      {/* FILTER BUTTONS */}

      <div className="learning-filters">

        {["All", "In Progress", "Completed", "Not Started"].map(
          (filter) => (

            <button
              key={filter}
              className={activeFilter === filter ? "filter-active" : ""}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>

          )
        )}

      </div>

      {/* LOADING */}

      {loading && (
        <div className="learning-empty">
          Loading courses...
        </div>
      )}

      {/* ERROR */}

      {error && (
        <div className="learning-empty">
          {error}
        </div>
      )}

      {/* COURSE LIST */}

      {!loading && !error && (

        <div className="learning-course-list">

          {filteredCourses.map((course) => (

            <div className="learning-course-card" key={course.id}>

              <div className={`learning-course-icon ${course.color}`}>
                {course.icon}
              </div>

              <div className="learning-course-info">

                <span className="learning-category">
                  {course.category}
                </span>

                <h2>{course.name}</h2>

                <p>{course.description}</p>

                <div className="learning-progress-details">

                  <span>◉ &nbsp;{course.lessons} lessons</span>

                  <span className={
                    course.progress === 100
                      ? "completed-text"
                      : ""
                  }>
                    {course.progress === 100
                      ? "Completed"
                      : course.progress === 0
                      ? "Not Started"
                      : "In Progress"}
                  </span>

                </div>

                <div className="learning-progress-track">

                  <div
                    className="learning-progress-fill"
                    style={{ width: `${course.progress}%` }}
                  ></div>

                </div>

              </div>

              <div className="learning-course-action">

                <span className="learning-percentage">
                  {course.progress}%
                </span>

                {course.progress === 100 ? (

                  <button className="completed-button" disabled>
                    ✓ Completed
                  </button>

                ) : (

                 <button
                className="learning-action-button"
                onClick={() => navigate(`/course/${course.id}`)}
                >
                {course.progress === 0 ? "Start" : "Continue"} →
                </button>
                )}

              </div>

            </div>

          ))}

          {filteredCourses.length === 0 && (
            <div className="learning-empty">
              No courses found in this category.
            </div>
          )}

        </div>

      )}

    </div>

  );

}

export default Learning;


