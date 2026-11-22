"use client";

import { useState } from "react";

export default function Calculator() {
  const [a, setA] = useState("3");
  const [b, setB] = useState("5");
  const [operation, setOperation] = useState("add");
  const [result, setResult] = useState("");

  const calculate = async (selected: string) => {
    const response = await fetch(`/api/lab5/calculator?a=${a}&b=${b}&operation=${selected}`);
    const data = await response.json();
    const symbols: Record<string, string> = { add: "+", subtract: "-", multiply: "×", divide: "÷" };
    setResult(response.ok ? `${data.a} ${symbols[selected]} ${data.b} = ${data.result}` : data.error);
  };

  return (
    <section className="space-y-2">
      <h3>Calculator (Next.js Web API)</h3>
      <div className="flex flex-wrap items-center gap-2">
        <label>A: <input type="number" className="rounded border px-2 py-1" value={a} onChange={(e) => setA(e.target.value)} /></label>
        <label>B: <input type="number" className="rounded border px-2 py-1" value={b} onChange={(e) => setB(e.target.value)} /></label>
        <label>Operation:
          <select className="rounded border px-2 py-1" value={operation} onChange={(e) => {
            setOperation(e.target.value);
            calculate(e.target.value);
          }}>
            <option value="add">+</option>
            <option value="subtract">-</option>
            <option value="multiply">×</option>
            <option value="divide">÷</option>
          </select>
        </label>
        <button type="button" onClick={() => calculate(operation)} className="rounded bg-blue-600 px-3 py-1.5 text-white">Calculate</button>
        <input aria-label="Calculator result" className="rounded border px-2 py-1" readOnly value={result} />
      </div>
    </section>
  );
}
