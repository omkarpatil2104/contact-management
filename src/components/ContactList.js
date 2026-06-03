import React from 'react';
import './ContactList.css';

const ContactList = ({ contacts, onDelete }) => {
    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this contact?')) {
            await onDelete(id);
        }
    };

    if (contacts.length === 0) {
        return (
            <div className="no-contacts">
                <p>No contacts found. Add your first contact!</p>
            </div>
        );
    }

    return (
        <div className="contact-list">
            <table className="contact-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Category</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {contacts.map((contact) => (
                        <tr key={contact.id}>
                            <td>{contact.id}</td>
                            <td>{contact.name}</td>
                            <td>{contact.email}</td>
                            <td>
                                <span className={`category-badge category-${contact.category.toLowerCase()}`}>
                                    {contact.category}
                                </span>
                            </td>
                            <td>
                                <button 
                                    onClick={() => handleDelete(contact.id)}
                                    className="delete-btn"
                                >
                                     Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ContactList;