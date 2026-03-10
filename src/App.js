import React, { useState, useEffect } from "react";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import Loader from "./components/Loader";
import data from "./data/students.json";

import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

function App() {

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {

    setTimeout(() => {
      setStudents(data);
      setLoading(false);
    }, 1000);

  }, []);

  const addStudent = (student) => {

    student.id = crypto.randomUUID();
    setStudents([...students, student]);

  };

  const deleteStudent = (id) => {

    if (window.confirm("Are you sure you want to delete this student?")) {
      setStudents(students.filter((s) => s.id !== id));
    }

  };

  const editStudent = (student) => {
    setSelected(student);
  };

  const updateStudent = (student) => {

    setStudents(
      students.map((s) => (s.id === student.id ? student : s))
    );

    setSelected(null);

  };

  const exportExcel = () => {

    const worksheet = XLSX.utils.json_to_sheet(students);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Students");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array"
    });

    const fileData = new Blob([excelBuffer]);

    saveAs(fileData, "students.xlsx");

  };

  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <Loader />;

  return (

    <div className="container mt-4">

      <h2 className="text-center mb-4">
        🎓 Student Management System
      </h2>

      <div className="row mb-3">

        <div className="col-md-6">
          <input
            className="form-control"
            placeholder="Search student..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="col-md-6 text-end">
          <button
            className="btn btn-success"
            onClick={exportExcel}
          >
            Download Excel
          </button>
        </div>

      </div>

      <StudentForm
        addStudent={addStudent}
        editStudent={updateStudent}
        selected={selected}
      />

      <StudentTable
        students={filteredStudents}
        deleteStudent={deleteStudent}
        editStudent={editStudent}
      />

    </div>

  );

}

export default App;