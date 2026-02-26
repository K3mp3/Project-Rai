import { Artist } from '../models/Artist'

export default defineEventHandler(async (event) => {
  try {
    const artists = await Artist.find().sort({ name: 1 }).maxTimeMS(2000)
    
    if (artists && artists.length > 0) {
      return {
        success: true,
        data: artists
      }
    }
    throw new Error('No artists found')
  } catch (e) {
    console.warn('MongoDB query failed or empty, returning fallback data for artists:', e.message)
    // Fallback data
    return {
      success: true,
      data: [
        {
          _id: '1',
          name: 'Dennis Jay',
          imageUrl: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=1780&auto=format&fit=crop',
          bio: 'Electronic music producer based in London.',
          genres: ['House', 'Techno']
        },
        {
          _id: '2',
          name: 'Guy Patterson',
          imageUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=1780&auto=format&fit=crop',
          bio: 'Jazz enthusiast turned electronic artist.',
          genres: ['Jazz', 'Lofi']
        },
        {
          _id: '3',
          name: 'Becca',
          imageUrl: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=1887&auto=format&fit=crop',
          bio: 'Singer-songwriter with a soulful voice.',
          genres: ['R&B', 'Soul']
        },
        {
          _id: '4',
          name: 'Jose Nash',
          imageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1887&auto=format&fit=crop',
          bio: 'Coffee break and vinyls.',
          genres: ['Deep House', 'Vinyl']
        },
        {
          _id: '5',
          name: 'Chamonix',
          imageUrl: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=1780&auto=format&fit=crop',
          bio: 'Atmospheric soundscapes from the mountains.',
          genres: ['Ambient', 'Chillout']
        },
        {
          _id: '6',
          name: 'Ian Schmidt',
          imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1887&auto=format&fit=crop',
          bio: 'Since the very beginning of his extended DJ career, Ian has always been one of the most dedicated and faithful ambassadors for quality Deep House.',
          genres: ['Deep House', 'Techno']
        }
      ]
    }
  }
})
