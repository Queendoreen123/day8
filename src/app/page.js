'use client'
import { useEffect, useState } from 'react';

export default function UsersPage() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    // ✅ Fetch all users
    const fetchUsers = async () => {
        try {
            const res = await fetch('/api/users');
            const data = await res.json();
            setUsers(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    // ✅ Get user by ID
    const getUserById = async (id) => {
        try {
            const res = await fetch(`/api/users/${id}`);
            const data = await res.json();
            alert(`User: ${data.name} (${data.email})`);
        } catch (error) {
            console.error(error);
        }
    };

    // ✅ Update user
    const updateUser = async (id) => {
        try {
            const res = await fetch(`/api/users/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: 'Updated Name',
                    email: 'updated@mail.com',
                }),
            });

            const data = await res.json();
            console.log('Updated:', data);

            fetchUsers(); // refresh list
        } catch (error) {
            console.error(error);
        }
    };

    // ✅ Delete user
    const deleteUser = async (id) => {
        try {
            await fetch(`/api/users/${id}`, {
                method: 'DELETE',
            });

            fetchUsers(); // refresh list
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    if (loading) return <p>Loading...</p>;

    return (
        <div>
            <h1>Users List</h1>

            <table border="10">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {users.map((u) => (
                        <tr key={u.id}>
                            <td>{u.id}</td>
                            <td>{u.name}</td>
                            <td>{u.email}</td>
                            <td>
                                <button onClick={() => getUserById(u.id)}>
                                    View
                                </button>

                                <button onClick={() => updateUser(u.id)}>
                                    Update
                                </button>

                                <button onClick={() => deleteUser(u.id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}