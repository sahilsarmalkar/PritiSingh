import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Heart, Send, Sparkles } from "lucide-react";
import { toast } from "sonner";

const InteractiveLoveCard = () => {
  const [message, setMessage] = useState('');
  const [senderName, setSenderName] = useState('');
  const [isAnimating, setIsAnimating] = useState(false);
  const [hearts, setHearts] = useState<Array<{ id: number; x: number; y: number }>>([]);

  const sendLove = () => {
    if (!message.trim()) {
      toast.error("Please write a beautiful message for Priti! 💕");
      return;
    }

    setIsAnimating(true);
    
    // Create heart explosion effect
    const newHearts = Array.from({ length: 10 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 300,
      y: Math.random() * 200,
    }));
    setHearts(newHearts);

    // Success message
    setTimeout(() => {
      toast.success("Your love message has been sent to Priti's heart! 💖", {
        description: "She can feel all the love and healing energy!"
      });
      setMessage('');
      setSenderName('');
      setIsAnimating(false);
      setHearts([]);
    }, 2000);
  };

  const createHealingVibes = () => {
    toast.success("✨ Sending healing vibes to Priti! ✨", {
      description: "Beautiful energy is flowing her way!"
    });
  };

  return (
    <Card className="relative overflow-hidden bg-gradient-love/10 backdrop-blur-sm border-primary/20 shadow-love">
      <div className="absolute inset-0 bg-gradient-healing opacity-20"></div>
      
      {/* Floating hearts animation */}
      {hearts.map(heart => (
        <div
          key={heart.id}
          className="absolute text-4xl text-primary animate-float"
          style={{
            left: heart.x,
            top: heart.y,
            animation: 'float 2s ease-out forwards',
          }}
        >
          💖
        </div>
      ))}

      <CardContent className="relative z-10 p-8 space-y-6">
        <div className="text-center">
          <h3 className="font-script text-3xl text-primary mb-2 flex items-center justify-center gap-2">
            <Heart className="w-6 h-6 text-primary gentle-pulse" />
            Send Love to Priti
            <Heart className="w-6 h-6 text-primary gentle-pulse" />
          </h3>
          <p className="text-muted-foreground">Write a beautiful message to brighten her day!</p>
        </div>

        <div className="space-y-4">
          <Input
            placeholder="Your name (optional)"
            value={senderName}
            onChange={(e) => setSenderName(e.target.value)}
            className="border-primary/30 focus:border-primary"
          />
          
          <Textarea
            placeholder="Write your healing message for Priti here... 💕"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="min-h-32 border-primary/30 focus:border-primary resize-none"
            rows={4}
          />
        </div>

        <div className="flex gap-3 justify-center">
          <Button 
            variant="love" 
            onClick={sendLove}
            disabled={isAnimating}
            className={`gap-2 ${isAnimating ? 'animate-pulse' : ''}`}
          >
            <Send className="w-4 h-4" />
            {isAnimating ? 'Sending Love...' : 'Send Love Message'}
          </Button>
          
          <Button 
            variant="healing" 
            onClick={createHealingVibes}
            className="gap-2"
          >
            <Sparkles className="w-4 h-4" />
            Healing Vibes
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default InteractiveLoveCard;