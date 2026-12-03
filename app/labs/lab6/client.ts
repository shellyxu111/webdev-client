import axios from "axios";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
export const STATUS_API = `${HTTP_SERVER}/lab6/status`;
const TODOS_API = `${HTTP_SERVER}/lab6/todos`;

export type Todo = { _id: string; title: string; completed: boolean };

export const readConnectionStatus = async () => {
  const { data } = await axios.get<{ mongo: boolean; note: string }>(STATUS_API);
  return data;
};

export const findTodos = async (completed: boolean) => {
  const { data } = await axios.get<Todo[]>(completed ? `${TODOS_API}?completed=true` : TODOS_API);
  return data;
};

export const createTodo = async (title: string) => {
  const { data } = await axios.post<Todo>(TODOS_API, { title, completed: false });
  return data;
};

export const updateTodo = async (todo: Todo) => {
  const { data } = await axios.put<Todo>(`${TODOS_API}/${todo._id}`, todo);
  return data;
};

export const deleteTodo = async (todoId: string) => {
  const { data } = await axios.delete(`${TODOS_API}/${todoId}`);
  return data;
};
