import mongoose from 'mongoose';

const locationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  category: { 
    type: String, 
    required: true,
    enum: ['Academic Block', 'Hostel', 'Library', 'Cafeteria', 'Laboratory', 'Sports Complex', 'Parking', 'Medical', 'Administration', 'Gate']
  },
  image: { type: String },
  coordinates: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true }
  },
  status: {
    type: String,
    enum: ["Open", "Closed", "Under Maintenance"],
    default: "Open"
  },
  openingHours: { type: String },
  contactInfo: { type: String }
}, { timestamps: true });

const Location = mongoose.model('Location', locationSchema);
export default Location;
