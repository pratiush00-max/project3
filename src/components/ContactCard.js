
export default function ContactCard({ name, email }) {

    return (
      <div className="card">
  
        <h3>{name}</h3>
  
        <p>{email}</p>
  
      </div>
    );
  }
  