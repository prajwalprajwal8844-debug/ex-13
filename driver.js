import 'dotenv/config';
import { MongoClient } from 'mongodb';

const client = new MongoClient(process.env.MONGO_URI);

async function main() {
    await client.connect();

    console.log("MongoDB Connected");

    const db = client.db('school');
    const students = db.collection('students');

    // Insert
    await students.insertOne({
        name: 'Alex',
        age: 21,
        grade: 'A'
    });

    console.log("Student Inserted");

    // Read
    const data = await students.find({ grade: 'A' }).toArray();
    console.log(data);

    // Update
    await students.updateOne(
        { name: 'Alex' },
        { $set: { age: 22 } }
    );

    console.log("Student Updated");

    // Delete
    await students.deleteOne({ name: 'Alex' });

    console.log("Student Deleted");

    await client.close();
}

main();
