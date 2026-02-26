import { Artist } from '../../models/Artist'

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')

  try {
    // Try to find by ID if it's a valid ObjectId
    if (id && id.match(/^[0-9a-fA-F]{24}$/)) {
       const artist = await Artist.findById(id)
       if (artist) {
         return { success: true, data: artist }
       }
    }
    
    // Fallback logic for demo IDs (1, 2, 3...)
    const fallbackArtists = [
      {
        _id: '1',
        name: 'Dennis Jay',
        imageUrl: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=1780&auto=format&fit=crop',
        bio: 'Electronic music producer based in London. Creating deep soundscapes since 2015.',
        genres: ['House', 'Techno'],
        shows: [
          { name: 'Deep Vibes', day: 'Mo - Fri', time: '5:00PM - 6:30PM', color: 'bg-indigo-600' },
          { name: 'Late Night', day: 'Sat', time: '11:00PM - 1:00AM', color: 'bg-purple-600' }
        ]
      },
      {
        _id: '2',
        name: 'Guy Patterson',
        imageUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=1780&auto=format&fit=crop',
        bio: 'Jazz enthusiast turned electronic artist. Blending saxophone with synthesizers.',
        genres: ['Jazz', 'Lofi'],
        shows: [
          { name: 'Morning Coffee', day: 'Daily', time: '8:00AM - 10:00AM', color: 'bg-orange-500' }
        ]
      },
      {
        _id: '3',
        name: 'Becca',
        imageUrl: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=1887&auto=format&fit=crop',
        bio: 'Singer-songwriter with a soulful voice. Bringing emotions to the digital world.',
        genres: ['R&B', 'Soul'],
        shows: [
          { name: 'Soul Sessions', day: 'Wed', time: '8:00PM - 9:30PM', color: 'bg-pink-600' }
        ]
      },
      {
        _id: '4',
        name: 'Jose Nash',
        imageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1887&auto=format&fit=crop',
        bio: 'Coffee break and vinyls. Collecting rare records from around the globe.',
        genres: ['Deep House', 'Vinyl'],
        shows: [
          { name: 'Vinyl Only', day: 'Fri', time: '6:00PM - 8:00PM', color: 'bg-amber-600' }
        ]
      },
      {
        _id: '5',
        name: 'Chamonix',
        imageUrl: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=1780&auto=format&fit=crop',
        bio: 'Atmospheric soundscapes from the mountains. Inspired by nature.',
        genres: ['Ambient', 'Chillout'],
        shows: [
          { name: 'Chillout Zone', day: 'Sun', time: '2:00PM - 4:00PM', color: 'bg-teal-600' }
        ]
      },
      {
        _id: '6',
        name: 'Ian Schmidt',
        imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1887&auto=format&fit=crop',
        bio: 'Since the very beginning of his extended DJ career, Ian has always been one of the most dedicated and faithful ambassadors for quality Deep House. Apart from holding residencies in some of the most frequented locations of the island, he is an internationally requested DJ and the intro keeps going, revealing interesting things about this DJ.',
        genres: ['Deep House', 'Techno'],
        shows: [
          { name: 'Deep Vibes', day: 'Mo - Fri', time: '5:00PM - 6:30PM', color: 'bg-indigo-600' },
          { name: 'Warm-up Time', day: 'Tue - Wed - Fri', time: '9:00PM - 11:00PM', color: 'bg-blue-600' },
          { name: 'Sundaez', day: 'Sun', time: '6:00PM - 7:00PM', color: 'bg-violet-600' }
        ]
      }
    ]

    const artist = fallbackArtists.find(a => a._id === id)
    if (artist) {
      return { success: true, data: artist }
    }
    
    throw createError({ statusCode: 404, statusMessage: 'Artist not found' })
    
  } catch (e) {
    throw createError({ statusCode: 404, statusMessage: 'Artist not found' })
  }
})
