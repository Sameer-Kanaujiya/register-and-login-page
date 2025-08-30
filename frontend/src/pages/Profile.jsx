import { useEffect, useState } from 'react';
import api from '../utils/api';

export default function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get('/auth/profile');
        setUser(res.data.user);
      } catch (err) {
        window.location.href = '/login';
      }
    };
    fetchProfile();
  }, []);

  if (!user) return <p>Loading...</p>;

  return (
    <div>
      <h2>{user.username}</h2>
      <p>{user.email}</p>
      {user.avatar && <img src={user.avatar} alt="avatar" width="100" />}
      <button onClick={async () => {
        await api.post('/auth/logout');
        window.location.href = '/login';
      }}>
        Logout
      </button>
    </div>
  );
}
