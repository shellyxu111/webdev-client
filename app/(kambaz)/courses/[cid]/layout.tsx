"use client";

import { ReactNode, useEffect, useState } from "react";
import { redirect, useParams } from "next/navigation";
import { FaAlignJustify } from "react-icons/fa6";
import CourseNavigation from "./Navigation";
import Breadcrumb from "./Breadcrumb";
import type { Course } from "../../store/coursesStore";
import { useAccountContext } from "../../account/AccountContext";
import * as client from "../client";

export default function CoursesLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const { cid } = useParams();
  const courseId = typeof cid === "string" ? cid : "";
  const [courses, setCourses] = useState<Course[] | null>(null);
  const [showCourseNav, setShowCourseNav] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const { currentUser } = useAccountContext();

  useEffect(() => {
    const load = async () => {
      try {
        setCourses(currentUser ? await client.findMyCourses() : await client.fetchAllCourses());
      } catch {
        setErrorMessage("Unable to load this course.");
      }
    };
    load();
  }, [currentUser]);

  if (errorMessage) return <p role="alert">{errorMessage}</p>;
  if (!courses) return null;
  const course = courses.find((c) => c._id === courseId);
  if (!course) redirect("/dashboard");

  return (
    <div id="wd-courses">
      <h2 className="text-2xl font-semibold text-red-600">
        <FaAlignJustify
          className="me-4 mb-1 inline cursor-pointer text-xl"
          onClick={() => setShowCourseNav(!showCourseNav)}
          title="Toggle course navigation"
        />
        <Breadcrumb course={course} />
        {course && (
          <span className="ms-2 text-base font-normal text-neutral-500">
            ({course._id})
          </span>
        )}
      </h2>
      <hr className="my-3" />
      <div className="flex gap-4">
        {showCourseNav ? (
          <div className="hidden w-[140px] shrink-0 md:block">
            <CourseNavigation cid={courseId} />
          </div>
        ) : null}
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
