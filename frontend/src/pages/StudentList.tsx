import { useEffect, useState } from "react";

import type { Student } from "../types/student";
import { getStudents } from "../services/studentService";


const StudentList = () => {

  const [students, setStudents] =
    useState<Student[]>([]);

  const [loading, setLoading] =
    useState<boolean>(true);

  const [error, setError] =
    useState<string>("");


  useEffect(() => {

    const fetchStudents = async () => {

      try {

        setLoading(true);
        setError("");

        const data = await getStudents();

        setStudents(data);

      } catch (error) {

        console.error(
          "Failed to fetch students:",
          error
        );

        setError(
          "Failed to load students."
        );

      } finally {

        setLoading(false);

      }
    };


    fetchStudents();

  }, []);


  if (loading) {
    return <h2>Loading students.....</h2>;
  }


  if (error) {
    return <h2>{error}</h2>;
  }


  return (
    <div>

      <h1>Students</h1>


      {students.length === 0 ? (

        <p>No students found.</p>

      ) : (

        <table border={1}>

          <thead>

            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th>Course</th>
            </tr>

          </thead>


          <tbody>

            {students.map((student) => (

              <tr key={student.id}>

                <td>{student.id}</td>

                <td>{student.name}</td>

                <td>{student.email}</td>

                <td>{student.age}</td>

                <td>{student.course}</td>

              </tr>

            ))}

          </tbody>

        </table>

      )}

    </div>
  );
};


export default StudentList;
