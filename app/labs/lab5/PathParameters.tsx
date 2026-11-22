"use client";

import { useState } from "react";

export default function PathParameters() {
  const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
  const [a, setA] = useState("34");
  const [b, setB] = useState("23");

  return (
    <section className="space-y-2">
      <h3>Path Parameters</h3>
      <div className="flex flex-wrap gap-2">
        <input aria-label="Path parameter a" type="number" value={a}
          className="rounded border px-2 py-1" onChange={(e) => setA(e.target.value)} />
        <input aria-label="Path parameter b" type="number" value={b}
          className="rounded border px-2 py-1" onChange={(e) => setB(e.target.value)} />
      </div>
      <div className="flex flex-wrap gap-2">
        <a id="wd-path-parameter-add"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
          href={`${HTTP_SERVER}/lab5/add/${a}/${b}`}>
          Add {a} + {b}
        </a>
        <a id="wd-path-parameter-subtract"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
          href={`${HTTP_SERVER}/lab5/subtract/${a}/${b}`}>
          Subtract {a} - {b}
        </a>
        <span id="wd-your-path-parameter-multiply">
          <a id="wd-path-parameter-multiply"
            className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
            href={`${HTTP_SERVER}/lab5/multiply/${a}/${b}`}>
            Multiply {a} × {b}
          </a>
        </span>
        <span id="wd-your-path-parameter-divide">
          <a id="wd-path-parameter-divide"
            className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
            href={`${HTTP_SERVER}/lab5/divide/${a}/${b}`}>
            Divide {a} ÷ {b}
          </a>
        </span>
      </div>
    </section>
  );
}
