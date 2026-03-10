import React from "react";

const StudentTable = ({ students, deleteStudent, editStudent }) => {

  if (students.length === 0) {

    return (
      <div className="alert alert-warning">
        No students found
      </div>
    );

  }

  return (

    <table className="table table-striped table-bordered">

      <thead className="table-dark">

        <tr>

          <th>Name</th>
          <th>Email</th>
          <th>Age</th>
          <th>Actions</th>

        </tr>

      </thead>

      <tbody>

        {students.map((s) => (

          <tr key={s.id}>

            <td>{s.name}</td>
            <td>{s.email}</td>
            <td>{s.age}</td>

            <td>

              <button
                className="btn btn-warning btn-sm me-2"
                onClick={() => editStudent(s)}
              >
                Edit
              </button>

              <button
                className="btn btn-danger btn-sm"
                onClick={() => deleteStudent(s.id)}
              >
                Delete
              </button>

            </td>

          </tr>

        ))}

      </tbody>

    </table>

  );

};

export default StudentTable;