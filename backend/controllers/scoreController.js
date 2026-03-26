import User from "../models/User.js";

// ADD SCORE
export const addScore = async (req, res) => {
  try {
    const userId = req.user.id;
    const { value } = req.body;

    if (value < 1 || value > 45) {
      return res.status(400).json({ msg: "Score must be between 1-45" });
    }

    const user = await User.findById(userId);

    // Add new score
    user.scores.push({
      value,
      date: new Date()
    });

    // Keep only last 5
    if (user.scores.length > 5) {
      user.scores.shift(); // remove oldest
    }

    await user.save();

    res.json({ msg: "Score added", scores: user.scores });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// GET SCORES
export const getScores = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    // reverse (latest first)
    const scores = user.scores.sort((a, b) => new Date(b.date) - new Date(a.date));

    res.json(scores);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};