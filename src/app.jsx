
import React from 'react';
import Form from './form';

const App = () => {
  return (
    <>
      <Form />
    </>
  );
}

export default App;

/*import { BrowserRouter, Routes, Route } from "react-router-dom"
        import 'bootstrap/dist/css/bootstrap.min.css';
        import 'bootstrap/dist/css/bootstrap.min.css';
/*import 'bootstrap/dist/js/bootstrap.bundle.min.js'; // for toggler dropdown etc.
import About from "./about";
import Contact from "./contact";
import Navbar from "./navbar";
import Service from "./service";
import Rejister from "./component/rejister"; // Importing the Rejister component
import ShowHideText from "./component/showhidetext"; // Importing the ShowHideText component

function App() {
    
  return (
    <>
      <BrowserRouter>
    
        <Navbar />

        <Routes>
          <Route path="/contact" element={<Contact/>} />
          <Route path="/about" element={<About/>} />
        
          <Route path="/service" element={<Service/>} />
          <Route path="/rejister" element={<Rejister/>} /> 
          <Route path="/showhidetext" element={<ShowHideText/>} /> 
         
        </Routes>
      </BrowserRouter>

    </>
  )
}
export default App*/
// App.jsx

/*import './nav.css'; // Importing the CSS file
import React from 'react';
import Dashbord from './dashbord.jsx'; // Importing the Dashbord component

const App = () => {
  return (
    <div>
      <Dashbord /> 
    </div>
  );
};
export default App;*/


/*import Props1 from "./props1";
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap/dist/css/bootstrap.min.css';


const App = () => {
  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-md-4">
          <Props1 name="Hassan" age={20} city="Karachi" />
        </div>
        <div className="col-md-4">
          <Props1 name="Ali" age={25} city="Lahore" />
        </div>
      </div>
    </div>
  );
};

export default App;*/
//////firebase authentication example
/*import { signInWithPopup } from "firebase/auth"
import { provider, auth } from "./fire.js"
import { useState } from "react"
function App() {
  const [user, setUser] = useState('')
  async function handleGoogle() {
    const data = await signInWithPopup(auth, provider )
    setUser(data.user)
    //  console.log(email
  }
  return (
    <>
      <h1>{user.email}</h1>
      <h1>{user.displayName}</h1>
      <p>{user.displayName}</p>
      <img src={user.photoURL} alt="shiza" />
      <button className="btn" onClick={handleGoogle}>Login with Google</button>

    </>
  )
}
export default App
import './nav.css';
import React, { useState } from "react";
import { signInWithPopup } from "firebase/auth";
import { provider, auth } from "./fire.js";

function App() {
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  async function handleGoogle() {
    try {
      const result = await signInWithPopup(auth, provider);
      setUser(result.user);
      setFormData((prev) => ({
        ...prev,
        email: result.user.email
      }));
    } catch (error) {
      console.error("Google Sign-In Error:", error);
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert(`Hello ${formData.name}, your message is sent!`);
  };

  return (
    <div className="app-container">
      <h1>{user ? user.email : "Not Logged In"}</h1>

      
      <form onSubmit={handleSubmit} className="contact-form">
        <h2>Contact Form</h2>

        <div className="form-group">
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            disabled={!!user}
          />
        </div>

        <div className="form-group">
          <label>Message:</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn-submit">Submit</button>
      </form>

      {user && (
        <div className="user-info">
          <p>{user.displayName}</p>
          <img src={user.photoURL} alt="user" width="100" />
        </div>
      )}

      <button className="btn-google" onClick={handleGoogle}>
        Login with Google
      </button>
    </div>
  );
}

export default App; */


