import { useState } from 'react';
import axios from 'axios';


export default function Register() {
const [formData, setFormData] = useState({ username: '', email: '', password: '' });
const [avatar, setAvatar] = useState(null);


const handleChange = (e) => {
setFormData({ ...formData, [e.target.name]: e.target.value });
};


const handleSubmit = async (e) => {
e.preventDefault();
const data = new FormData();
data.append('username', formData.username);
data.append('email', formData.email);
data.append('password', formData.password);
if (avatar) data.append('avatar', avatar);


try {
const res = await axios.post('http://localhost:5000/api/auth/register', data);
alert(res.data.message);
} catch (err) {
alert(err.response.data.message);
}
};


return (
<form onSubmit={handleSubmit}>
<input type="text" name="username" placeholder="Username" onChange={handleChange} />
<input type="email" name="email" placeholder="Email" onChange={handleChange} />
<input type="password" name="password" placeholder="Password" onChange={handleChange} />
<input type="file" onChange={(e) => setAvatar(e.target.files[0])} />
<button type="submit">Register</button>
</form>
);
}