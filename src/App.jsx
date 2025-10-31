import React, { useEffect, useState } from 'react';

const UsersList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch data from a sample API
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching users:', error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div>Loading users...</div>;
  }

  return (
    <div>
      <h2>User List</h2>
      <ul>
        {users.map(user => (
          <li key={user.id}>
            <strong>
              
          


           ( {user.name} ) 
           ({user.email}) 
           ( {user.city} )  
           ({user.id} ) = {user.phone} = {user.username} = {user.address?.street} = 
            {user.address?.zipcode} = {user.address?.suite} = {user.address.geo?.lat}

            </strong>
          </li>
        ))}
    </ul>
    </div>
  );
};

export default UsersList;

