import { useState, useEffect } from "react"; 
// ✅ combined imports (instead of importing useEffect separately)

import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import axios from "axios";

// ❌ Removed: `import { response } from "express";`
// You cannot import express in frontend (only in backend)

function App() {
  const [count, setCount] = useState(0);

  const [jokes, setJokes] = useState([]);

  useEffect(() => {
    // ✅ call backend API to get jokes
    axios
      .get("/api/jokes")
      .then((response) => {
        setJokes(response.data); // ✅ store jokes in state
      })
      .catch((error) => {
        console.log(error); // ✅ handle errors
      });
  }, []); // ✅ added [] so it runs only once (not infinite loop)

  return (
    <>
      <h1>Chai or code</h1>
      <p>JOKES: {jokes.length}</p>

      {/* ✅ Corrected .map() -> use `joke`, not `jokes` */}
      {jokes.map((joke, index) => {
        return (
          <div key={joke.id || index}> 
            {/* ✅ use joke.id if available, else fallback index */}
            <h3>{joke.title}</h3>
            <p>{joke.content}</p>
          </div>
        );
      })}
    </>
  );
}

export default App;
