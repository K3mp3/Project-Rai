export const usePlayer = () => {
  const isPlaying = useState('isPlaying', () => false)
  const currentSong = useState('currentSong', () => null as { title: string, artist: string, coverUrl: string, url: string } | null)
  const volume = useState('volume', () => 0.5)
  const audio = useState<HTMLAudioElement | null>('audio', () => null)

  const togglePlay = () => {
    if (audio.value) {
      if (isPlaying.value) {
        audio.value.pause()
      } else {
        audio.value.play()
      }
      isPlaying.value = !isPlaying.value
    }
  }

  const setSong = (song: any) => {
    currentSong.value = song
    isPlaying.value = true
    // In a real app, this would initialize audio
  }

  return {
    isPlaying,
    currentSong,
    volume,
    togglePlay,
    setSong
  }
}
