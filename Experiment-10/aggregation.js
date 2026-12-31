const { MongoClient } = require('mongodb');

const url = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(url);

async function main() {
    try {
        await client.connect();

        const db = client.db('studentDB');
        const students = db.collection('students');

        const result = await students.aggregate([
            {
                $group: {
                    _id: '$course',
                    averageMarks: { $avg: '$marks' },
                    totalStudents: { $sum: 1 }
                }
            }
        ]).toArray();

        console.log('Aggregation Result:', result);

    } catch (error) {
        console.log(error);
    } finally {
        await client.close();
    }
}

main();