import { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState("");

  useEffect(() => {
    fetch("http://localhost:8080/api/test")
      .then(res => res.text())
      .then(data => setData(data));
  }, []);

  return (
    <div>
      <h1>React + Spring Boot App</h1>
      <h2>{data}</h2>
    </div>
  );
}

export default App;