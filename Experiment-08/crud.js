const { MongoClient } = require('mongodb');

const url = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(url);

async function main() {
    try {
        await client.connect();

        const db = client.db('studentDB');
        const students = db.collection('students');

        // Insert records
        await students.insertMany([
            { name: 'Harshita', age: 19, course: 'CSE' },
            { name: 'Aditi', age: 20, course: 'CSE' },
            { name: 'Rahul', age: 21, course: 'IT' }
        ]);

        console.log('Students inserted successfully');

        // Read records
        const data = await students.find().toArray();
        console.log('Student Records:', data);

        // Update record
        await students.updateOne(
            { name: 'Harshita' },
            { $set: { age: 20 } }
        );

        console.log('Student updated successfully');

        // Delete record
        await students.deleteOne({ name: 'Rahul' });

        console.log('Student deleted successfully');

    } catch (error) {
        console.log(error);
    } finally {
        await client.close();
    }
}

