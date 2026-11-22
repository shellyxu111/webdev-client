import axios from "axios";

const axiosWithCredentials = axios.create({ withCredentials: true });
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const USERS_API = `${HTTP_SERVER}/api/users`;

export const enrollIntoCourse = async (uid: string, cid: string) => {
  const { data } = await axiosWithCredentials.post(`${USERS_API}/${uid}/courses/${cid}`);
  return data;
};

export const unenrollFromCourse = async (uid: string, cid: string) => {
  const { data } = await axiosWithCredentials.delete(`${USERS_API}/${uid}/courses/${cid}`);
  return data;
};
