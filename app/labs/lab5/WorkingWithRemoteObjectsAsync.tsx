"use client";

import { useEffect, useState } from "react";
import * as client from "./client";

export default function WorkingWithRemoteObjectsAsync() {
  const [assignment, setAssignment] = useState<{ title?: string }>({});
  const updateTitle = async () => {
    if (assignment.title) setAssignment(await client.updateTitle(assignment.title));
  };
  useEffect(() => {
    client.fetchAssignment().then(setAssignment);
  }, []);

  return (
    <section className="space-y-2">
      <h3>Working with Objects Asynchronously</h3>
      <h4>Assignment</h4>
      <pre>{JSON.stringify(assignment, null, 2)}</pre>
      <input aria-label="Remote assignment title" className="rounded border px-2 py-1"
        value={assignment.title ?? ""} onChange={(e) => setAssignment({ ...assignment, title: e.target.value })} />
      <button type="button" className="rounded bg-blue-600 px-3 py-1.5 text-white" onClick={updateTitle}>Update Title</button>
    </section>
  );
}
