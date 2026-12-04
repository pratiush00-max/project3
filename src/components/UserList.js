
import ContactCard from "./ContactCard";

export default function UserList({ users }) {

  return (
    <div>
      <h2>User List</h2>

      {users.map((user) => (
        <ContactCard
          key={user.id}
          name={user.name}
          email={user.email}
        />
      ))}

    </div>
  );
}
