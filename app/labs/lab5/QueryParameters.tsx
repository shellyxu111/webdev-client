"use client";

import { useState } from "react";

export default function QueryParameters() {
  const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
  const [a, setA] = useState("34");
  const [b, setB] = useState("23");

  return (
    <section className="space-y-2">
      <h3>Query Parameters</h3>
      <div className="flex flex-wrap gap-2">
        <input aria-label="Query parameter a" type="number" value={a}
          className="rounded border px-2 py-1" onChange={(e) => setA(e.target.value)} />
        <input aria-label="Query parameter b" type="number" value={b}
          className="rounded border px-2 py-1" onChange={(e) => setB(e.target.value)} />
      </div>
      <div className="flex flex-wrap gap-2">
        <a id="wd-query-parameter-add"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
          href={`${HTTP_SERVER}/lab5/calculator?operation=add&a=${a}&b=${b}`}>
          Add {a} + {b}
        </a>
        <a id="wd-query-parameter-subtract"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
          href={`${HTTP_SERVER}/lab5/calculator?operation=subtract&a=${a}&b=${b}`}>
          Subtract {a} - {b}
        </a>
        <span id="wd-your-query-parameter-multiply">
          <a id="wd-query-parameter-multiply"
            className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
            href={`${HTTP_SERVER}/lab5/calculator?operation=multiply&a=${a}&b=${b}`}>
            Multiply {a} × {b}
          </a>
        </span>
        <span id="wd-your-query-parameter-divide">
          <a id="wd-query-parameter-divide"
            className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
            href={`${HTTP_SERVER}/lab5/calculator?operation=divide&a=${a}&b=${b}`}>
            Divide {a} ÷ {b}
          </a>
        </span>
      </div>
    </section>
  );
}
