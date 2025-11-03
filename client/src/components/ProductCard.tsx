import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Star } from "lucide-react";

interface ProductCardProps {
  name: string;
  brand: string;
  image: string;
  price: string;
  description: string;
  match?: number;
  isRecommended?: boolean;
}

export default function ProductCard({ 
  name, 
  brand, 
  image, 
  price, 
  description, 
  match,
  isRecommended 
}: ProductCardProps) {
  return (
    <Card className="overflow-hidden hover-elevate transition-all duration-300" data-testid={`product-card-${name.toLowerCase().replace(/\s/g, '-')}`}>
      {isRecommended && (
        <div className="bg-primary text-primary-foreground text-center py-2 text-sm font-medium">
          <Star className="w-4 h-4 inline mr-1" />
          Recomendação Principal
        </div>
      )}
      
      <div className="aspect-[3/4] bg-muted relative overflow-hidden">
        <img 
          src={image} 
          alt={`${brand} ${name}`} 
          className="w-full h-full object-cover"
        />
        {match && (
          <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">
            {match}% Match
          </Badge>
        )}
      </div>
      
      <div className="p-6 space-y-4">
        <div>
          <div className="text-sm text-muted-foreground font-medium uppercase tracking-wide">
            {brand}
          </div>
          <h3 className="text-xl font-semibold mt-1">{name}</h3>
        </div>
        
        <p className="text-sm text-muted-foreground line-clamp-2">
          {description}
        </p>
        
        <div className="flex items-center justify-between pt-2">
          <div className="text-2xl font-bold text-primary">
            {price}
          </div>
          <Button size="default" data-testid={`button-buy-${name.toLowerCase().replace(/\s/g, '-')}`}>
            <ShoppingCart className="w-4 h-4 mr-2" />
            Comprar
          </Button>
        </div>
      </div>
    </Card>
  );
}
