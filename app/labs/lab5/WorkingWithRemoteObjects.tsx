"use client";

import { useState } from "react";

export default function WorkingWithRemoteObjects() {
  const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
  const [assignment, setAssignment] = useState({
    id: 1, title: "NodeJS Assignment",
    description: "Create a NodeJS server with ExpressJS",
    due: "2021-10-10", completed: false, score: 0,
  });
  const ASSIGNMENT_API_URL = `${HTTP_SERVER}/lab5/assignment`;
  const MODULE_API = `${HTTP_SERVER}/lab5/module`;
  const [module, setModule] = useState({
    id: "M101",
    name: "Introduction to Node.js",
    description: "Learn Express HTTP routes",
    course: "RS101",
  });

  return (
    <section className="space-y-2">
      <h3>Working With Objects</h3>
      <h4>Retrieving Objects</h4>
      <a id="wd-retrieve-assignments"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        href={ASSIGNMENT_API_URL}>Get Assignment</a>

      <h4>Retrieving Properties</h4>
      <a id="wd-retrieve-assignment-title" href={`${ASSIGNMENT_API_URL}/title`}>Get Title</a>

      <h4>Modifying Properties</h4>
      <p>
        <input id="wd-assignment-title" aria-label="Assignment title" value={assignment.title}
          onChange={(e) => setAssignment({ ...assignment, title: e.target.value })} />
        <a id="wd-update-assignment-title" href={`${ASSIGNMENT_API_URL}/title/${encodeURIComponent(assignment.title)}`}>
          Update Title
        </a>
      </p>
      <p>
        <input id="wd-your-assignment-score" aria-label="Score" type="number" value={assignment.score}
          onChange={(e) => setAssignment({ ...assignment, score: Number(e.target.value) })} />
        <a id="wd-your-update-assignment-score" href={`${ASSIGNMENT_API_URL}/score/${assignment.score}`}>Update Score</a>
      </p>
      <p>
        <input id="wd-your-assignment-completed" aria-label="Completed" type="checkbox" checked={assignment.completed}
          onChange={(e) => setAssignment({ ...assignment, completed: e.target.checked })} />
        <a id="wd-your-update-assignment-completed" href={`${ASSIGNMENT_API_URL}/completed/${assignment.completed}`}>Update Completed</a>
      </p>

      <h4>Module (On Your Own)</h4>
      <div className="flex gap-3">
        <a id="wd-your-get-module" href={MODULE_API}>Get Module</a>
        <a id="wd-your-get-module-name" href={`${MODULE_API}/name`}>Get Module Name</a>
      </div>
      <p>
        <input id="wd-your-module-name" aria-label="Module name" value={module.name}
          onChange={(e) => setModule({ ...module, name: e.target.value })} />
        <a id="wd-your-update-module-name" href={`${MODULE_API}/name/${encodeURIComponent(module.name)}`}>Update Module Name</a>
      </p>
      <p>
        <input id="wd-your-module-description" aria-label="Module description" value={module.description}
          onChange={(e) => setModule({ ...module, description: e.target.value })} />
        <a id="wd-your-update-module-description" href={`${MODULE_API}/description/${encodeURIComponent(module.description)}`}>
          Update Module Description
        </a>
      </p>
    </section>
  );
}
