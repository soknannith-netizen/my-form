
import React, { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [sex, setSex] = useState("");
  const [students, setStudents] = useState([]);
  const addStudent = () => {

    if (name.trim() === "" || age === "" || sex === "") {
      alert("Please fill all fields!");
      return;
    }

    const student = {
      name: name,
      age: age,
      sex: sex
    };

    setStudents([...students, student]);
    setName("");
    setAge("");
    setSex("");
  };

  return (
    <div className="min-h-screen bg-blue-200 p-5">

      <div className="mx-auto min-h-screen max-w-6xl bg-white p-8 shadow-md">

        {/* Title */}
        <h1 className="mb-8 text-center text-4xl font-bold text-red-600">
          Students
        </h1>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="border border-gray-200 p-5">

            <label className="block font-medium">
              Full Name
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter Full Name"
              className="mb-4 mt-2 w-full border border-gray-300 p-2 outline-none focus:border-red-500"
            />

            <label className="block font-medium">
              Age
            </label>

            <input
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="Enter Age"
              className="mb-4 mt-2 w-full border border-gray-300 p-2 outline-none focus:border-red-500"
            />

            <label className="block font-medium">
              Sex
            </label>
            <select
              value={sex}
              onChange={(e) => setSex(e.target.value)}
              className="mb-4 mt-2 w-full border border-gray-300 p-2 outline-none focus:border-red-500"
            >
              <option value="">-Please select Gender-</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
            <button
              onClick={addStudent}
              className="bg-red-600 px-5 py-2 text-white hover:bg-red-700"
            >
              Add Student
            </button>

          </div>
          <div>

            <table className="w-full border-collapse">

              <thead className="bg-gray-100">
                <tr>
                  <th className="border border-gray-200 p-3">
                    Full Name
                  </th>

                  <th className="border border-gray-200 p-3">
                    Age
                  </th>

                  <th className="border border-gray-200 p-3">
                    Sex
                  </th>
                </tr>
              </thead>

              <tbody>

                {students.length === 0 ? (

                  <tr>
                    <td
                      colSpan="3"
                      className="border border-gray-200 p-5 text-center text-gray-500"
                    >
                      No students added yet.
                    </td>
                  </tr>

                ) : (

                  students.map((student, index) => (

                    <tr key={index}>

                      <td className="border border-gray-200 p-3">
                        {student.name}
                      </td>

                      <td className="border border-gray-200 p-3">
                        {student.age}
                      </td>

                      <td className="border border-gray-200 p-3">
                        {student.sex}
                      </td>

                    </tr>

                  ))

                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}

export default App;
