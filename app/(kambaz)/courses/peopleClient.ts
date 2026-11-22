import axios from "axios";
import type { User } from "../account/AccountContext";

const axiosWithCredentials = axios.create({ withCredentials: true });
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const COURSES_API = `${HTTP_SERVER}/api/courses`;

export const findPeopleForCourse = async (courseId: string) => {
  const { data } = await axios.get(`${COURSES_API}/${courseId}/people`);
  return data;
};
export const createPerson = async (courseId: string, user: User) => {
  const { data } = await axiosWithCredentials.post(`${COURSES_API}/${courseId}/people`, user);
  return data;
};
export const updatePerson = async (courseId: string, user: User) => {
  const { data } = await axiosWithCredentials.put(`${COURSES_API}/${courseId}/people/${user._id}`, user);
  return data;
};
export const deletePerson = async (courseId: string, userId: string) => {
  await axiosWithCredentials.delete(`${COURSES_API}/${courseId}/people/${userId}`);
};
