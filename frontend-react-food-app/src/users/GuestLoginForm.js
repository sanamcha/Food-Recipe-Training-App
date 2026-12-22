import React, {useState} from "react";
import {useHistory} from "react-router-dom";

export default function GuestLoginForm({signup}) {
  const history = useHistory();
  const [status, setStatus] = useState("");
  async function enter() {
    setStatus("Joining…");
    const random = () => crypto.randomUUID().replaceAll("-", "").slice(0, 20);
    const username = "guest" + random();
    const result = await signup({username, password: random(), firstName: "Guest",
      lastName: "Chef", email: username + "@example.invalid"});
    if (result.success) history.push("/");
    else setStatus("Please try again.");
  }
  return <div className="LoginForm card card-body">
    <h3>Try Best Chef</h3>
    <p>Each guest visit creates a separate profile. Sign up instead to access your likes after signing out.</p>
    <button className="btn btn-primary" disabled={status === "Joining…"} onClick={enter}>Continue as guest</button>
    <span role="status">{status}</span>
  </div>;
}
