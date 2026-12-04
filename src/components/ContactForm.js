
import { useState } from "react";

export default function ContactForm({ onAddUser }) {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  function handleSubmit() {

    if (name === "" || email === "") {
      alert("Please fill all fields");
      return;
    }

    onAddUser(name, email);

    setName("");
    setEmail("");

  }

  return (
    <div>

      <h2>Add New Contact</h2>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <button onClick={handleSubmit}>
        Add Contact
      </button>

    </div>
  );
}

  