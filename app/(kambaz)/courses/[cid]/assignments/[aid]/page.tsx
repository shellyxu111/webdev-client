"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState, type SubmitEvent } from "react";
import * as client from "../../../client";
import { useAssignmentsStore } from "../../../../store/assignmentsStore";
import { useAccountContext } from "../../../../account/AccountContext";

export default function AssignmentEditor() {
  const { cid, aid } = useParams<{ cid: string; aid: string }>();
  const router = useRouter();
  const isNew = aid === "new";
  const listHref = `/courses/${cid}/assignments`;
  const { currentUser } = useAccountContext();
  const canManageAssignments =
    !currentUser || currentUser.role === "FACULTY" || currentUser.role === "ADMIN";

  const addAssignment = useAssignmentsStore((state) => state.addAssignment);
  const updateAssignment = useAssignmentsStore(
    (state) => state.updateAssignment,
  );
  const assignment = useAssignmentsStore((state) =>
    state.assignments.find((item) => item._id === aid && item.course === cid),
  );

  const setAssignments = useAssignmentsStore((state) => state.setAssignments);
  const [loadedCourse, setLoadedCourse] = useState("");
  useEffect(() => {
    if (isNew) return;
    const load = async () => {
      setAssignments(await client.findAssignmentsForCourse(cid));
      setLoadedCourse(cid);
    };
    load();
  }, [cid, isNew, setAssignments]);

  async function saveAssignment(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canManageAssignments) return;

    const fields = new FormData(event.currentTarget);
    const title = String(fields.get("title") ?? "").trim();
    if (!title) return;

    const changes = {
      title,
      description: String(fields.get("description") ?? ""),
      points: Number(fields.get("points") ?? 0),
      due: String(fields.get("due") ?? ""),
      available: String(fields.get("available") ?? ""),
      until: String(fields.get("until") ?? ""),
    };

    if (isNew) {
      const created = await client.createAssignmentForCourse(cid, changes);
      addAssignment(created);
    } else if (assignment) {
      const saved = await client.updateAssignment({ ...assignment, ...changes });
      updateAssignment(saved);
    } else {
      return;
    }

    router.push(listHref);
  }

  if (!isNew && loadedCourse !== cid) return null;
  if (!isNew && !assignment) return <p>Assignment not found.</p>;

  return (
    <form
      key={`${cid}/${aid}`}
      id="wd-assignments-editor"
      className="w-full max-w-3xl"
      onSubmit={saveAssignment}
    >
      <fieldset disabled={!canManageAssignments} className="m-0 min-w-0 border-0 p-0">
      <div className="mb-4">
        <label htmlFor="wd-name" className="mb-2 block text-sm font-medium">
          Assignment Name
        </label>
        <input
          id="wd-name"
          name="title"
          defaultValue={assignment?.title ?? ""}
          required
          className="w-full rounded border border-neutral-300 bg-white px-3 py-2"
        />
        <p id="wd-assignment-id" className="mt-2 text-sm text-neutral-600">
          Assignment id: {aid}
        </p>
      </div>

      <div className="mb-4">
        <label
          htmlFor="wd-description"
          className="mb-2 block text-sm font-medium"
        >
          Description
        </label>
        <textarea
          id="wd-description"
          name="description"
          rows={10}
          defaultValue={assignment?.description ?? ""}
          className="w-full rounded border border-neutral-300 bg-white px-3 py-2"
        />
      </div>

      <div className="mb-4 grid items-center gap-2 md:grid-cols-[160px_1fr]">
        <label
          htmlFor="wd-points"
          className="text-sm font-medium md:text-right"
        >
          Points
        </label>
        <input
          id="wd-points"
          name="points"
          type="number"
          defaultValue={assignment?.points ?? 100}
          className="w-full rounded border border-neutral-300 bg-white px-3 py-2"
        />
      </div>

      <div className="mb-4 grid items-center gap-2 md:grid-cols-[160px_1fr]">
        <label htmlFor="wd-group" className="text-sm font-medium md:text-right">
          Assignment Group
        </label>
        <select
          id="wd-group"
          defaultValue="ASSIGNMENTS"
          className="w-full rounded border border-neutral-300 bg-white px-3 py-2"
        >
          <option value="ASSIGNMENTS">ASSIGNMENTS</option>
          <option value="QUIZZES">QUIZZES</option>
          <option value="EXAMS">EXAMS</option>
          <option value="PROJECT">PROJECT</option>
        </select>
      </div>

      <div className="mb-4 grid items-center gap-2 md:grid-cols-[160px_1fr]">
        <label
          htmlFor="wd-display-grade-as"
          className="text-sm font-medium md:text-right"
        >
          Display Grade as
        </label>
        <select
          id="wd-display-grade-as"
          defaultValue="PERCENTAGE"
          className="w-full rounded border border-neutral-300 bg-white px-3 py-2"
        >
          <option value="PERCENTAGE">Percentage</option>
          <option value="POINTS">Points</option>
          <option value="LETTER">Letter Grade</option>
        </select>
      </div>

      <div className="mb-4 grid items-start gap-2 md:grid-cols-[160px_1fr]">
        <label
          htmlFor="wd-submission-type"
          className="pt-2 text-sm font-medium md:text-right"
        >
          Submission Type
        </label>

        <div className="rounded border border-neutral-300 p-4">
          <select
            id="wd-submission-type"
            defaultValue="ONLINE"
            className="mb-4 w-full rounded border border-neutral-300 bg-white px-3 py-2"
          >
            <option value="ONLINE">Online</option>
            <option value="ON_PAPER">On Paper</option>
            <option value="NO_SUBMISSION">No Submission</option>
          </select>

          <h3 className="mb-3 text-sm font-semibold">Online Entry Options</h3>

          <div className="space-y-4">
            <label
              htmlFor="wd-text-entry"
              className="flex items-center gap-2 text-sm"
            >
              <input type="checkbox" name="check-entry" id="wd-text-entry" />
              Text Entry
            </label>

            <label
              htmlFor="wd-website-url"
              className="flex items-center gap-2 text-sm"
            >
              <input
                type="checkbox"
                name="check-entry"
                id="wd-website-url"
                defaultChecked
              />
              Website URL
            </label>

            <label
              htmlFor="wd-media-recordings"
              className="flex items-center gap-2 text-sm"
            >
              <input
                type="checkbox"
                name="check-entry"
                id="wd-media-recordings"
              />
              Media Recordings
            </label>

            <label
              htmlFor="wd-student-annotation"
              className="flex items-center gap-2 text-sm"
            >
              <input
                type="checkbox"
                name="check-entry"
                id="wd-student-annotation"
              />
              Student Annotation
            </label>

            <label
              htmlFor="wd-file-upload"
              className="flex items-center gap-2 text-sm"
            >
              <input type="checkbox" name="check-entry" id="wd-file-upload" />
              File Uploads
            </label>
          </div>
        </div>
      </div>

      <div className="mb-4 grid items-start gap-2 md:grid-cols-[160px_1fr]">
        <div className="pt-2 text-sm font-medium md:text-right">Assign</div>

        <div className="rounded border border-neutral-300 p-4">
          <div className="mb-4">
            <div id="wd-assign-to-label" className="mb-2 text-sm font-semibold">
              Assign to
            </div>

            <div
              id="wd-assign-to"
              aria-labelledby="wd-assign-to-label"
              className="w-full rounded border border-neutral-300 bg-white p-2"
            >
              <span className="inline-flex items-center gap-6 rounded bg-neutral-100 px-3 py-1 text-sm">
                Everyone
                <button
                  type="button"
                  aria-label="Remove Everyone"
                  className="text-lg leading-none text-neutral-500 hover:text-neutral-900"
                >
                  ×
                </button>
              </span>
            </div>
          </div>

          <div className="mb-4">
            <label
              htmlFor="wd-due-date"
              className="mb-2 block text-sm font-semibold"
            >
              Due
            </label>
            <input
              type="datetime-local"
              id="wd-due-date"
              name="due"
              defaultValue={
                assignment?.due && !assignment.due.includes("T")
                  ? `${assignment.due}T23:59`
                  : (assignment?.due ?? "")
              }
              className="w-full rounded border border-neutral-300 bg-white px-3 py-2"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="wd-available-from"
                className="mb-2 block text-sm font-semibold"
              >
                Available from
              </label>
              <input
                type="datetime-local"
                id="wd-available-from"
                name="available"
                defaultValue={
                  assignment?.available && !assignment.available.includes("T")
                    ? `${assignment.available}T00:00`
                    : (assignment?.available ?? "")
                }
                className="w-full rounded border border-neutral-300 bg-white px-3 py-2"
              />
            </div>

            <div>
              <label
                htmlFor="wd-available-until"
                className="mb-2 block text-sm font-semibold"
              >
                Until
              </label>
              <input
                type="datetime-local"
                id="wd-available-until"
                name="until"
                defaultValue={assignment?.until ?? ""}
                className="w-full rounded border border-neutral-300 bg-white px-3 py-2"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <label
          htmlFor="wd-ai-editor-notes"
          className="mb-2 block text-sm font-medium"
        >
          Sample notes
        </label>
        <textarea
          id="wd-ai-editor-notes"
          rows={4}
          placeholder="Sample notes for this assignment."
          className="w-full rounded border border-neutral-300 bg-white px-3 py-2"
        />
      </div>

      <hr className="my-6 border-neutral-200" />

      <div className="flex justify-end gap-2">
        <Link
          href={`/courses/${cid}/assignments`}
          id="wd-cancel"
          className="rounded border border-neutral-300 bg-neutral-100 px-4 py-2 text-sm text-neutral-900 no-underline hover:bg-neutral-200"
        >
          Cancel
        </Link>
        {canManageAssignments && <button
          type="submit"
          id="wd-save"
          className="rounded bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
        >
          Save
        </button>}
      </div>
      </fieldset>
    </form>
  );
}
