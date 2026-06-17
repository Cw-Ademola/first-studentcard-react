//import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from './assets/vite.svg'
//import heroImg from './assets/hero.png'
import './App.css';

function App() {
  return (
    <div className='card'>
      <img src="https://api.dicebear.com/7.x/notionists-neutral/svg?seed=Adejare" 
      alt="Student-Profile"
      className='Profile-img' />

    <h2>Ademola Adejare</h2>
    <p><strong>Email:</strong>gmail@example.com</p>
    <p><strong>Course:</strong>Full Stack Web Development</p>

    <div className='bio'>
      <h3>Bio</h3>
      <p>
        I am a passionate and dedicated full stack web developer with a strong foundation in both front-end and back-end technologies. 
        I have experience working with HTML, CSS, JavaScript, and various frameworks such as React and Node.js. I am committed to creating responsive and user-friendly web applications that provide seamless user experiences. 
        With a keen eye for detail and a problem-solving mindset, I strive to deliver high-quality code and innovative solutions to meet the needs of clients and users alike.
      </p>
    </div>
    </div>
  );
}

export default App
