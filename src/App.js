
import "./styles.css";

import { useState } from "react";

import ContactForm from "./components/ContactForm";
import UserList from "./components/UserList";

export default function App() {

  const [users, setUsers] = useState([]);

  function addUser(name, email) {

    const newUser = {
      id: Date.now(),
      name: name,
      email: email
    };

    setUsers([...users, newUser]);

  }

  return (
    <div className="App">

      <h1>Contact Manager</h1>

      <ContactForm onAddUser={addUser} />

      <UserList users={users} />

    </div>
  );
}
