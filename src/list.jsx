import { useEffect, useState } from "react";
import axios from "axios";

function UserList() {
  const [users, setUsers] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = () => {
    axios.get("http://localhost:3001/users")
      .then(res => setUsers(res.data))
      .catch(err => console.error(err));
  };

  const startEdit = (user) => {
    setEditingId(user.id);
    setEditData(user);
  };

  const handleChange = (field, value) => {
    setEditData(prev => ({ ...prev, [field]: value }));
  };

  const saveEdit = async () => {
    try {
      const res = await axios.put(
        `http://localhost:3001/users/${editingId}`,
        editData
      );

      setUsers(users.map(u =>
        u.id === editingId ? res.data : u
      ));

      setEditingId(null);
      setEditData({});
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      {users.map(user => (
        <div key={user.id} className="card">
          <ul>
            <li>
              First Name:
              {editingId === user.id ? (
                <input
                  value={editData.fname || ""}
                  onChange={(e) => handleChange("fname", e.target.value)}
                />
              ) : (
                user.fname
              )}
            </li>

            <li>
              Last Name:
              {editingId === user.id ? (
                <input
                  value={editData.lname || ""}
                  onChange={(e) => handleChange("lname", e.target.value)}
                />
              ) : (
                user.lname
              )}
            </li>

            <li>Email: {user.email}</li>
            <li>Country: {user.country}</li>
            <li>Phone: {user.phone}</li>
            <li>About: {user.about}</li>

            {editingId == user.id ? (
              <button onClick={saveEdit}>Save</button>
            ) : (
              <button onClick={() => startEdit(user)}>Edit</button>
            )}
          </ul>
        </div>
      ))}
    </>
  );
}

export default UserList;
