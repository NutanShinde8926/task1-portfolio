import { useState } from 'react'

const Contact = () => {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    window.location.href = `mailto:shindenutan630@gmail.com?subject=Message from ${encodeURIComponent(name)}&body=${encodeURIComponent(message)}`
  }

  return (
    <div className="contact">
      <h1>Contact Me</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <textarea
          rows="5"
          placeholder="Your message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
        <button type="submit" className="btn">Send Message</button>
      </form>
      <p>Email: shindenutan630@gmail.com</p>
    </div>
  );
};

export default Contact;