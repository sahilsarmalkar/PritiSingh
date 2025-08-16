import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import FloatingHearts from "@/components/FloatingHearts";
import MagicalParticles from "@/components/MagicalParticles";
import HealingCard from "@/components/HealingCard";
import InteractiveLoveCard from "@/components/InteractiveLoveCard";
import HealingMeter from "@/components/HealingMeter";
import healingHero from "@/assets/healing-hero-bg.jpg";
import { Heart, Sparkles, Flower, Sun, Crown, Gift, Music, Star } from "lucide-react";
import { toast } from "sonner";
import { useState, useRef } from "react";

const Index = () => {
  const [clickCount, setClickCount] = useState(0);
  const [isPartyMode, setIsPartyMode] = useState(false);

  // 🎵 Songs List
  const songs = [
    "/music/Aashayein .mp3",
    "/music/Love You Zindagi.mp3",
    "/music/Phir se ud chala .mp3",
    "/music/Sham.mp3",
  ];
  const [currentSongIndex, setCurrentSongIndex] = useState(-1);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const healingMessages = [
    {
      title: "Princess Priti 👑",
      message: "You're royalty in our hearts! Every step of your recovery is bringing back the queen you've always been. Your strength inspires us all!",
      icon: <Crown className="w-6 h-6 text-primary heart-beat" />
    },
    {
      title: "Magical Healing ✨",
      message: "Dear Priti, you're like a beautiful flower that's about to bloom even more magnificently. Your healing journey is pure magic!",
      icon: <Sparkles className="w-6 h-6 text-accent gentle-pulse" />
    },
    {
      title: "Priti's Garden 🌸",
      message: "Just like the most beautiful flowers, Priti, you'll emerge from this season more vibrant and gorgeous than ever before!",
      icon: <Flower className="w-6 h-6 text-primary bounce-love" />
    },
    {
      title: "Sunshine for Priti ☀️",
      message: "The brightest sunshine is waiting for you, beautiful Priti! Your smile lights up our world, and we can't wait to see it again!",
      icon: <Sun className="w-6 h-6 text-accent heart-beat" />
    }
  ];

  const surpriseMessages = [
    "Priti, you're absolutely amazing! 💖",
    "Sending magical healing vibes to Princess Priti! ✨",
    "Priti's strength is legendary! 👑",
    "Beautiful Priti, you've got this! 🌸",
    "Priti is our sunshine! ☀️"
  ];

  const createMagic = () => {
    const newCount = clickCount + 1;
    setClickCount(newCount);
    
    if (newCount % 5 === 0) {
      setIsPartyMode(true);
      toast.success("🎉 PARTY MODE FOR PRITI! 🎉", {
        description: "You've unlocked magical celebration mode!"
      });
      setTimeout(() => setIsPartyMode(false), 3000);
    } else {
      const randomMessage = surpriseMessages[Math.floor(Math.random() * surpriseMessages.length)];
      toast.success(randomMessage);
    }
  };

  // 🎶 Healing Melody with Song Cycling
  const playLoveMusic = () => {
    const nextSongIndex = (currentSongIndex + 1) % songs.length;
    setCurrentSongIndex(nextSongIndex);

    if (audioRef.current) {
      audioRef.current.src = songs[nextSongIndex];
      audioRef.current.play();
    }

    toast.success("🎵 Healing Melody for Priti 🎵", {
      description: `Now playing: ${songs[nextSongIndex].split("/").pop()?.replace(".mp3", "")}`
    });
  };

  const sendGift = () => {
    toast.success("🎁 Virtual gift sent to Priti! 🎁", {
      description: "A bouquet of digital flowers with love!"
    });
  };

  return (
    <div className={`min-h-screen relative overflow-hidden transition-all duration-1000 ${isPartyMode ? 'animate-pulse bg-gradient-love' : ''}`}>
      {/* Hidden audio element */}
      <audio ref={audioRef} autoPlay />

      <FloatingHearts />
      <MagicalParticles />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{ backgroundImage: `url(${healingHero})` }}
        />
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <div className="sparkle-text font-script text-7xl md:text-9xl mb-6 heart-beat">
            Dear Priti
          </div>
          <h2 className="text-3xl md:text-4xl text-primary font-medium mb-8 gentle-pulse">
            Our Beautiful, Strong, Amazing Friend 💖
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 font-light leading-relaxed">
            This magical corner of the internet was created especially for you, Princess Priti! 
            Every pixel here radiates love, healing energy, and endless support for your beautiful recovery journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="love" 
              size="lg" 
              className="text-lg px-8 py-6 magical-hover"
              onClick={createMagic}
            >
              💖 Create Magic for Priti ({clickCount})
            </Button>
            <Button 
              variant="healing" 
              size="lg" 
              className="text-lg px-8 py-6 magical-hover"
              onClick={playLoveMusic}
            >
              <Music className="w-5 h-5 mr-2" />
              🎵 Healing Melody
            </Button>
            <Button 
              variant="secondary" 
              size="lg" 
              className="text-lg px-8 py-6 magical-hover"
              onClick={sendGift}
            >
              <Gift className="w-5 h-5 mr-2" />
              🎁 Send Gift
            </Button>
          </div>
        </div>
      </section>

      {/* Interactive Healing Meter */}
      <section className="py-12 px-4 relative z-10">
        <div className="max-w-2xl mx-auto">
          <HealingMeter />
        </div>
      </section>

      {/* Healing Messages Section */}
      <section className="py-20 px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-script text-6xl text-primary mb-4 sparkle-text">
              Messages of Love for Princess Priti
            </h2>
            <p className="text-lg text-muted-foreground">
              Every word here is wrapped in healing energy, just for you, beautiful Priti
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {healingMessages.map((message, index) => (
              <HealingCard 
                key={index} 
                className="p-8 magical-hover cursor-pointer"
                glowing={index % 2 === 0}
                onClick={() => toast.success(`Special love message activated for Priti! 💕`)}
              >
                <CardHeader className="text-center pb-4">
                  <div className="flex justify-center mb-4">
                    {message.icon}
                  </div>
                  <CardTitle className="font-script text-2xl text-primary">
                    {message.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-center leading-relaxed">
                    {message.message}
                  </CardDescription>
                </CardContent>
              </HealingCard>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Love Card */}
      <section className="py-20 px-4 relative z-10">
        <div className="max-w-2xl mx-auto">
          <InteractiveLoveCard />
        </div>
      </section>

      {/* Recovery Journey Section */}
      <section className="py-20 px-4 bg-gradient-healing relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-script text-6xl text-primary mb-8 sparkle-text">
            Priti's Amazing Recovery Journey
          </h2>
          <HealingCard className="p-12 magical-hover" glowing>
            <CardContent className="space-y-6">
              <p className="text-lg leading-relaxed">
                Dear Priti, your recovery journey is like watching a beautiful butterfly emerge from its cocoon. 
                Every day, you're getting stronger, more radiant, and more amazing than ever before!
              </p>
              <p className="text-lg leading-relaxed font-medium text-primary">
                You are brave beyond measure, loved beyond words, and healing beyond all expectations! 
                The world is a brighter place with you in it! 💖✨👑
              </p>
              <div className="flex justify-center gap-6 text-5xl mt-8">
                <span className="heart-beat">🌸</span>
                <span className="gentle-pulse" style={{ animationDelay: '0.5s' }}>💖</span>
                <span className="bounce-love" style={{ animationDelay: '1s' }}>✨</span>
                <span className="heart-beat" style={{ animationDelay: '1.5s' }}>👑</span>
              </div>
            </CardContent>
          </HealingCard>
        </div>
      </section>

      {/* Final Love Message */}
      <section className="py-20 px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-script text-7xl text-primary mb-8 sparkle-text heart-beat">
            Princess Priti 👑💕
          </h2>
          <div className="space-y-6">
            <p className="text-2xl leading-relaxed text-muted-foreground">
              You are the most precious friend anyone could ask for. This magical website was crafted with infinite love, 
              countless smiles, and endless healing wishes just for you!
            </p>
            <p className="text-xl font-medium text-primary">
              Get well soon, our beautiful Princess! The world needs your amazing light! ✨
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <Button variant="love" size="lg" className="magical-hover" onClick={() => toast.success("Sending all the love to Priti! 💖")}>
                💖 All My Love
              </Button>
              <Button variant="healing" size="lg" className="magical-hover" onClick={() => toast.success("Healing prayers sent to Priti! 🙏")}>
                🙏 Healing Prayers
              </Button>
              <Button variant="secondary" size="lg" className="magical-hover" onClick={() => toast.success("Virtual hugs delivered to Priti! 🤗")}>
                🤗 Endless Hugs
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
