import React, { useEffect, useState } from 'react';
import { fetchStudents, addStudent, updateStudent, deleteStudent } from './api';
import './App.css';

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: '', age: '', email: '' });
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  const loadStudents = async () => {
    try {
      setStudents(await fetchStudents());
      setError('');
    } catch (e) {
      setError(e.message);
    }
  };

  useEffect(() => { loadStudents(); }, []);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateStudent(editingId, form);
        setEditingId(null);
      } else {
        await addStudent(form);
      }
      setForm({ name: '', age: '', email: '' });
      loadStudents();
    } catch (e) {
      setError(e.message);
    }
  };

  const handleEdit = student => {
    setForm({ name: student.name, age: student.age, email: student.email });
    setEditingId(student._id || student.id);
  };

  const handleDelete = async id => {
    if (!window.confirm('Delete this student?')) return;
    try {
      await deleteStudent(id);
      loadStudents();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <div className="App">
      <h1>Student CRUD</h1>
      {error && <div className="error">{error}</div>}
      <form onSubmit={handleSubmit} className="student-form">
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <input name="age" placeholder="Age" value={form.age} onChange={handleChange} required type="number" />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} required type="email" />
        <button type="submit">{editingId ? 'Update' : 'Add'} Student</button>
        {editingId && <button type="button" onClick={() => { setEditingId(null); setForm({ name: '', age: '', email: '' }); }}>Cancel</button>}
      </form>
      <table className="student-table">
        <thead>
          <tr><th>Name</th><th>Age</th><th>Email</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s._id || s.id}>
              <td>{s.name}</td>
              <td>{s.age}</td>
              <td>{s.email}</td>
              <td>
                <button onClick={() => handleEdit(s)}>Edit</button>
                <button onClick={() => handleDelete(s._id || s.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
