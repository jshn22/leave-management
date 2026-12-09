import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  // ...existing code...
  level: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced'],
    default: 'beginner'
  },
  // ...existing code...
});

const User = mongoose.model('User', userSchema);

export default User;