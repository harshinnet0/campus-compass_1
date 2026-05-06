import RouteModel from '../models/Route.js';

export const getRoutes = async (req, res) => {
  try {
    const routes = await RouteModel.find().populate('startLocation endLocation');
    res.json(routes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createRoute = async (req, res) => {
  try {
    const route = new RouteModel(req.body);
    const createdRoute = await route.save();
    res.status(201).json(createdRoute);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
