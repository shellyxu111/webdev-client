"use client";

import { useEffect, useState } from "react";
import * as client from "./client";
import axios from "axios";
import { FaPencilAlt, FaPlusCircle, FaTrash } from "react-icons/fa";
import { TiDelete } from "react-icons/ti";

export default function WorkingWithRemoteArraysAsync() {
  type Todo = { id: number; title: string; completed: boolean; editing?: boolean };
  const [todos, setTodos] = useState<Todo[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    client.fetchTodos().then(setTodos);
  }, []);

  const removeTodo = async (todo: Todo) => {
    setTodos(await client.removeTodo(todo));
  };
  const createNewTodo = async () => {
    setTodos(await client.createNewTodo());
  };
  const postNewTodo = async () => {
    const newTodo = await client.postNewTodo({
      title: "New Posted Todo",
      completed: false,
    });
    setTodos([...todos, newTodo]);
  };
  const deleteTodo = async (todo: Todo) => {
    try {
      await client.deleteTodo(todo);
      setTodos(todos.filter((t) => t.id !== todo.id));
      setErrorMessage(null);
    } catch (error) {
      setErrorMessage(axios.isAxiosError(error) ? error.response?.data?.message ?? error.message : "Unable to delete Todo");
    }
  };
  const editTodo = (todo: Todo) => {
    setTodos(todos.map((t) => (t.id === todo.id ? { ...todo, editing: true } : t)));
  };
  const updateTodo = async (todo: Todo) => {
    try {
      const changes = { id: todo.id, title: todo.title, completed: todo.completed };
      await client.updateTodo(changes);
      setTodos(todos.map((t) => (t.id === todo.id ? { ...todo, editing: false } : t)));
      setErrorMessage(null);
    } catch (error) {
      setErrorMessage(axios.isAxiosError(error) ? error.response?.data?.message ?? error.message : "Unable to update Todo");
    }
  };

  return (
    <section className="space-y-2">
      <h3>Working with Arrays Asynchronously</h3>
      <div className="flex items-center gap-2">
        <h4>Todos</h4>
        <FaPlusCircle onClick={createNewTodo} id="wd-create-todo"
          title="Create Todo with GET" className="cursor-pointer text-green-600" />
        <FaPlusCircle onClick={postNewTodo} id="wd-post-todo"
          title="Create Todo with POST" className="cursor-pointer text-blue-600" />
      </div>
      {errorMessage && (
        <p id="wd-todo-error-message" className="rounded bg-red-100 px-3 py-2 text-red-800">
          {errorMessage}
        </p>
      )}
      <ul>
        {todos.map((todo) => (
          <li key={todo.id} className="flex items-center gap-2">
            <input type="checkbox" checked={todo.completed} aria-label={`Complete ${todo.title}`}
              onChange={(e) => updateTodo({ ...todo, completed: e.target.checked })} />
            {todo.editing ? (
              <input aria-label="Edit todo title" className="rounded border px-2 py-1" defaultValue={todo.title}
                onKeyDown={(e) => {
                  if (e.key === "Enter") updateTodo({ ...todo, title: e.currentTarget.value });
                }} />
            ) : <span className={todo.completed ? "line-through" : ""}>{todo.title}</span>}
            <FaPencilAlt onClick={() => editTodo(todo)} title="Edit Todo" className="cursor-pointer text-blue-600" />
            <FaTrash onClick={() => removeTodo(todo)} id={`wd-remove-todo-${todo.id}`}
              title="Remove Todo with GET" className="cursor-pointer text-red-600" />
            <TiDelete onClick={() => deleteTodo(todo)} id={`wd-delete-todo-${todo.id}`}
              title="Delete Todo with DELETE" className="cursor-pointer text-2xl text-red-600" />
          </li>
        ))}
      </ul>
    </section>
  );
}
