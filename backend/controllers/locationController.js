import Location from '../models/Location.js';

export const getLocations = async (req, res) => {
  try {
    const filter = {};
    if (req.query.category) filter.category = req.query.category;
    if (req.query.search) filter.name = { $regex: req.query.search, $options: 'i' };

    const locations = await Location.find(filter);
    res.json(locations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getLocationById = async (req, res) => {
  try {
    const location = await Location.findById(req.params.id);
    if (location) res.json(location);
    else res.status(404).json({ message: 'Location not found' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createLocation = async (req, res) => {
  try {
    const location = new Location(req.body);
    const createdLocation = await location.save();
    res.status(201).json(createdLocation);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateLocation = async (req, res) => {
  try {
    const location = await Location.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (location) res.json(location);
    else res.status(404).json({ message: 'Location not found' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteLocation = async (req, res) => {
  try {
    const location = await Location.findByIdAndDelete(req.params.id);
    if (location) res.json({ message: 'Location removed' });
    else res.status(404).json({ message: 'Location not found' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
