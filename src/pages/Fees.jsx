
import { Wallet, CheckCircle, Clock } from 'lucide-react';

function Fees({ students, toggleFee }) {
  const paidStudents = students.filter((s) => s.paid);
  const pendingStudents = students.filter((s) => !s.paid);

  const collectedAmount = paidStudents.reduce(
    (sum, s) => sum + s.fee, 0
  );

  const pendingAmount = pendingStudents.reduce(
    (sum, s) => sum + s.fee, 0
  );

  return (
    <div>
      <div className="section-heading">
        <div>
          <h2>Fees Management</h2>
          <p>Track monthly tuition fee payments.</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon green"><Wallet /></div>
          <p>Total Collected</p>
          <h2>₹{collectedAmount}</h2>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange"><Clock /></div>
          <p>Pending Amount</p>
          <h2>₹{pendingAmount}</h2>
        </div>

        <div className="stat-card">
          <div className="stat-icon blue"><CheckCircle /></div>
          <p>Paid Students</p>
          <h2>{paidStudents.length}</h2>
        </div>
      </div>

      <div className="content-card">
        <h3>Monthly Fee Records</h3>
        <p className="muted">Monthly tuition fee: ₹500 per student.</p>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Student Name</th>
                <th>Class</th>
                <th>Fee Amount</th>
                <th>Payment Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td><strong>{student.name}</strong></td>
                  <td>{student.className}</td>
                  <td>₹{student.fee}</td>

                  <td>
                    <span className={student.paid ? 'status paid' : 'status pending'}>
                      {student.paid ? 'Paid' : 'Pending'}
                    </span>
                  </td>

                  <td>
                    <button
                      className={student.paid ? 'absent-btn' : 'present-btn'}
                      onClick={() => toggleFee(student.id)}
                    >
                      {student.paid ? 'Mark Pending' : 'Mark Paid'}
                    </button>
                  </td>
                </tr>
              ))}

              {students.length === 0 && (
                <tr>
                  <td colSpan="5" className="empty-message">
                    No fee records available.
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

export default Fees;
