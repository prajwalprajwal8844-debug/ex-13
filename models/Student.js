import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    age: {
        type: Number,
        min: 5,
        max: 100
    },
    grade: {
        type: String,
        enum: ['A', 'B', 'C', 'D'],
        required: true
    }
});

export default mongoose.model('Student', studentSchema);