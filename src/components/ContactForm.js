import React, { useState } from 'react';
import './ContactForm.css';

const ContactForm = ({ onSubmit }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        category: ''
    });
    
    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);
    const [serverErrors, setServerErrors] = useState({});

    const categories = ['Friend', 'Work', 'Family', 'Other'];

    const validateForm = () => {
        const newErrors = {};
        
        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }
        
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Invalid email format';
        }
        
        if (!formData.category) {
            newErrors.category = 'Category is required';
        }
        
        return newErrors;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        if (errors[name]) {
            setErrors({ ...errors, [name]: '' });
        }
        if (serverErrors[name]) {
            setServerErrors({ ...serverErrors, [name]: '' });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const validationErrors = validateForm();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        
        setSubmitting(true);
        setServerErrors({});
        
        const result = await onSubmit(formData);
        
        if (result.success) {
            setFormData({ name: '', email: '', category: '' });
            setErrors({});
        } else {
            setServerErrors(result.error);
        }
        
        setSubmitting(false);
    };

    return (
        <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
                <label htmlFor="name">Name *</label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    className={errors.name || serverErrors.name ? 'error-input' : ''}
                />
                {errors.name && <span className="error-text">{errors.name}</span>}
                {serverErrors.name && <span className="error-text">{serverErrors.name}</span>}
            </div>

            <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter email address"
                    className={errors.email || serverErrors.email ? 'error-input' : ''}
                />
                {errors.email && <span className="error-text">{errors.email}</span>}
                {serverErrors.email && <span className="error-text">{serverErrors.email}</span>}
            </div>

            <div className="form-group">
                <label htmlFor="category">Category *</label>
                <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className={errors.category ? 'error-input' : ''}
                >
                    <option value="">Select category</option>
                    {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                </select>
                {errors.category && <span className="error-text">{errors.category}</span>}
            </div>

            <button type="submit" disabled={submitting} className="submit-btn">
                {submitting ? 'Adding...' : 'Add Contact'}
            </button>
        </form>
    );
};

export default ContactForm;