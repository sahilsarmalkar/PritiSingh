import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface HealingCardProps {
  children: React.ReactNode;
  className?: string;
  glowing?: boolean;
  onClick?: () => void;
}

const HealingCard = ({ children, className, glowing = false, onClick }: HealingCardProps) => {
  return (
    <Card 
      className={cn(
        "bg-card/80 backdrop-blur-sm border-border/50 shadow-soft transition-all duration-500 hover:shadow-warm hover:scale-105",
        glowing && "love-glow",
        onClick && "cursor-pointer",
        className
      )}
      onClick={onClick}
    >
      {children}
    </Card>
  );
};

export default HealingCard;