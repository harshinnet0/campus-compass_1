import mongoose from 'mongoose';

const alertSchema = new mongoose.Schema({
  title: { type: String, required: true },
  message: { type: String, required: true },
  type: {
    type: String,
    enum: ['Emergency', 'Event', 'Maintenance', 'General'],
    default: 'General'
  },
  active: { type: Boolean, default: true }
}, { timestamps: true });

const Alert = mongoose.model('Alert', alertSchema);
export default Alert;
