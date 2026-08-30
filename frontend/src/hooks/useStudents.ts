import { useEffect, useState } from "react";

import type { Student } from "../types/student";

import { getStudents } from "../services/studentService";


export const useStudents = () => {

  const [students, setStudents] = useState<Student[]>([]);

  const [loading, setLoading] =
    useState<boolean>(true);

  const [error, setError] =
    useState<string>("");


  const fetchStudents = async () => {

    try {

      setLoading(true);
      setError("");

      const data = await getStudents();

      setStudents(data);

    } catch {

      setError("Failed to fetch students.");

    } finally {

      setLoading(false);

    }
  };


  useEffect(() => {
    fetchStudents();
  }, []);


  return {
    students,
    loading,
    error,
    fetchStudents,
  };
};
