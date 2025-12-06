import { useState, useEffect } from "react";
import CourseCard from "./CourseCard";

export default function HomePage() {
  const [courses, setCourses] = useState([]);
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await fetch("http://localhost:4000");
      const data = await response.json();
      setCourses(data);
    } catch (error) {
      console.error("Error fetching courses:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-10">
      <div className="max-w-7xl pt-6 mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl text-center font-bold text-gray-900 dark:text-white mb-8">
          All Courses
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              {...course}
              setToastMessage={setToastMessage}
            />
          ))}
        </div>
      </div>
      {toastMessage && (
        <div className="fixed top-20 right-4 bg-indigo-600 text-white px-6 py-3 rounded-lg shadow-lg animate-fade-in">
          {toastMessage}
        </div>
      )}
    </div>
  );
}
