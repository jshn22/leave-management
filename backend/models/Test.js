import mongoose from 'mongoose';

const testSchema = new mongoose.Schema({
  // ...existing code...
  level: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced'],
    required: true,
    default: 'beginner'
  },
  // ...existing code...
});

const Test = mongoose.model('Test', testSchema);

export default Test;