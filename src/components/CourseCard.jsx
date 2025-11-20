import React from "react";

export default function CourseCard({ course }) {
  return (
    <article className="course-card">
      <img className="course-thumb" src={course.image} alt={course.title} />
      <div className="course-info">
        <h3>{course.title}</h3>
        <p className="course-author">{course.author}</p>
        <div className="course-meta">⭐ {course.rating} · {course.people}</div>
        <div className="course-price">{course.price}</div>
      </div>
    </article>
  );
}
