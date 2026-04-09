import { useState } from 'react';
import { useTheme } from '../ThemeContext';

function ContactPage() {
  const { theme } = useTheme();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const inputStyle = {
    padding: '0.85rem',
    borderRadius: '8px',
    border: theme === 'dark' ? '1px solid #394150' : '1px solid #ccc',
    backgroundColor: theme === 'dark' ? '#0f1115' : 'white',
    color: theme === 'dark' ? '#f5f5f5' : '#111'
  };

  return (
    <div
      style={{
        maxWidth: '700px',
        margin: '2rem auto',
        padding: '2rem',
        borderRadius: '10px',
        backgroundColor: theme === 'dark' ? '#161b22' : 'white',
        color: theme === 'dark' ? '#f5f5f5' : '#111',
        boxShadow: theme === 'dark'
          ? '0 4px 14px rgba(0,0,0,0.35)'
          : '0 4px 8px rgba(0,0,0,0.08)'
      }}
    >
      <h2>Contact Us</h2>

      <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <input
          type="text"
          id="name"
          name="name"
          autoComplete="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          type="email"
          id="email"
          name="email"
          autoComplete="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          style={inputStyle}
        />

        <textarea
          id="message"
          name="message"
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
          rows="5"
          style={inputStyle}
        ></textarea>

        <button
          type="button"
          style={{
            padding: '0.85rem',
            borderRadius: '8px',
            border: 'none',
            backgroundColor: '#3b49df',
            color: 'white',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          Send Message
        </button>
      </form>
    </div>
  );
}

export default ContactPage;