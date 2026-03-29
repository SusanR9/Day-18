import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function User() {
  const { id } = useParams();   // get ID from URL
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res => res.json())
      .then(data => setUser(data))
      .catch(err => console.log(err));
  }, [id]);

  if (!user) return <h2>Loading...</h2>;

  return (
    <div>
      <h2>{user.name}</h2>
      <p>Email: {user.email}</p>
      <p>City: {user.address.city}</p>
      <p>Phone: {user.phone}</p>
    </div>
  );
}

export default User;