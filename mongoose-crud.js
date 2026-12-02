import 'dotenv/config';
import mongoose from 'mongoose';
import Student from './models/Student.js';

await mongoose.connect(process.env.MONGO_URI);

console.log("MongoDB Connected");

await Student.create({
    name: 'Ravi',
    age: 22,
    grade: 'B'
});

await Student.insertMany([
    { name: 'Sara', age: 20, grade: 'A' },
    { name: 'Mina', age: 23, grade: 'C' }
]);

console.log(await Student.find());

console.log(
    await Student.find({ age: { $gt: 20 } })
);

const sara = await Student.findOne({ name: 'Sara' });

await Student.findByIdAndUpdate(
    sara._id,
    { grade: 'B' },
    { returnDocument: 'after', runValidators: true }
);

await Student.updateMany(
    { grade: 'C' },
    { $inc: { age: 1 } }
);


await Student.findByIdAndDelete(sara._id);

await Student.deleteMany({ grade: 'C' });

console.log("All CRUD Operations Completed");

await mongoose.disconnect();