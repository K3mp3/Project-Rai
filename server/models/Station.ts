import mongoose from 'mongoose'

const stationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  genre: {
    type: String,
    required: true,
  },
  imageUrl: {
    type: String,
    required: false,
  },
  currentSong: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Song',
    required: false,
  },
  status: {
    type: String,
    enum: ['live', 'offline'],
    default: 'offline',
  },
}, { timestamps: true })

export const Station = mongoose.models.Station || mongoose.model('Station', stationSchema)
