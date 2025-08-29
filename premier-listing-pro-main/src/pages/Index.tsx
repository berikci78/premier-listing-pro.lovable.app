import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PropertyCard } from "@/components/PropertyCard";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Star, Users, Home, Award } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import heroImage from "@/assets/hero-home.jpg";
import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";

const Index = () => {
  const { toast } = useToast();

  const featuredProperties = [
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
    },
  ];

  const stats = [
    { icon: Home, value: "500+", label: "Properties Sold" },
    { icon: Users, value: "1,200+", label: "Happy Clients" },
    { icon: Award, value: "15+", label: "Years Experience" },
    { icon: Star, value: "4.9", label: "Client Rating" },
  ];

  const handleContact = () => {
    toast({
      title: "Contact Request",
      description: "Our agent will contact you within 24 hours.",
    });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative h-screen flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-hero"></div>
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <Badge className="mb-6 bg-gold/20 text-gold border-gold/30">
            Premium Real Estate Services
          </Badge>
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Find Your Perfect
            <span className="text-gold block">Dream Home</span>
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Experience luxury living with our curated selection of premium properties. 
            Your journey to the perfect home starts here.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gold hover:bg-gold/90 text-primary font-semibold">
              View Properties
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              Schedule Consultation
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="text-center">
                <Icon className="w-8 h-8 text-gold mx-auto mb-4" />
                <div className="text-3xl font-bold text-white mb-2">{value}</div>
                <div className="text-primary-foreground/80 text-sm">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-gold/10 text-gold border-gold/20">
                About Elite Properties
              </Badge>
              <h2 className="font-serif text-4xl font-bold text-foreground mb-6">
                Your Trusted Real Estate Partner
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                With over 15 years of experience in luxury real estate, we've helped thousands 
                of clients find their perfect homes. Our expertise spans residential, commercial, 
                and investment properties across premium locations.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                We pride ourselves on delivering personalized service, market expertise, and 
                unwavering commitment to our clients' success. Every transaction is handled 
                with the utmost professionalism and attention to detail.
              </p>
              <Button className="bg-gradient-primary hover:bg-primary-dark text-primary-foreground">
                Learn More About Us
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
            <div className="space-y-6">
              <Card className="shadow-medium">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-10 h-10 bg-gold/10 rounded-full flex items-center justify-center">
                      <Home className="w-5 h-5 text-gold" />
                    </div>
                    <h3 className="font-semibold text-lg">Premium Listings</h3>
                  </div>
                  <p className="text-muted-foreground">
                    Exclusive access to the finest properties in the most desirable locations.
                  </p>
                </CardContent>
              </Card>
              <Card className="shadow-medium">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-10 h-10 bg-gold/10 rounded-full flex items-center justify-center">
                      <Users className="w-5 h-5 text-gold" />
                    </div>
                    <h3 className="font-semibold text-lg">Expert Guidance</h3>
                  </div>
                  <p className="text-muted-foreground">
                    Professional advice and support throughout your entire real estate journey.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-gold/10 text-gold border-gold/20">
              Featured Properties
            </Badge>
            <h2 className="font-serif text-4xl font-bold text-foreground mb-4">
              Discover Premium Properties
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Explore our carefully curated selection of luxury homes and investment opportunities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredProperties.map((property) => (
              <PropertyCard
                key={property.id}
                {...property}
                onContact={handleContact}
              />
            ))}
          </div>

          <div className="text-center">
            <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              View All Properties
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;