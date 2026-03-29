import logo from './logo.svg';
import './App.css';

import axios from "axios";
import { useEffect, useState } from "react";

/*function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then(res => setUsers(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h2>Users</h2>
      {users.map(user => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  );
}

export default Users;*/

const [error, setError] = useState("");

axios.get("https://jsonplaceholder.typicode.com/users")
  .then(res => setUsers(res.data))
  .catch(err => setError("Failed to fetch data"));
  const App = () => {
  return <h1>Hello App</h1>;
};

export default App;