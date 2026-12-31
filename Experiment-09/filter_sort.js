const { MongoClient } = require('mongodb');

const url = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(url);

async function main() {
    try {
        await client.connect();

        const db = client.db('studentDB');
        const students = db.collection('students');

        // Insert sample records
        await students.insertMany([
            { name: 'Harshita', age: 19, marks: 85 },
            { name: 'Aditi', age: 20, marks: 90 },
            { name: 'Rahul', age: 21, marks: 75 },
            { name: 'Priya', age: 19, marks: 95 }
        ]);

        // Filter students
        const result = await students.find({ age: 19 }).toArray();
        console.log('Filtered Students:', result);

        // Sort students by marks
        const sorted = await students.find().sort({ marks: -1 }).toArray();
        console.log('Sorted Students:', sorted);

    } catch (error) {
        console.log(error);
    } finally {
        await client.close();
    }
}

main();