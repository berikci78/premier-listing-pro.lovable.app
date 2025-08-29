import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, Users, Home, Star, Phone, Mail, Calendar } from "lucide-react";

const About = () => {
  const achievements = [
    { icon: Home, value: "500+", label: "Properties Sold", color: "text-gold" },
    { icon: Users, value: "1,200+", label: "Happy Clients", color: "text-primary" },
    { icon: Award, value: "15+", label: "Years Experience", color: "text-gold" },
    { icon: Star, value: "4.9/5", label: "Client Rating", color: "text-primary" },
  ];

  const services = [
    {
      title: "Residential Sales",
      description: "Expert guidance in buying and selling residential properties from starter homes to luxury estates.",
    },
    {
      title: "Investment Properties",
      description: "Strategic advice on real estate investments to build your portfolio and generate passive income.",
    },
    {
      title: "Market Analysis",
      description: "Comprehensive market research and valuation services to ensure optimal pricing strategies.",
    },
    {
      title: "Relocation Services",
      description: "Complete support for clients relocating, including area insights and transition assistance.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="mb-4 bg-gold/20 text-gold border-gold/30">
            About Our Agency
          </Badge>
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Your Trusted Real Estate Expert
          </h1>
          <p className="text-primary-foreground/90 text-lg max-w-2xl mx-auto">
            Building relationships, creating opportunities, and helping dreams come true since 2009
          </p>
        </div>
      </section>

      {/* Main About Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Profile Image Placeholder - In real scenario, you'd add a professional headshot */}
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-primary/10 to-gold/10 rounded-2xl overflow-hidden shadow-large">
                <div className="w-full h-full flex items-center justify-center text-8xl text-primary/20 font-serif">
                  Sarah
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-gold text-primary px-6 py-3 rounded-lg shadow-gold">
                <div className="text-sm font-semibold">Licensed Realtor</div>
                <div className="text-xs">License #RE123456</div>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h2 className="font-serif text-4xl font-bold text-foreground mb-4">
                  Meet Sarah Johnson
                </h2>
                <p className="text-xl text-primary font-medium mb-4">
                  Your Dedicated Real Estate Professional
                </p>
              </div>

              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  With over 15 years of experience in the luxury real estate market, I've built 
                  my reputation on delivering exceptional service and achieving outstanding results 
                  for my clients. My passion for real estate began early in my career, and I've 
                  since helped over 1,200 families find their perfect homes.
                </p>
                <p>
                  I specialize in luxury residential properties, investment opportunities, and 
                  relocation services. My deep understanding of market trends, combined with 
                  personalized attention to each client's unique needs, ensures a smooth and 
                  successful real estate experience.
                </p>
                <p>
                  When I'm not helping clients, you'll find me volunteering with local housing 
                  charities, staying updated on market trends, or exploring new neighborhoods 
                  to better serve my clients' diverse needs.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button className="bg-gradient-primary hover:bg-primary-dark text-primary-foreground">
                  <Phone className="w-4 h-4 mr-2" />
                  Call Me Today
                </Button>
                <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Consultation
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
              Proven Track Record
            </h2>
            <p className="text-muted-foreground text-lg">
              Numbers that speak to our commitment and success
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map(({ icon: Icon, value, label, color }) => (
              <Card key={label} className="text-center shadow-medium hover:shadow-large transition-shadow">
                <CardContent className="p-6">
                  <Icon className={`w-10 h-10 mx-auto mb-4 ${color}`} />
                  <div className="text-3xl font-bold text-foreground mb-2">{value}</div>
                  <div className="text-muted-foreground text-sm">{label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise Areas */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-gold/10 text-gold border-gold/20">
              Areas of Expertise
            </Badge>
            <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
              Specialized Services
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Comprehensive real estate services tailored to your unique needs and goals
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="shadow-medium hover:shadow-large transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-8">
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Education */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold mb-4">
              Credentials & Education
            </h2>
            <p className="text-primary-foreground/90">
              Continuous learning and professional development to serve you better
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <Award className="w-12 h-12 text-gold mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">Licensed Realtor</h3>
              <p className="text-primary-foreground/80 text-sm">
                State Real Estate License #RE123456
              </p>
            </div>
            <div className="text-center">
              <Star className="w-12 h-12 text-gold mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">Luxury Home Specialist</h3>
              <p className="text-primary-foreground/80 text-sm">
                Certified Luxury Home Marketing Specialist
              </p>
            </div>
            <div className="text-center">
              <Users className="w-12 h-12 text-gold mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">MBA in Finance</h3>
              <p className="text-primary-foreground/80 text-sm">
                University of Business Excellence
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
            Ready to Work Together?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Let's discuss your real estate goals and create a personalized strategy 
            to achieve them. Contact me today for a consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-primary hover:bg-primary-dark text-primary-foreground">
              <Phone className="w-5 h-5 mr-2" />
              (555) 123-4567
            </Button>
            <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              <Mail className="w-5 h-5 mr-2" />
              sarah@eliteproperties.com
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;