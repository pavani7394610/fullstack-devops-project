import axios from "axios";
import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios.get("http://YOUR_EC2_PUBLIC_IP:5000")
      .then((res) => {
        setMessage(res.data.message);
      });
  }, []);

  return (
    <div style={{padding: "40px"}}>
      <h1>DevOps Full Stack Project</h1>
      <h2>{message}</h2>
    </div>
  );
}

export default App;