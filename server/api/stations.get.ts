import { Station } from "../models/Station";

export default defineEventHandler(async (event) => {
  try {
    // Try to fetch from DB with a timeout or check connection status
    // For simplicity, we just try-catch the query
    const stations = await Station.find()
      .sort({ createdAt: -1 })
      .maxTimeMS(2000);

    if (stations && stations.length > 0) {
      return {
        success: true,
        data: stations,
      };
    }
    throw new Error("No stations found");
  } catch (e) {
    console.warn(
      "MongoDB query failed or empty, returning fallback data:",
      e.message,
    );
    // Fallback data
    return {
      success: true,
      data: [
        {
          _id: "1",
          name: "Deep Vibes (Fallback)",
          description: "The best deep house tracks selected by AI.",
          genre: "House",
          imageUrl:
            "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=2070&auto=format&fit=crop",
          listeners: 1240,
        },
        {
          _id: "2",
          name: "Chill Lofi (Fallback)",
          description: "Relaxing beats to study/work to.",
          genre: "Lofi",
          imageUrl:
            "https://images.unsplash.com/photo-1516280440614-6697288d5d38?q=80&w=2070&auto=format&fit=crop",
          listeners: 890,
        },
        {
          _id: "3",
          name: "Neon Nights (Fallback)",
          description: "Synthwave and retrowave hits.",
          genre: "Synthwave",
          imageUrl:
            "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop",
          listeners: 3400,
        },
        {
          _id: "4",
          name: "Techno Bunker (Fallback)",
          description: "Underground techno from Berlin.",
          genre: "Techno",
          imageUrl:
            "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=2070&auto=format&fit=crop",
          listeners: 560,
        },
      ],
    };
  }
});
