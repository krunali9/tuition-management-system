
import { UserCheck, UserX, ClipboardCheck } from 'lucide-react';

function Attendance({ students, attendance, markAttendance }) {
  const presentCount = students.filter(
    (student) => attendance[student.id] === 'Present'
  ).length;

  const absentCount = students.filter(
    (student) => attendance[student.id] === 'Absent'
  ).length;

  return (
    <div>
      <div className="section-heading">
        <div>
          <h2>Attendance Management</h2>
          <p>Mark and manage daily student attendance.</p>
        </div>
        <div className="date-label">
          <ClipboardCheck size={18} />
          Today's Attendance
        </div>
      </div>

      <div className="stats-grid attendance-cards">
        <div className="stat-card">
          <div className="stat-icon green"><UserCheck /></div>
          <p>Present Students</p>
          <h2>{presentCount}</h2>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange"><UserX /></div>
          <p>Absent Students</p>
          <h2>{absentCount}</h2>
        </div>

        <div className="stat-card">
          <div className="stat-icon blue"><ClipboardCheck /></div>
          <p>Total Students</p>
          <h2>{students.length}</h2>
        </div>
      </div>

      <div className="content-card">
        <h3>Student Attendance List</h3>
        <p className="muted">Select the attendance status of each student.</p>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Student Name</th>
                <th>Class</th>
                <th>Attendance Status</th>
                <th>Mark Attendance</th>
              </tr>
            </thead>

            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td><strong>{student.name}</strong></td>
                  <td>{student.className}</td>

                  <td>
                    <span className={
                      attendance[student.id] === 'Present'
                        ? 'status paid'
                        : attendance[student.id] === 'Absent'
                        ? 'status pending'
                        : 'status neutral'
                    }>
                      {attendance[student.id] || 'Not Marked'}
                    </span>
                  </td>

                  <td>
                    <div className="attendance-actions">
                      <button
                        className="present-btn"
                        onClick={() => markAttendance(student.id, 'Present')}
                      >
                        Present
                      </button>

                      <button
                        className="absent-btn"
                        onClick={() => markAttendance(student.id, 'Absent')}
                      >
                        Absent
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {students.length === 0 && (
                <tr>
                  <td colSpan="4" className="empty-message">
                    Add students to mark attendance.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Attendance;
