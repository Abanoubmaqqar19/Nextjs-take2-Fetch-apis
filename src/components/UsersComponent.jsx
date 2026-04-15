import React, { useEffect, useState } from "react";

const UsersComponent = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchUsers() {
    const res = await fetch("https://dummyjson.com/users");
    const data = await res.json();
    setUsers(data.users || []);
    setLoading(false);
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <section className="recipes-page users-page">
      <div className="recipes-header">
        <div>
          <p className="section-label">Community</p>
          <h1>Users loaded from DummyJSON</h1>
          <p className="section-description">
            Fetching user profiles and displaying them in a polished card layout
            with contact details.
          </p>
        </div>
      </div>

      {loading ? (
        <p className="loading-text">Loading users...</p>
      ) : (
        <div className="user-grid">
          {users.map((user) => (
            <article key={user.id} className="user-card">
              <div className="user-card-top">
                <img
                  className="avatar"
                  src={user.image}
                  alt={`${user.firstName} ${user.lastName}`}
                />
                <div>
                  <h2 className="user-card-title">
                    {user.firstName} {user.lastName}
                  </h2>
                  <p className="user-role">@{user.username}</p>
                </div>
              </div>

              <div className="user-details">
                <p>{user.email}</p>
                <p>{user.phone}</p>
                <p>{user.company?.name}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default UsersComponent;
