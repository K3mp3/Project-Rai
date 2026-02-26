import mongoose from 'mongoose'

const artistSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  bio: {
    type: String,
    required: false,
  },
  imageUrl: {
    type: String,
    required: false,
  },
  genres: [{
    type: String,
  }],
}, { timestamps: true })

export const Artist = mongoose.models.Artist || mongoose.model('Artist', artistSchema)
