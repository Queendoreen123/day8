"use client";
import{useState}from "react"

const [name, setName] = useState('');
const [email, setEmail] = useState('');

const handleCreate = async (e) => {
    e.preventDefault();
    try {
        const res = await fetch('/api/users', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email }),
        });
        const data = await res.json();
        console.log('Created:', data);
        setName('');
        setEmail('');
        fetchUsers(); // Refresh table
    } catch (err) {
        console.error(err);
    }
};