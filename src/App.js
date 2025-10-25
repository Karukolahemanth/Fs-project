import React, { useEffect, useState } from 'react';
import './App.css';

const STEPS = [
  { name: 'firstName', label: 'First name', required: true, type: 'text' },
  { name: 'lastName', label: 'Last name', required: true, type: 'text' },
  { name: 'email', label: 'Email', required: true, type: 'email' },
  { name: 'phone', label: 'Phone', required: false, type: 'tel' },
  { name: 'course', label: 'Course', required: false, type: 'text' },
];

function App() {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', course: '' });
  const [message, setMessage] = useState('');
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => { fetchStudents(); }, []);

  async function fetchStudents() {
    try {
      setLoading(true);
      const res = await fetch('http://localhost:5000/api/students');
      if (res.ok) setStudents(await res.json());
    } catch (err) {
      console.error(err);
    } finally { setLoading(false); }
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function validateStep(index) {
    const s = STEPS[index];
    const val = (form[s.name] || '').trim();
    if (s.required && !val) return `${s.label} is required`;
    if (s.type === 'email' && val) {
      const ok = /^\S+@\S+\.\S+$/.test(val);
      if (!ok) return 'Please enter a valid email address';
    }
    return '';
  }

  function next() {
    setMessage('');
    const err = validateStep(step);
    if (err) return setMessage(err);
    if (step < STEPS.length - 1) setStep(s => s + 1);
  }

  function back() {
    setMessage('');
    if (step > 0) setStep(s => s - 1);
  }

  async function submitForm() {
    setMessage('');
    // validate final step too
    const err = validateStep(step);
    if (err) return setMessage(err);
    try {
      setSubmitting(true);
      const res = await fetch('http://localhost:5000/api/students', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form)
      });
      if (res.ok) {
        const saved = await res.json();
        setStudents(prev => [saved, ...prev]);
        setMessage('Student registered successfully.');
        setForm({ firstName: '', lastName: '', email: '', phone: '', course: '' });
        setStep(0);
      } else {
        const e = await res.json();
        setMessage(e.message || 'Server error');
      }
    } catch (err) {
      console.error(err);
      setMessage('Network error');
    } finally { setSubmitting(false); }
  }

  const current = STEPS[step];

  return (
    <div className="App">
      <header className="App-header">
        <h1>Student Registration</h1>
        <p className="small">Enter student details one by one</p>
      </header>

      <main>
        <div className="card">
          <div className="stepper">
            {STEPS.map((s, i) => (
              <div key={s.name} className={`step ${i === step ? 'active' : i < step ? 'done' : ''}`}>
                <div className="bullet">{i + 1}</div>
                <div className="label">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="field-card">
            <label className="field-label">{current.label}{current.required ? ' *' : ''}</label>
            <input
              className="field-input"
              name={current.name}
              type={current.type}
              value={form[current.name]}
              onChange={handleChange}
              placeholder={`Enter ${current.label}`}
              autoFocus
            />

            <div className="form-actions">
              <button type="button" onClick={back} disabled={step === 0}>Back</button>
              {step < STEPS.length - 1 ? (
                <button type="button" onClick={next}>Next</button>
              ) : (
                <button type="button" onClick={submitForm} disabled={submitting}>{submitting ? 'Submitting...' : 'Submit'}</button>
              )}
            </div>

            {message && <div className="message">{message}</div>}
          </div>

          <div className="students-list">
            <h2>Registered students</h2>
            {loading ? <p>Loading...</p> : students.length === 0 ? <p className="empty">No students yet.</p> : (
              <table>
                <thead>
                  <tr><th>Name</th><th>Email</th><th>Phone</th><th>Course</th></tr>
                </thead>
                <tbody>
                  {students.map(s => (
                    <tr key={s.id}><td>{s.firstName} {s.lastName}</td><td>{s.email}</td><td>{s.phone}</td><td>{s.course}</td></tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
