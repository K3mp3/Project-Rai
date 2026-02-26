import mongoose from 'mongoose'

const songSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  artist: {
    type: String,
    required: true,
  },
  album: {
    type: String,
    required: false,
  },
  duration: {
    type: Number, // in seconds
    required: true,
  },
  url: {
    type: String, // Stream URL
    required: true,
  },
  coverUrl: {
    type: String, // Album art
    required: false,
  },
  genre: {
    type: String,
    required: false,
  },
}, { timestamps: true })

export const Song = mongoose.models.Song || mongoose.model('Song', songSchema)
