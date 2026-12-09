```javascript
const Test = require('../models/Test');

// @desc    Get all tests
// @route   GET /api/tests
// @access  Private
exports.getTests = async (req, res) => {
  try {
    const query = {};
    
    // If student, filter by their level
    if (req.user.role === 'student') {
      query.level = req.user.level;
    }
    
    const tests = await Test.find(query)
      .populate('createdBy', 'fullName')
      .sort({ createdAt: -1 });
    
    res.json(tests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new test
// @route   POST /api/tests
// @access  Private
exports.createTest = async (req, res) => {
  try {
    const { title, description, level, questions, duration } = req.body;
    
    const test = new Test({
      title,
      description,
      level,
      questions,
      duration,
      createdBy: req.user._id
    });
    
    await test.save();
    res.status(201).json(test);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
```