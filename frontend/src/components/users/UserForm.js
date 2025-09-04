import React, { useState } from 'react';

const UserForm = ({ user, onSubmit, loading, submitText = 'Save User' }) => {
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    company: user?.company || '',
    address: {
      street: user?.address?.street || '',
      city: user?.address?.city || '',
      zipcode: user?.address?.zipcode || '',
      geo: {
        lat: user?.address?.geo?.lat || '',
        lng: user?.address?.geo?.lng || ''
      }
    }
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Phone validation
    const phoneRegex = /^[+]?[1-9][\d]{0,15}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    // Company validation
    if (!formData.company.trim()) {
      newErrors.company = 'Company is required';
    }

    // Address validation
    if (!formData.address.street.trim()) {
      newErrors['address.street'] = 'Street address is required';
    }

    if (!formData.address.city.trim()) {
      newErrors['address.city'] = 'City is required';
    }

    const zipcodeRegex = /^\d{5}(-\d{4})?$/;
    if (!formData.address.zipcode.trim()) {
      newErrors['address.zipcode'] = 'Zipcode is required';
    } else if (!zipcodeRegex.test(formData.address.zipcode)) {
      newErrors['address.zipcode'] = 'Please enter a valid zipcode (e.g., 12345 or 12345-6789)';
    }

    // Geo coordinates validation
    const lat = parseFloat(formData.address.geo.lat);
    const lng = parseFloat(formData.address.geo.lng);

    if (!formData.address.geo.lat || isNaN(lat)) {
      newErrors['address.geo.lat'] = 'Latitude is required';
    } else if (lat < -90 || lat > 90) {
      newErrors['address.geo.lat'] = 'Latitude must be between -90 and 90';
    }

    if (!formData.address.geo.lng || isNaN(lng)) {
      newErrors['address.geo.lng'] = 'Longitude is required';
    } else if (lng < -180 || lng > 180) {
      newErrors['address.geo.lng'] = 'Longitude must be between -180 and 180';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name.includes('.')) {
      const [parent, child, grandchild] = name.split('.');
      if (grandchild) {
        setFormData(prev => ({
          ...prev,
          [parent]: {
            ...prev[parent],
            [child]: {
              ...prev[parent][child],
              [grandchild]: value
            }
          }
        }));
      } else {
        setFormData(prev => ({
          ...prev,
          [parent]: {
            ...prev[parent],
            [child]: value
          }
        }));
      }
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    // Convert lat/lng to numbers
    const submitData = {
      ...formData,
      address: {
        ...formData.address,
        geo: {
          lat: parseFloat(formData.address.geo.lat),
          lng: parseFloat(formData.address.geo.lng)
        }
      }
    };

    onSubmit(submitData);
  };

  return (
    <form onSubmit={handleSubmit} className="user-form">
      <div className="form-section">
        <h3 className="section-title">Personal Information</h3>
        
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="name" className="form-label">
              Full Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`form-input ${errors.name ? 'error' : ''}`}
              placeholder="Enter full name"
            />
            {errors.name && <div className="form-error">{errors.name}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email Address *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`form-input ${errors.email ? 'error' : ''}`}
              placeholder="Enter email address"
            />
            {errors.email && <div className="form-error">{errors.email}</div>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="phone" className="form-label">
              Phone Number *
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className={`form-input ${errors.phone ? 'error' : ''}`}
              placeholder="Enter phone number"
            />
            {errors.phone && <div className="form-error">{errors.phone}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="company" className="form-label">
              Company *
            </label>
            <input
              type="text"
              id="company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              className={`form-input ${errors.company ? 'error' : ''}`}
              placeholder="Enter company name"
            />
            {errors.company && <div className="form-error">{errors.company}</div>}
          </div>
        </div>
      </div>

      <div className="form-section">
        <h3 className="section-title">Address Information</h3>
        
        <div className="form-group">
          <label htmlFor="street" className="form-label">
            Street Address *
          </label>
          <input
            type="text"
            id="street"
            name="address.street"
            value={formData.address.street}
            onChange={handleChange}
            className={`form-input ${errors['address.street'] ? 'error' : ''}`}
            placeholder="Enter street address"
          />
          {errors['address.street'] && <div className="form-error">{errors['address.street']}</div>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="city" className="form-label">
              City *
            </label>
            <input
              type="text"
              id="city"
              name="address.city"
              value={formData.address.city}
              onChange={handleChange}
              className={`form-input ${errors['address.city'] ? 'error' : ''}`}
              placeholder="Enter city"
            />
            {errors['address.city'] && <div className="form-error">{errors['address.city']}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="zipcode" className="form-label">
              Zipcode *
            </label>
            <input
              type="text"
              id="zipcode"
              name="address.zipcode"
              value={formData.address.zipcode}
              onChange={handleChange}
              className={`form-input ${errors['address.zipcode'] ? 'error' : ''}`}
              placeholder="Enter zipcode"
            />
            {errors['address.zipcode'] && <div className="form-error">{errors['address.zipcode']}</div>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="lat" className="form-label">
              Latitude *
            </label>
            <input
              type="number"
              step="any"
              id="lat"
              name="address.geo.lat"
              value={formData.address.geo.lat}
              onChange={handleChange}
              className={`form-input ${errors['address.geo.lat'] ? 'error' : ''}`}
              placeholder="Enter latitude (-90 to 90)"
            />
            {errors['address.geo.lat'] && <div className="form-error">{errors['address.geo.lat']}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="lng" className="form-label">
              Longitude *
            </label>
            <input
              type="number"
              step="any"
              id="lng"
              name="address.geo.lng"
              value={formData.address.geo.lng}
              onChange={handleChange}
              className={`form-input ${errors['address.geo.lng'] ? 'error' : ''}`}
              placeholder="Enter longitude (-180 to 180)"
            />
            {errors['address.geo.lng'] && <div className="form-error">{errors['address.geo.lng']}</div>}
          </div>
        </div>
      </div>

      <div className="form-actions">
        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary btn-lg"
        >
          {loading ? (
            <>
              <div className="spinner"></div>
              Saving...
            </>
          ) : (
            submitText
          )}
        </button>
      </div>
    </form>
  );
};

export default UserForm;
