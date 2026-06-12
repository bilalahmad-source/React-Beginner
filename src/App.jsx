import { useState } from 'react'

const initialStudents = [
  { id: 1, name: "Ali", age: 20 },
  { id: 2, name: "Sara", age: 22 },
  { id: 3, name: "Raza", age: 21 },
]

function App() {
  const [students, setStudents] = useState(initialStudents)

  // Naye student ki values yahan store hongi
  const [name, setName] = useState("")
  const [age, setAge] = useState("")

  function addStudent() {
    // Agar fields empty hain toh kuch mat karo
    if (name === "" || age === "") return

    const newStudent = {
      id: students.length + 1,
      name: name,
      age: age,
    }

    setStudents([...students, newStudent])

    // Fields clear karo
    setName("")
    setAge("")
  }

  return (
    <div>
      <h1>Student Manager</h1>

      {/* Add form */}
      <div>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
        <button onClick={addStudent}>Add Student</button>
      </div>

      {/* Table */}
      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
          </tr>
        </thead>
        <tbody>
          {students.map(student => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.age}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default App