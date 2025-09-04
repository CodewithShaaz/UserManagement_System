const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const sampleUsers = [
    {
        name: "John Doe",
        email: "john.doe@example.com",
        phone: "+1234567890",
        company: "Tech Solutions Inc",
        address: {
            street: "123 Main Street",
            city: "New York",
            zipcode: "10001",
            geo: {
                lat: 40.7128,
                lng: -74.0060
            }
        }
    },
    {
        name: "Jane Smith",
        email: "jane.smith@example.com",
        phone: "+1987654321",
        company: "Digital Innovations LLC",
        address: {
            street: "456 Oak Avenue",
            city: "Los Angeles",
            zipcode: "90210",
            geo: {
                lat: 34.0522,
                lng: -118.2437
            }
        }
    },
    {
        name: "Mike Johnson",
        email: "mike.johnson@example.com",
        phone: "+1555123456",
        company: "Cloud Systems Corp",
        address: {
            street: "789 Pine Road",
            city: "Chicago",
            zipcode: "60601",
            geo: {
                lat: 41.8781,
                lng: -87.6298
            }
        }
    },
    {
        name: "Sarah Wilson",
        email: "sarah.wilson@example.com",
        phone: "+1666789012",
        company: "Data Analytics Pro",
        address: {
            street: "321 Elm Street",
            city: "Houston",
            zipcode: "77001",
            geo: {
                lat: 29.7604,
                lng: -95.3698
            }
        }
    },
    {
        name: "Robert Brown",
        email: "robert.brown@example.com",
        phone: "+1777456789",
        company: "Tech Solutions Inc",
        address: {
            street: "654 Maple Lane",
            city: "Phoenix",
            zipcode: "85001",
            geo: {
                lat: 33.4484,
                lng: -112.0740
            }
        }
    },
    {
        name: "Emily Davis",
        email: "emily.davis@example.com",
        phone: "+1888567890",
        company: "Web Development Studio",
        address: {
            street: "987 Cedar Court",
            city: "Philadelphia",
            zipcode: "19101",
            geo: {
                lat: 39.9526,
                lng: -75.1652
            }
        }
    },
    {
        name: "David Miller",
        email: "david.miller@example.com",
        phone: "+1999678901",
        company: "Mobile App Solutions",
        address: {
            street: "147 Birch Boulevard",
            city: "San Antonio",
            zipcode: "78201",
            geo: {
                lat: 29.4241,
                lng: -98.4936
            }
        }
    },
    {
        name: "Lisa Anderson",
        email: "lisa.anderson@example.com",
        phone: "+1111789012",
        company: "Digital Innovations LLC",
        address: {
            street: "258 Spruce Street",
            city: "San Diego",
            zipcode: "92101",
            geo: {
                lat: 32.7157,
                lng: -117.1611
            }
        }
    }
];

const seedDatabase = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        // Clear existing users
        await User.deleteMany({});
        console.log('Cleared existing users');

        // Insert sample users
        const users = await User.insertMany(sampleUsers);
        console.log(`Seeded ${users.length} users successfully`);

        console.log('Database seeded successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

// Run seeder if this file is executed directly
if (require.main === module) {
    seedDatabase();
}

module.exports = { seedDatabase, sampleUsers };
