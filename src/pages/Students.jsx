
import { useState } from 'react';
import { Plus, Search, Pencil, Trash2, X } from 'lucide-react';

function Students({ students, addStudent, updateStudent, deleteStudent }) {
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const emptyForm = {
    name: '',
    className: 'Class 1',
    phone: ''
  };

  const [form, setForm] = useState(emptyForm);

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      const oldStudent = students.find((s) => s.id === editingId);

      updateStudent({
        ...oldStudent,
        ...form
      });
    } else {
      addStudent(form);
    }

    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (student) => {
    setForm({
      name: student.name,
      className: student.className,
      phone: student.phone
    });

    setEditingId(student.id);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  return (
    <div>
      <div className="section-heading">
        <div>
          <h2>Student Management</h2>
          <p>Add and manage your tuition students.</p>
        </div>

        <button className="primary-btn" onClick={() => setShowForm(true)}>
          <Plus size={18} /> Add Student
        </button>
      </div>

      <div className="content-card">
        <div className="table-toolbar">
          <h3>All Students ({students.length})</h3>

          <div className="search-box">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search students..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Student Name</th>
                <th>Class</th>
                <th>Phone</th>
                <th>Fees</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td>
                    <div className="student-row">
                      <div className="student-avatar">
                        {student.name.charAt(0).toUpperCase()}
                      </div>
                      <strong>{student.name}</strong>
                    </div>
                  </td>

                  <td>{student.className}</td>
                  <td>{student.phone}</td>
                  <td>
                    <span className={student.paid ? 'status paid' : 'status pending'}>
                      {student.paid ? 'Paid' : 'Pending'}
                    </span>
                  </td>

                  <td>
                    <div className="action-buttons">
                      <button
                        className="icon-btn edit-btn"
                        onClick={() => handleEdit(student)}
                        title="Edit"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        className="icon-btn delete-btn"
                        onClick={() => {
                          if (window.confirm('Delete this student?')) {
                            deleteStudent(student.id);
                          }
                        }}
                        title="Delete"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan="5" className="empty-message">
                    No students found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showForm && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>{editingId ? 'Edit Student' : 'Add New Student'}</h3>
              <button className="icon-btn" onClick={closeForm}>
                <X />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>Student Name</label>
              <input
                required
                type="text"
                placeholder="Enter student name"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
              />

              <label>Class</label>
              <select
                value={form.className}
                onChange={(e) =>
                  setForm({ ...form, className: e.target.value })
                }
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                  <option key={n}>Class {n}</option>
                ))}
              </select>

              <label>Phone Number</label>
              <input
                required
                type="tel"
                pattern="[0-9]{10}"
                placeholder="Enter 10 digit number"
                value={form.phone}
                onChange={(e) =>
                  setForm({ ...form, phone: e.target.value })
                }
              />

              <button type="submit" className="primary-btn full-btn">
                {editingId ? 'Update Student' : 'Save Student'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Students;
