"use client";

import { useEffect, useState } from "react";
import * as client from "./client";
import type { Todo } from "./client";

export default function Todos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");
  const [completedOnly, setCompletedOnly] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const fetchTodos = async (completed: boolean) => {
    try {
      setTodos(await client.findTodos(completed));
      setErrorMessage("");
    } catch {
      setErrorMessage("Unable to load todos.");
    }
  };

  useEffect(() => {
    client.findTodos(false).then(setTodos).catch(() => setErrorMessage("Unable to load todos."));
  }, []);

  const filterTodos = async (completed: boolean) => {
    setCompletedOnly(completed);
    await fetchTodos(completed);
  };

  const createTodo = async () => {
    if (!title.trim()) return;
    try {
      await client.createTodo(title.trim());
      setTitle("");
      await fetchTodos(completedOnly);
    } catch {
      setErrorMessage("Unable to create the todo.");
    }
  };

  const toggleTodo = async (todo: Todo) => {
    try {
      await client.updateTodo({ ...todo, completed: !todo.completed });
      await fetchTodos(completedOnly);
    } catch {
      setErrorMessage("Unable to update the todo.");
    }
  };

  const deleteTodo = async (todoId: string) => {
    try {
      await client.deleteTodo(todoId);
      await fetchTodos(completedOnly);
    } catch {
      setErrorMessage("Unable to delete the todo.");
    }
  };

  return (
    <section id="wd-lab6-todos">
      <h3>Lab 6 todos (Mongoose CRUD)</h3>
      <div className="my-2 flex flex-wrap gap-2">
        <button type="button" aria-pressed={!completedOnly} onClick={() => filterTodos(false)} className="rounded border px-3 py-1.5">Find all</button>
        <button type="button" aria-pressed={completedOnly} onClick={() => filterTodos(true)} className="rounded border px-3 py-1.5">Find completed</button>
        <input id="wd-your-todo-title" aria-label="Todo title" placeholder="Todo title" value={title} onChange={(e) => setTitle(e.target.value)} className="rounded border border-neutral-300 px-2 py-1" />
        <button type="button" onClick={createTodo} className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white">Create</button>
      </div>
      {errorMessage && <p role="alert" className="text-red-700">{errorMessage}</p>}
      <ul className="m-0 list-none p-0">
        {todos.map((todo) => (
          <li key={todo._id} className="flex items-center justify-between gap-3 border-b border-neutral-200 py-2">
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={todo.completed} onChange={() => toggleTodo(todo)} />
              {todo.title}
            </label>
            <button type="button" onClick={() => deleteTodo(todo._id)} className="rounded bg-red-600 px-3 py-1 text-sm text-white">Delete</button>
          </li>
        ))}
      </ul>
    </section>
  );
}
