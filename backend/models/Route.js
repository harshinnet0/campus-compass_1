import mongoose from 'mongoose';

const routeSchema = new mongoose.Schema({
  startLocation: { type: mongoose.Schema.Types.ObjectId, ref: 'Location', required: true },
  endLocation: { type: mongoose.Schema.Types.ObjectId, ref: 'Location', required: true },
  path: [{
    lat: { type: Number },
    lng: { type: Number }
  }],
  distance: { type: Number },
  estimatedTime: { type: Number }
}, { timestamps: true });

const Route = mongoose.model('Route', routeSchema);
export default Route;
