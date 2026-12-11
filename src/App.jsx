import { useEffect, useState } from "react";
import UserRow from "./UserRow.jsx";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState("");

  // Fetch the JSON once when the component mounts
  useEffect(() => {
    fetch("/users.json")
      .then((res) => {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then((data) => setUsers(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const q = query.toLowerCase();
  const filtered = users.filter((u) =>
    [u.name, u.username, u.email, u.address.city, u.company.name].some((v) =>
      v.toLowerCase().includes(q)
    )
  );

  return (
    <div className="app">
      <h1>Users</h1>

      <input
        id="search"
        type="text"
        placeholder="Search by name, email, city or company..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {loading && <p className="status">Loading...</p>}
      {error && <p className="status">Could not load users: {error}</p>}

      {!loading && !error && (
        <>
          <p className="status">
            Showing {filtered.length} of {users.length} users
          </p>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Username</th>
                <th>Email</th>
                <th>Address</th>
                <th>Geo (lat, lng)</th>
                <th>Phone</th>
                <th>Website</th>
                <th>Company</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((user) => (
                <UserRow key={user.id} user={user} />
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}

export default App;
