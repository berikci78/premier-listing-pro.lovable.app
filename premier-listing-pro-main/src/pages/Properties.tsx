import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { PropertyCard } from "@/components/PropertyCard";
import { Search, Filter, SlidersHorizontal } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";

const Properties = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [priceRange, setPriceRange] = useState("all");
  const [propertyType, setPropertyType] = useState("all");

  const properties = [
    {
      id: "1",
      title: "Modern Luxury Kitchen",
      price: "$850,000",
      location: "Downtown Premium District",
      bedrooms: 3,
      bathrooms: 2,
      area: "2,400 sq ft",
      image: property1,
      featured: true,
      type: "condo",
    },
    {
      id: "2",
      title: "Contemporary Living Space",
      price: "$1,200,000",
      location: "Upscale Residential Area",
      bedrooms: 4,
      bathrooms: 3,
      area: "3,200 sq ft",
      image: property2,
      featured: true,
      type: "house",
    },
    {
      id: "3",
      title: "Luxury Master Suite",
      price: "$950,000",
      location: "Exclusive Neighborhood",
      bedrooms: 3,
      bathrooms: 2,
      area: "2,800 sq ft",
      image: property3,
      featured: false,
      type: "townhouse",
    },
    {
      id: "4",
      title: "Executive Penthouse",
      price: "$2,500,000",
      location: "City Center Heights",
      bedrooms: 5,
      bathrooms: 4,
      area: "4,500 sq ft",
      image: property1,
      featured: true,
      type: "penthouse",
    },
    {
      id: "5",
      title: "Garden Villa Estate",
      price: "$1,800,000",
      location: "Suburban Paradise",
      bedrooms: 6,
      bathrooms: 5,
      area: "5,200 sq ft",
      image: property2,
      featured: false,
      type: "villa",
    },
    {
      id: "6",
      title: "Urban Loft Space",
      price: "$650,000",
      location: "Arts District",
      bedrooms: 2,
      bathrooms: 2,
      area: "1,800 sq ft",
      image: property3,
      featured: false,
      type: "loft",
    },
  ];

  const handleContact = (propertyId: string) => {
    toast({
      title: "Contact Request Sent",
      description: "Our agent will contact you within 24 hours about this property.",
    });
  };

  const filteredProperties = properties.filter((property) => {
    const matchesSearch = property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         property.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = propertyType === "all" || property.type === propertyType;
    const matchesPrice = priceRange === "all" || 
                        (priceRange === "under-1m" && parseInt(property.price.replace(/[^0-9]/g, "")) < 1000000) ||
                        (priceRange === "1m-2m" && parseInt(property.price.replace(/[^0-9]/g, "")) >= 1000000 && parseInt(property.price.replace(/[^0-9]/g, "")) < 2000000) ||
                        (priceRange === "over-2m" && parseInt(property.price.replace(/[^0-9]/g, "")) >= 2000000);
    
    return matchesSearch && matchesType && matchesPrice;
  });

  return (
    <div className="min-h-screen py-8">
      {/* Header */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="mb-4 bg-gold/20 text-gold border-gold/30">
            Property Listings
          </Badge>
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Premium Properties
          </h1>
          <p className="text-primary-foreground/90 text-lg max-w-2xl mx-auto">
            Discover your perfect home from our exclusive collection of luxury properties
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search by location or property name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <div className="flex gap-4 items-center">
              <Select value={propertyType} onValueChange={setPropertyType}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Property Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="house">House</SelectItem>
                  <SelectItem value="condo">Condo</SelectItem>
                  <SelectItem value="townhouse">Townhouse</SelectItem>
                  <SelectItem value="penthouse">Penthouse</SelectItem>
                  <SelectItem value="villa">Villa</SelectItem>
                  <SelectItem value="loft">Loft</SelectItem>
                </SelectContent>
              </Select>

              <Select value={priceRange} onValueChange={setPriceRange}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Price Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Prices</SelectItem>
                  <SelectItem value="under-1m">Under $1M</SelectItem>
                  <SelectItem value="1m-2m">$1M - $2M</SelectItem>
                  <SelectItem value="over-2m">Over $2M</SelectItem>
                </SelectContent>
              </Select>

              <Button variant="outline" size="sm">
                <SlidersHorizontal className="w-4 h-4 mr-2" />
                More Filters
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-2xl font-bold text-foreground">
                {filteredProperties.length} Properties Found
              </h2>
              <p className="text-muted-foreground">
                {searchTerm && `Results for "${searchTerm}"`}
              </p>
            </div>
            
            <Select defaultValue="newest">
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="popular">Most Popular</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {filteredProperties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProperties.map((property) => (
                <PropertyCard
                  key={property.id}
                  {...property}
                  onContact={() => handleContact(property.id)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <Filter className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">No Properties Found</h3>
              <p className="text-muted-foreground mb-6">
                Try adjusting your search criteria to find more properties.
              </p>
              <Button onClick={() => { setSearchTerm(""); setPriceRange("all"); setPropertyType("all"); }}>
                Clear All Filters
              </Button>
            </div>
          )}

          {/* Load More */}
          {filteredProperties.length > 0 && (
            <div className="text-center mt-12">
              <Button variant="outline" size="lg">
                Load More Properties
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Properties;