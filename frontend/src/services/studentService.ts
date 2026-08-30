import api from "./api";
import type { Student } from "../types/student";


export const getStudents = async (): Promise<Student[]> => {
  const response = await api.get<Student[]>("/students/");
  return response.data;
};
