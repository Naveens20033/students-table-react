import React, { useState, useEffect } from "react";

const StudentForm = ({ addStudent, editStudent, selected }) => {

  const [student, setStudent] = useState({
    name: "",
    email: "",
    age: ""
  });

  useEffect(() => {
    if (selected) {
      setStudent(selected);
    }
  }, [selected]);

  const handleChange = (e) => {

    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!student.name || !student.email || !student.age) {
      alert("All fields required");
      return;
    }

    const emailRegex = /\S+@\S+\.\S+/;

    if (!emailRegex.test(student.email)) {
      alert("Invalid Email");
      return;
    }

    if (selected) {
      editStudent(student);
    } else {
      addStudent(student);
    }

    setStudent({
      name: "",
      email: "",
      age: ""
    });

  };

  return (

    <div className="card p-3 mb-3">

      <h5>Add / Edit Student</h5>

      <form onSubmit={handleSubmit}>

        <div className="row">

          <div className="col-md-4">

            <input
              className="form-control"
              name="name"
              placeholder="Name"
              value={student.name}
              onChange={handleChange}
            />

          </div>

          <div className="col-md-4">

            <input
              className="form-control"
              name="email"
              placeholder="Email"
              value={student.email}
              onChange={handleChange}
            />

          </div>

          <div className="col-md-2">

            <input
              className="form-control"
              name="age"
              placeholder="Age"
              value={student.age}
              onChange={handleChange}
            />

          </div>

          <div className="col-md-2">

            <button className="btn btn-primary w-100">
              Save
            </button>

          </div>

        </div>

      </form>

    </div>

  );

};

export default StudentForm;