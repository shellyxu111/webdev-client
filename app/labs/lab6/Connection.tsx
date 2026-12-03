"use client";

import { useState } from "react";
import { readConnectionStatus, STATUS_API } from "./client";

export default function Connection() {
  const [status, setStatus] = useState("Click to read the connection status.");

  const readStatus = async () => {
    try {
      setStatus(JSON.stringify(await readConnectionStatus(), null, 2));
    } catch {
      setStatus("Unable to read the connection status.");
    }
  };

  return (
    <section id="wd-lab6-connection">
      <h3>MongoDB connection</h3>
      <p>Students set <code>DATABASE_CONNECTION_STRING</code> on Express. This demo checks the server&apos;s database connection status.</p>
      <button type="button" onClick={readStatus} className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white">
        Read connection status
      </button>
      {process.env.NEXT_PUBLIC_HTTP_SERVER && <a className="ms-2" href={STATUS_API}>Server status endpoint</a>}
      <pre className="mt-2" aria-live="polite">{status}</pre>
    </section>
  );
}
