import React from "react";
import Student from "./component/Student";

function App() {
  const students = [
    {
      name: "Pari Desai",
      rollNo: "BCA2026101",
      course: "BCA",
      semester: "Semester 4",
      age: "20",
      city: "Ahmedabad",
    },
    {
      name: "Rahul Patel",
      rollNo: "BCA2026102",
      course: "BCA",
      semester: "Semester 4",
      age: "21",
      city: "Mehsana",
    },
    {
      name: "Priya Shah",
      rollNo: "BCA2026103",
      course: "BCA",
      semester: "Semester 4",
      age: "20",
      city: "Surat",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100 py-12 px-6">

      {/* Page Header */}
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-800">
          Student Identity Cards
        </h1>

        <p className="mt-2 text-slate-500">
          Student Information Management System
        </p>
      </div>

      {/* ID Cards */}
      <div className="max-w-6xl mx-auto flex flex-wrap justify-center gap-8">
        {students.map((student) => (
          <Student
            key={student.rollNo}
            name={student.name}
            rollNo={student.rollNo}
            course={student.course}
            semester={student.semester}
            age={student.age}
            city={student.city}
          />
        ))}
      </div>

    </div>
  );
}

export default App;