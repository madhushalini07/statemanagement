import { useState } from 'react'
import axios from 'axios'

function StudentForm() {
  const [form, setForm] = useState({ name: '', email: '', course: '' })
  const [status, setStatus] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('')
    try {
      const res = await axios.post('/api/students', form)
      if (res.status === 201) {
        setStatus('Student added successfully')
        setForm({ name: '', email: '', course: '' })
      } else {
        setStatus('Unexpected response from server')
      }
    } catch (err) {
      setStatus(err?.response?.data?.message || 'Failed to add student')
    }
  }

  return (
    <div style={{ border: '1px solid #ccc', padding: 16, borderRadius: 8 }}>
      <h2>Add Student</h2>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12, maxWidth: 420 }}>
        <label>
          Name
          <input name="name" value={form.name} onChange={handleChange} required />
        </label>
        <label>
          Email
          <input type="email" name="email" value={form.email} onChange={handleChange} required />
        </label>
        <label>
          Course
          <input name="course" value={form.course} onChange={handleChange} required />
        </label>
        <button type="submit">Submit</button>
      </form>
      {status && <p style={{ marginTop: 12 }}>{status}</p>}
    </div>
  )
}

export default StudentForm


