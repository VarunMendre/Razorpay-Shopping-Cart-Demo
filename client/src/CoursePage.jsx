import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { ArrowLeft, PlayCircle, CheckCircle, Clock, Award } from "lucide-react";

export default function CoursePage() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCourse();
  }, [courseId]);

  const fetchCourse = async () => {
    try {
      const response = await fetch("http://localhost:4000");
      const courses = await response.json();
      const foundCourse = courses.find((c) => c.id === courseId);
      setCourse(foundCourse);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching course:", error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-gray-600 dark:text-gray-400 text-xl">Loading...</div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Course not found
          </h2>
          <button
            onClick={() => navigate("/")}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  // Sample course content
  const modules = [
    {
      id: 1,
      title: "Introduction & Setup",
      lessons: [
        { id: 1, title: "Welcome to the Course", duration: "5:30", completed: true },
        { id: 2, title: "Installing Required Tools", duration: "12:45", completed: true },
        { id: 3, title: "Project Setup", duration: "8:20", completed: false },
      ],
    },
    {
      id: 2,
      title: "Core Concepts",
      lessons: [
        { id: 4, title: "Understanding the Basics", duration: "15:30", completed: false },
        { id: 5, title: "Advanced Techniques", duration: "22:15", completed: false },
        { id: 6, title: "Best Practices", duration: "18:40", completed: false },
      ],
    },
    {
      id: 3,
      title: "Building Projects",
      lessons: [
        { id: 7, title: "Project 1: Getting Started", duration: "25:10", completed: false },
        { id: 8, title: "Project 2: Intermediate", duration: "32:45", completed: false },
        { id: 9, title: "Project 3: Advanced", duration: "45:20", completed: false },
      ],
    },
  ];

  const totalLessons = modules.reduce((sum, m) => sum + m.lessons.length, 0);
  const completedLessons = modules.reduce(
    (sum, m) => sum + m.lessons.filter((l) => l.completed).length,
    0
  );
  const progress = Math.round((completedLessons / totalLessons) * 100);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-10">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-white/90 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Back to Courses</span>
          </button>

          <div className="flex flex-col md:flex-row gap-8 items-start">
            <img
              src={course.image}
              alt={course.name}
              className="w-64 h-40 object-cover rounded-lg shadow-xl"
            />
            <div className="flex-1">
              <h1 className="text-4xl font-bold mb-4">{course.name}</h1>
              <p className="text-white/90 text-lg mb-6">
                Master the fundamentals and advanced concepts with hands-on projects
              </p>
              
              <div className="flex flex-wrap gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <Clock size={18} />
                  <span>12 hours total</span>
                </div>
                <div className="flex items-center gap-2">
                  <PlayCircle size={18} />
                  <span>{totalLessons} lessons</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award size={18} />
                  <span>Certificate included</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Your Progress
            </span>
            <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
              {progress}%
            </span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div
              className="bg-indigo-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Course Content
        </h2>

        <div className="space-y-4">
          {modules.map((module) => (
            <div
              key={module.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden border border-gray-200 dark:border-gray-700"
            >
              {/* Module Header */}
              <div className="bg-gray-50 dark:bg-gray-700/50 px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Module {module.id}: {module.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {module.lessons.length} lessons
                </p>
              </div>

              {/* Lessons */}
              <div className="divide-y divide-gray-200 dark:divide-gray-700">
                {module.lessons.map((lesson) => (
                  <div
                    key={lesson.id}
                    className="px-6 py-4 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        {lesson.completed ? (
                          <CheckCircle
                            size={20}
                            className="text-green-600 dark:text-green-400"
                          />
                        ) : (
                          <PlayCircle
                            size={20}
                            className="text-gray-400 dark:text-gray-500"
                          />
                        )}
                        <div>
                          <h4 className="font-medium text-gray-900 dark:text-white">
                            {lesson.title}
                          </h4>
                          {lesson.completed && (
                            <span className="text-xs text-green-600 dark:text-green-400">
                              Completed
                            </span>
                          )}
                        </div>
                      </div>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {lesson.duration}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Completion Message */}
        {progress === 100 && (
          <div className="mt-8 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border border-green-200 dark:border-green-800 rounded-xl p-6 text-center">
            <Award size={48} className="mx-auto text-green-600 dark:text-green-400 mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Congratulations! 🎉
            </h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              You've completed this course. Download your certificate below.
            </p>
            <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
              Download Certificate
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
