import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const Students = [
    { id: 1, name: 'Thanush', age: 21 },
    { id: 2, name: 'Pagguuu', age: 20 },
    { id: 3, name: 'Swaroopa', age: 17 },
    { id: 4, name: 'HariShankar', age: 50 }
  ];

  return (
    <div>
      <h1>Students</h1>
      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
          </tr>
        </thead>
        <tbody>
          {Students.map((student) => (
            <tr key={student.id}>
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