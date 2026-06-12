import { useState } from 'react'

const initialStudents = [
  { id: 1, name: "Ali", age: 20 },
  { id: 2, name: "Sara", age: 22 },
  { id: 3, name: "Raza", age: 21 },
]

function App() {
  const [students, setStudents] = useState(initialStudents)
  const [name, setName] = useState("")
  const [age, setAge] = useState("")
  const [editId, setEditId] = useState(null)
  const [editName, setEditName] = useState("")
  const [editAge, setEditAge] = useState("")

  function addStudent() {
    if (name === "" || age === "") return
    const newStudent = {
      id: students.length + 1,
      name: name,
      age: age,
    }
    setStudents([...students, newStudent])
    setName("")
    setAge("")
  }

  function deleteStudent(id) {
    setStudents(students.filter(student => student.id !== id))
  }

  function startEdit(student) {
    setEditId(student.id)
    setEditName(student.name)
    setEditAge(student.age)
  }

  function saveEdit(id) {
    setStudents(students.map(student =>
      student.id === id
        ? { ...student, name: editName, age: editAge }
        : student
    ))
    setEditId(null)
  }

  return (
    <div>
      <h1>Student Manager</h1>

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

      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map(student => (
            <tr key={student.id}>
              <td>{student.id}</td>
              {editId === student.id ? (
                <>
                  <td><input value={editName} onChange={(e) => setEditName(e.target.value)} /></td>
                  <td><input value={editAge} onChange={(e) => setEditAge(e.target.value)} /></td>
                  <td>
                    <button onClick={() => saveEdit(student.id)}>Save</button>
                  </td>
                </>
              ) : (
                <>
                  <td>{student.name}</td>
                  <td>{student.age}</td>
                  <td>
                    <button onClick={() => startEdit(student)}>Edit</button>
                    <button onClick={() => deleteStudent(student.id)}>Delete</button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default App