import { useState } from "react";
import "./App.css";
import { useEffect } from "react";
import axios from "axios";

function App() {
  const [joke, setjoke] = useState([]);
  useEffect(() => {
    axios
      .get("/api/jokes")
      .then((res) => {
        setjoke(res.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <>
      <div>
        <h1>chai aur code</h1>
        <p>Jokes: {joke.length}</p>
        {joke.map((elem, id) => (
          <div className="" key={id}>
            <h1>jokes: {elem.title}</h1>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
