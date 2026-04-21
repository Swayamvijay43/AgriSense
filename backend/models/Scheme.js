import mongoose from 'mongoose';

const schemeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Scheme title is required'],
    trim: true
  },
  ministry: {
    type: String,
    required: [true, 'Ministry name is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    trim: true
  },
  officialLink: {
    type: String,
    required: [true, 'Official link is required'],
    trim: true
  }
}, {
  timestamps: true
});

export default mongoose.model('Scheme', schemeSchema);

