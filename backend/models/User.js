const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true,
        minlength: [2, 'Name must be at least 2 characters long'],
        maxlength: [50, 'Name cannot exceed 50 characters']
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true,
        trim: true,
        match: [
            /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
            'Please enter a valid email address'
        ]
    },
    phone: {
        type: String,
        required: [true, 'Phone number is required'],
        trim: true,
        match: [
            /^[\+]?[1-9][\d]{0,15}$/,
            'Please enter a valid phone number'
        ]
    },
    company: {
        type: String,
        required: [true, 'Company is required'],
        trim: true,
        maxlength: [100, 'Company name cannot exceed 100 characters']
    },
    address: {
        street: {
            type: String,
            required: [true, 'Street address is required'],
            trim: true,
            maxlength: [200, 'Street address cannot exceed 200 characters']
        },
        city: {
            type: String,
            required: [true, 'City is required'],
            trim: true,
            maxlength: [50, 'City name cannot exceed 50 characters']
        },
        zipcode: {
            type: String,
            required: [true, 'Zipcode is required'],
            trim: true,
            match: [
                /^\d{5}(-\d{4})?$/,
                'Please enter a valid zipcode (e.g., 12345 or 12345-6789)'
            ]
        },
        geo: {
            lat: {
                type: Number,
                required: [true, 'Latitude is required'],
                min: [-90, 'Latitude must be between -90 and 90'],
                max: [90, 'Latitude must be between -90 and 90']
            },
            lng: {
                type: Number,
                required: [true, 'Longitude is required'],
                min: [-180, 'Longitude must be between -180 and 180'],
                max: [180, 'Longitude must be between -180 and 180']
            }
        }
    }
}, {
    timestamps: true
});

// Indexes for better performance
userSchema.index({ email: 1 });
userSchema.index({ name: 1 });
userSchema.index({ company: 1 });

// Instance method to get full address
userSchema.methods.getFullAddress = function() {
    return `${this.address.street}, ${this.address.city}, ${this.address.zipcode}`;
};

// Static method to find users by company
userSchema.statics.findByCompany = function(company) {
    return this.find({ company: new RegExp(company, 'i') });
};

module.exports = mongoose.model('User', userSchema);
