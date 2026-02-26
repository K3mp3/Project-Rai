import { Station } from '../models/Station'
import { Song } from '../models/Song'

export default defineNitroPlugin(async () => {
  try {
    const stationCount = await Station.countDocuments()
    if (stationCount === 0) {
      console.log('Seeding database...')
      
      const stations = [
        {
          name: 'Deep Vibes',
          description: 'The best deep house tracks selected by AI.',
          genre: 'House',
          imageUrl: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=2070&auto=format&fit=crop',
          status: 'live'
        },
        {
          name: 'Chill Lofi',
          description: 'Relaxing beats to study/work to.',
          genre: 'Lofi',
          imageUrl: 'https://images.unsplash.com/photo-1516280440614-6697288d5d38?q=80&w=2070&auto=format&fit=crop',
          status: 'live'
        },
        {
          name: 'Neon Nights',
          description: 'Synthwave and retrowave hits.',
          genre: 'Synthwave',
          imageUrl: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop',
          status: 'live'
        },
        {
          name: 'Techno Bunker',
          description: 'Underground techno from Berlin.',
          genre: 'Techno',
          imageUrl: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=2070&auto=format&fit=crop',
          status: 'live'
        }
      ]
      
      await Station.insertMany(stations)
      console.log('Database seeded successfully!')
    }
  } catch (e) {
    console.error('Error seeding database:', e)
  }
})
