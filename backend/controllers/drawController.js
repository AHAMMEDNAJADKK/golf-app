import User from "../models/User.js";
import Draw from "../models/Draw.js";

// 🔢 Generate 5 random numbers
const generateRandomNumbers = () => {
  const nums = new Set();

  while (nums.size < 5) {
    nums.add(Math.floor(Math.random() * 45) + 1);
  }

  return Array.from(nums);
};

// 🎯 Match calculation
const getMatchCount = (userScores, drawNumbers) => {
  const values = userScores.map(s => s.value);
  return values.filter(num => drawNumbers.includes(num)).length;
};



// 🚀 RUN DRAW (SAVE IN DB)
export const runDraw = async (req, res) => {
  try {
    const users = await User.find({ isSubscribed: true });

    const drawNumbers = generateRandomNumbers();

    const results = [];

    users.forEach(user => {
      const matchCount = getMatchCount(user.scores, drawNumbers);

      if (matchCount >= 3) {
        results.push({
          userId: user._id,
          matchCount,
          prizeType: `${matchCount}-match`
        });
      }
    });

    const draw = await Draw.create({
      drawNumbers,
      results,
      isPublished: false   // important
    });

    res.json(draw);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



// 🧪 SIMULATE DRAW (NO SAVE)
export const simulateDraw = async (req, res) => {
  try {
    const users = await User.find({ isSubscribed: true });

    const drawNumbers = generateRandomNumbers();

    const results = [];

    users.forEach(user => {
      const matchCount = getMatchCount(user.scores, drawNumbers);

      if (matchCount >= 3) {
        results.push({
          userId: user._id,
          matchCount,
          prizeType: `${matchCount}-match`
        });
      }
    });

    res.json({
      drawNumbers,
      results,
      simulation: true
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



// 📢 PUBLISH DRAW
export const publishDraw = async (req, res) => {
  try {
    const draw = await Draw.findById(req.params.id);

    if (!draw) {
      return res.status(404).json({ msg: "Draw not found" });
    }

    draw.isPublished = true;

    await draw.save();

    res.json({
      msg: "Draw published successfully",
      draw
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};