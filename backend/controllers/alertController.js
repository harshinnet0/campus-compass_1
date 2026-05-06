import Alert from '../models/Alert.js';

export const getAlerts = async (req, res) => {
  try {
    const alerts = await Alert.find({ active: true }).sort({ createdAt: -1 });
    res.json(alerts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createAlert = async (req, res) => {
  try {
    const alert = new Alert(req.body);
    const createdAlert = await alert.save();
    res.status(201).json(createdAlert);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteAlert = async (req, res) => {
  try {
    const alert = await Alert.findByIdAndDelete(req.params.id);
    if (alert) res.json({ message: 'Alert removed' });
    else res.status(404).json({ message: 'Alert not found' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
