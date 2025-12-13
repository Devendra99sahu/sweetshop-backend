import Sweet from "../models/Sweet.js";

// GET all sweets
export const getSweets = async (req, res) => {
  try {
    const sweets = await Sweet.find();
    res.json(sweets);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ADD new sweet
export const addSweet = async (req, res) => {
  try {
    const sweet = new Sweet(req.body);
    await sweet.save();
    res.status(201).json(sweet);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE sweet
export const deleteSweet = async (req, res) => {
  try {
    await Sweet.findByIdAndDelete(req.params.id);
    res.json({ message: "Sweet deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE sweet
export const updateSweet = async (req, res) => {
  try {
    const updatedSweet = await Sweet.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updatedSweet);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
