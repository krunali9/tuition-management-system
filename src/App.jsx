
import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';

import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';

import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import Fees from './pages/Fees';
import About from './pages/About';
import Attendance from './pages/attendence';

const initialStudents = [
  { id: 1, name: 'Aarav Sharma', className: 'Class 5', phone: '9876543210', fee: 500, paid: true },
  { id: 2, name: 'Ananya Patel', className: 'Class 4', phone: '9876543211', fee: 500, paid: false },
  { id: 3, name: 'Rohan Gupta', className: 'Class 3', phone: '9876543212', fee: 500, paid: true },
  { id: 4, name: 'Sneha Joshi', className: 'Class 5', phone: '9876543213', fee: 500, paid: false },
  { id: 5, name: 'Vivaan Shah', className: 'Class 2', phone: '9876543214', fee: 500, paid: true }
];

function App() {
  const [students, setStudents] = useState(initialStudents);

  const [attendance, setAttendance] = useState({
    1: 'Present',
    2: 'Present',
    3: 'Absent',
    4: 'Present',
    5: 'Present'
  });

  const addStudent = (student) => {
    setStudents((previous) => [
      ...previous,
      { ...student, id: Date.now(), fee: 500, paid: false }
    ]);
  };

  const updateStudent = (updatedStudent) => {
    setStudents((previous) =>
      previous.map((student) =>
        student.id === updatedStudent.id ? updatedStudent : student
      )
    );
  };

  const deleteStudent = (id) => {
    setStudents((previous) =>
      previous.filter((student) => student.id !== id)
    );

    setAttendance((previous) => {
      const updated = { ...previous };
      delete updated[id];
      return updated;
    });
  };

  const toggleFee = (id) => {
    setStudents((previous) =>
      previous.map((student) =>
        student.id === id
          ? { ...student, paid: !student.paid }
          : student
      )
    );
  };

  const markAttendance = (id, status) => {
    setAttendance((previous) => ({
      ...previous,
      [id]: status
    }));
  };

  return (
    <div className="app-container">
      <Sidebar />

      <main className="main-content">
        <Navbar />

        <div className="page-content">
          <Routes>
            <Route
              path="/"
              element={
                <Dashboard
                  students={students}
                  attendance={attendance}
                />
              }
            />

            <Route
              path="/students"
              element={
                <Students
                  students={students}
                  addStudent={addStudent}
                  updateStudent={updateStudent}
                  deleteStudent={deleteStudent}
                />
              }
            />

            <Route
              path="/attendance"
              element={
                <Attendance
                  students={students}
                  attendance={attendance}
                  markAttendance={markAttendance}
                />
              }
            />

            <Route
              path="/fees"
              element={
                <Fees
                  students={students}
                  toggleFee={toggleFee}
                />
              }
            />

            <Route path="/about" element={<About />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

export default App;
