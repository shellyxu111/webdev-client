"use client";

import { useEffect, useState } from "react";
import CourseCard from "./CourseCard";
import {
  emptyCourse,
  useCoursesStore,
  type Course,
} from "../store/coursesStore";
import { useAccountContext } from "../account/AccountContext";
import * as client from "../courses/client";
import * as enrollmentsClient from "../courses/enrollmentsClient";

export default function Dashboard() {
  const courses = useCoursesStore((state) => state.courses);
  const addCourse = useCoursesStore((state) => state.addCourse);
  const updateCourse = useCoursesStore((state) => state.updateCourse);
  const [course, setCourse] = useState<Course>(emptyCourse);
  const { currentUser } = useAccountContext();

  const setCourses = useCoursesStore((state) => state.setCourses);
  const deleteCourse = useCoursesStore((state) => state.deleteCourse);
  const [allCourses, setAllCourses] = useState<Course[]>([]);
  const [showAllCourses, setShowAllCourses] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const canManageCourses =
    currentUser?.role === "FACULTY" || currentUser?.role === "ADMIN";

  useEffect(() => {
    const load = async () => {
      try {
        if (currentUser) setCourses(await client.findMyCourses());
        if (!currentUser || showAllCourses) setAllCourses(await client.fetchAllCourses());
      } catch {
        setErrorMessage("Unable to load courses.");
      }
    };
    load();
  }, [currentUser, setCourses, showAllCourses]);

  const onAddCourse = async () => {
    const newCourse = await client.createCourse(course);
    addCourse(newCourse);
  };
  const onUpdateCourse = async () => {
    if (course._id === emptyCourse._id) return;
    const saved = await client.updateCourse(course);
    updateCourse(saved);
  };
  const onDeleteCourse = async (courseId: string) => {
    await client.deleteCourse(courseId);
    deleteCourse(courseId);
  };
  const changeEnrollment = async (courseId: string, enrolled: boolean) => {
    if (!currentUser) return;
    if (enrolled) await enrollmentsClient.unenrollFromCourse(currentUser._id, courseId);
    else await enrollmentsClient.enrollIntoCourse(currentUser._id, courseId);
    setCourses(await client.findMyCourses());
  };

  const visibleCourses = !currentUser || showAllCourses ? allCourses : courses;
  const isEnrolled = (courseId: string) => courses.some((c) => c._id === courseId);

  return (
    <div id="wd-dashboard">
      {errorMessage && <p role="alert" className="text-red-700">{errorMessage}</p>}
      <div className="flex items-center justify-between gap-2">
        <h1 id="wd-dashboard-title">Dashboard</h1>
        {currentUser && (
          <button
            type="button"
            id="wd-enrollments-toggle"
            aria-pressed={showAllCourses}
            className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
            onClick={() => setShowAllCourses(!showAllCourses)}
          >
            Enrollments
          </button>
        )}
      </div>
      <hr />
      {canManageCourses && !showAllCourses && (
        <>
          <h5 className="flex flex-wrap items-center gap-2">
            New Course
            <button
              type="button"
              id="wd-add-new-course-click"
              className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
              onClick={onAddCourse}
            >
              Add
            </button>
            <button
              type="button"
              id="wd-update-course-click"
              className="rounded bg-yellow-400 px-3 py-1.5 text-sm font-medium"
              onClick={onUpdateCourse}
            >
              Update
            </button>
          </h5>

        <input
          id="wd-course-name"
          aria-label="Course name"
          className="mb-2 mt-2 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
          value={course.name}
          onChange={(e) => setCourse({ ...course, name: e.target.value })}
        />

        <textarea
          id="wd-course-description"
          aria-label="Course description"
          className="mb-3 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
          rows={3}
          value={course.description}
          onChange={(e) => setCourse({ ...course, description: e.target.value })}
        />

        <input
          id="wd-course-number"
          aria-label="Course number"
          className="mb-2 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
          value={course.number}
          onChange={(e) => setCourse({ ...course, number: e.target.value })}
        />

        <input
          type="date"
          id="wd-course-start-date"
          aria-label="Course start date"
          className="mb-3 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
          value={course.startDate}
          onChange={(e) => setCourse({ ...course, startDate: e.target.value })}
        />
          <hr />
        </>
      )}

      <h2 id="wd-dashboard-published">
        Published Courses ({visibleCourses.length})
      </h2>
      <hr />
      <div
        id="wd-dashboard-courses"
        className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
      >
        {visibleCourses.map((c) => (
          <CourseCard
            key={c._id}
            course={c}
            onEdit={() => setCourse(c)}
            canManage={canManageCourses && !showAllCourses}
            onDelete={() => onDeleteCourse(c._id)}
            enrollmentAction={
              currentUser && showAllCourses ? (
                isEnrolled(c._id) ? (
                  <button
                    type="button"
                    id={`wd-your-unenroll-${c._id}`}
                    className="rounded bg-red-600 px-3 py-1.5 text-sm text-white"
                    onClick={() => changeEnrollment(c._id, true)}
                  >
                    Unenroll
                  </button>
                ) : (
                  <button
                    type="button"
                    id={`wd-your-enroll-${c._id}`}
                    className="rounded bg-green-600 px-3 py-1.5 text-sm text-white"
                    onClick={() => changeEnrollment(c._id, false)}
                  >
                    Enroll
                  </button>
                )
              ) : undefined
            }
          />
        ))}
      </div>
    </div>
  );
}
