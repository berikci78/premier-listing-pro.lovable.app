import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Bed, Bath, Square, Heart } from "lucide-react";

interface PropertyCardProps {
  id: string;
  title: string;
  price: string;
  location: string;
  bedrooms: number;
  bathrooms: number;
  area: string;
  image: string;
  featured?: boolean;
  onContact: () => void;
}

export const PropertyCard = ({
  title,
  price,
  location,
  bedrooms,
  bathrooms,
  area,
  image,
  featured = false,
  onContact,
}: PropertyCardProps) => {
  return (
    <Card className="group cursor-pointer hover:shadow-large transition-all duration-300 overflow-hidden">
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {featured && (
          <Badge className="absolute top-4 left-4 bg-gold text-primary">
            Featured
          </Badge>
        )}
        <Button
          size="sm"
          variant="ghost"
          className="absolute top-4 right-4 bg-background/80 backdrop-blur-sm hover:bg-background/90"
        >
          <Heart className="w-4 h-4" />
        </Button>
      </div>

      <CardContent className="p-6">
        <div className="space-y-4">
          <div>
            <h3 className="font-serif font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
              {title}
            </h3>
            <div className="flex items-center text-muted-foreground text-sm mt-1">
              <MapPin className="w-4 h-4 mr-1" />
              {location}
            </div>
          </div>

          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <Bed className="w-4 h-4 mr-1" />
                {bedrooms}
              </div>
              <div className="flex items-center">
                <Bath className="w-4 h-4 mr-1" />
                {bathrooms}
              </div>
              <div className="flex items-center">
                <Square className="w-4 h-4 mr-1" />
                {area}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-primary">{price}</div>
            <Button 
              onClick={onContact}
              className="bg-gradient-primary hover:bg-primary-dark text-primary-foreground"
            >
              Contact Agent
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};