import { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';

const AudioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState([80]);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Placeholder URL - This is a copyright-free nasheed/naat example or placeholder
  // User should replace this with their actual Naat file URL
  const audioUrl = "https://cdn.islamic.network/quran/audio/128/ar.alafasy/1.mp3"; // Using Surah Al-Fatiha as a safe, beautiful placeholder

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume[0] / 100;
    }
  }, [volume]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleVolumeChange = (value: number[]) => {
      setVolume(value);
      if (audioRef.current) {
          audioRef.current.volume = value[0] / 100;
      }
  };

  return (
    <div className="w-full bg-emerald-950 text-emerald-50 py-2 border-b border-emerald-800/50 flex items-center justify-center relative z-[60]">
       <div className="container mx-auto px-4 flex items-center justify-between sm:justify-center gap-4">
           {/* Audio Element */}
           <audio ref={audioRef} src={audioUrl} loop />
           
           <div className="flex items-center gap-3 w-full sm:w-auto justify-center">
              <span className="font-urdu text-sm hidden sm:inline-block text-emerald-100/90 tracking-wide">
                 روحانی سکون - تلاوت / نعت
              </span>
              
              <div className="flex items-center gap-2 bg-emerald-900/50 rounded-full px-2 py-1 border border-emerald-800/50">
                <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-6 w-6 text-emerald-100 hover:text-white hover:bg-emerald-800 rounded-full"
                    onClick={togglePlay}
                >
                    {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3 pl-0.5" />}
                </Button>

                <div className="flex items-center gap-2 group">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 text-emerald-100 hover:text-white hover:bg-emerald-800 rounded-full"
                        onClick={toggleMute}
                    >
                        {isMuted || volume[0] === 0 ? <VolumeX className="h-3 w-3" /> : <Volume2 className="h-3 w-3" />}
                    </Button>
                    
                    <div className="w-20 hidden sm:block">
                        <Slider 
                            defaultValue={[80]} 
                            max={100} 
                            step={1} 
                            value={volume}
                            onValueChange={handleVolumeChange}
                            className="cursor-pointer"
                        />
                    </div>
                </div>
              </div>
           </div>
       </div>
    </div>
  );
};

export default AudioPlayer;
