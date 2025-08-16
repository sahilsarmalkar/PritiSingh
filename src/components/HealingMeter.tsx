import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";

const HealingMeter = () => {
  const [healingLevel, setHealingLevel] = useState(75);
  const [isCharging, setIsCharging] = useState(false);

  const chargeLove = () => {
    setIsCharging(true);
    toast.success("Charging love energy for Priti! 💖");
    
    const interval = setInterval(() => {
      setHealingLevel(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsCharging(false);
          toast.success("Priti's healing meter is fully charged! ✨", {
            description: "She's radiating pure love and healing energy!"
          });
          return 100;
        }
        return prev + 2;
      });
    }, 100);
  };

  const getHealingMessage = () => {
    if (healingLevel >= 100) return "Priti is glowing with perfect healing energy! ✨";
    if (healingLevel >= 80) return "Priti is feeling amazing and loved! 💖";
    if (healingLevel >= 60) return "Priti's healing is progressing beautifully! 🌸";
    if (healingLevel >= 40) return "Priti is getting stronger every day! 💪";
    return "Sending extra love to Priti! 💕";
  };

  const getProgressColor = () => {
    if (healingLevel >= 80) return "bg-gradient-love";
    if (healingLevel >= 60) return "bg-primary";
    return "bg-accent";
  };

  return (
    <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 border border-primary/20 shadow-warm">
      <div className="text-center mb-6">
        <h3 className="font-script text-2xl text-primary mb-2">
          Priti's Healing Energy Meter
        </h3>
        <p className="text-sm text-muted-foreground">
          {getHealingMessage()}
        </p>
      </div>

      <div className="space-y-4">
        <div className="relative">
          <Progress 
            value={healingLevel} 
            className="h-6 bg-muted"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-sm font-medium text-primary-foreground">
              {healingLevel}% Healed
            </span>
          </div>
        </div>

        <div className="flex justify-center">
          <Button
            variant="love"
            onClick={chargeLove}
            disabled={isCharging || healingLevel >= 100}
            className={`gap-2 ${isCharging ? 'animate-pulse' : ''}`}
          >
            {isCharging ? '⚡ Charging...' : '💖 Charge Love Energy'}
          </Button>
        </div>

        <div className="text-center text-xs text-muted-foreground">
          Current status: {healingLevel >= 100 ? '✨ Perfectly Healed ✨' : '🌱 Healing in Progress'}
        </div>
      </div>
    </div>
  );
};

export default HealingMeter;