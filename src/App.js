import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ContactForm from './components/ContactForm';
import ContactList from './components/ContactList';
import './App.css';

const API_URL = 'http://localhost:8080/api/contacts';

function App() {
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const fetchContacts = async () => {
        setLoading(true);
        try {
            const response = await axios.get(API_URL);
            setContacts(response.data);
            setError('');
        } catch (err) {
            setError('Failed to fetch contacts');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const addContact = async (contact) => {
        try {
            const response = await axios.post(API_URL, contact);
            setContacts([...contacts, response.data]);
            return { success: true };
        } catch (err) {
            if (err.response && err.response.data) {
                return { success: false, error: err.response.data };
            }
            return { success: false, error: { general: 'Failed to add contact' } };
        }
    };

    const deleteContact = async (id) => {
        try {
            await axios.delete(`${API_URL}/${id}`);
            setContacts(contacts.filter(contact => contact.id !== id));
            return { success: true };
        } catch (err) {
            console.error('Delete failed:', err);
            return { success: false, error: 'Failed to delete contact' };
        }
    };

    useEffect(() => {
        fetchContacts();
    }, []);

    return (
        <div className="App">
            <header className="App-header">
                <h1>📒 Contact Management System</h1>
            </header>
            
            <div className="container">
                <div className="left-panel">
                    <h2>Add New Contact</h2>
                    <ContactForm onSubmit={addContact} />
                </div>
                
                <div className="right-panel">
                    <h2>Contact List ({contacts.length})</h2>
                    {loading && <p className="loading">Loading...</p>}
                    {error && <p className="error">{error}</p>}
                    <ContactList 
                        contacts={contacts} 
                        onDelete={deleteContact}
                    />
                </div>
            </div>
        </div>
    );
}

export default App;