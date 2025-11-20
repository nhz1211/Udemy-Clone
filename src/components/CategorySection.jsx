import React from "react";
import { categoriesTabs, featuredCourses } from "../data/dummyData";
import CourseCard from "./CourseCard";

export default function CategorySection() {
  return (
    <section className="categories">
      <div className="categories-header">
        <h2>A broad selection of courses</h2>
        <p>Choose from hundreds of courses with new additions published every month</p>
      </div>

      <div className="tabs">
        {categoriesTabs.map((tab, idx) => (
          <button key={idx} className="tab">{tab}</button>
        ))}
      </div>

      <div className="courses-row">
        {featuredCourses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </section>
  );
}
