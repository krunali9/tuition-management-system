
import {
  Users,
  Wallet,
  UserCheck,
  UserX,
  TrendingUp
} from 'lucide-react';

function Dashboard({ students, attendance }) {
  const totalStudents = students.length;
  const paidStudents = students.filter((s) => s.paid).length;
  const pendingStudents = totalStudents - paidStudents;

  const totalFees = students.reduce(
    (sum, student) => sum + (student.paid ? student.fee : 0), 0
  );

  const present = Object.values(attendance).filter(
    (status) => status === 'Present'
  ).length;

  const cards = [
    {
      title: 'Total Students',
      value: totalStudents,
      icon: Users,
      color: 'purple'
    },
    {
      title: 'Fees Collected',
      value: `₹${totalFees}`,
      icon: Wallet,
      color: 'green'
    },
    {
      title: 'Fees Pending',
      value: pendingStudents,
      icon: TrendingUp,
      color: 'orange'
    },
    {
      title: 'Present Today',
      value: present,
      icon: UserCheck,
      color: 'blue'
    }
  ];

  return (
    <div>
      <div className="welcome-banner">
        <div>
          <h1>Welcome to EduManage! 👋</h1>
          <p>Manage your tuition classes easily from one place.</p>
        </div>
        <div className="banner-icon">
          <Users size={65} />
        </div>
      </div>

      <div className="section-heading">
        <div>
          <h2>Overview</h2>
          <p>Here is your tuition class summary.</p>
        </div>
      </div>

      <div className="stats-grid">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div className="stat-card" key={card.title}>
              <div className={`stat-icon ${card.color}`}>
                <Icon size={25} />
              </div>
              <p>{card.title}</p>
              <h2>{card.value}</h2>
            </div>
          );
        })}
      </div>

      <div className="dashboard-grid">
        <div className="content-card">
          <h3>Attendance Summary</h3>
          <p className="muted">Current attendance records</p>

          <div className="attendance-summary">
            <div className="summary-icon present">
              <UserCheck />
            </div>
            <div>
              <strong>{present}</strong>
              <p>Students Present</p>
            </div>
          </div>

          <div className="attendance-summary">
            <div className="summary-icon absent">
              <UserX />
            </div>
            <div>
              <strong>
                {Object.values(attendance).filter(
                  (status) => status === 'Absent'
                ).length}
              </strong>
              <p>Students Absent</p>
            </div>
          </div>
        </div>

        <div className="content-card">
          <h3>Recent Students</h3>
          <p className="muted">Recently added student records</p>

          {students.slice(-4).reverse().map((student) => (
            <div className="student-row" key={student.id}>
              <div className="student-avatar">
                {student.name.charAt(0).toUpperCase()}
              </div>
              <div className="student-info">
                <strong>{student.name}</strong>
                <small>{student.className}</small>
              </div>
              <span className={student.paid ? 'status paid' : 'status pending'}>
                {student.paid ? 'Paid' : 'Pending'}
              </span>
            </div>
          ))}

          {students.length === 0 && <p>No students added yet.</p>}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
