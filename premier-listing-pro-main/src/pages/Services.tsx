import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Home, 
  TrendingUp, 
  Search, 
  FileText, 
  Calculator, 
  Users, 
  MapPin, 
  Shield,
  ArrowRight,
  CheckCircle
} from "lucide-react";

const Services = () => {
  const mainServices = [
    {
      icon: Home,
      title: "Residential Sales & Purchases",
      description: "Complete support for buying and selling homes, from initial consultation to closing.",
      features: [
        "Property valuation and pricing strategy",
        "Professional photography and marketing",
        "Negotiation and contract management",
        "Closing coordination and support"
      ]
    },
    {
      icon: TrendingUp,
      title: "Investment Property Consulting",
      description: "Strategic guidance for real estate investments to maximize returns and build wealth.",
      features: [
        "Investment property analysis",
        "Cash flow and ROI calculations",
        "Market trend evaluation",
        "Portfolio diversification strategies"
      ]
    },
    {
      icon: Search,
      title: "Property Search & Acquisition",
      description: "Dedicated search services to find properties that match your specific criteria.",
      features: [
        "Customized property searches",
        "Off-market opportunity access",
        "Property tours and evaluations",
        "Due diligence assistance"
      ]
    },
    {
      icon: FileText,
      title: "Market Analysis & Reporting",
      description: "Comprehensive market insights and detailed reports to inform your decisions.",
      features: [
        "Comparative market analysis",
        "Neighborhood trend reports",
        "Property history research",
        "Future market projections"
      ]
    }
  ];

  const additionalServices = [
    {
      icon: Calculator,
      title: "Property Valuation",
      description: "Accurate property valuations using latest market data and analysis."
    },
    {
      icon: Users,
      title: "Relocation Services",
      description: "Complete support for clients moving to new areas or markets."
    },
    {
      icon: MapPin,
      title: "Neighborhood Expertise",
      description: "In-depth knowledge of local areas, schools, and community features."
    },
    {
      icon: Shield,
      title: "Transaction Management",
      description: "End-to-end transaction coordination to ensure smooth closings."
    }
  ];

  const processSteps = [
    {
      step: "01",
      title: "Initial Consultation",
      description: "We discuss your goals, timeline, and preferences to create a personalized strategy."
    },
    {
      step: "02",
      title: "Market Research",
      description: "Comprehensive analysis of current market conditions and opportunities."
    },
    {
      step: "03",
      title: "Property Search/Marketing",
      description: "Active search for buyers or strategic marketing for sellers."
    },
    {
      step: "04",
      title: "Negotiation & Closing",
      description: "Expert negotiation and seamless transaction management to closing."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="mb-4 bg-gold/20 text-gold border-gold/30">
            Professional Services
          </Badge>
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Comprehensive Real Estate Services
          </h1>
          <p className="text-primary-foreground/90 text-lg max-w-2xl mx-auto">
            From first-time buyers to seasoned investors, we provide expert guidance 
            every step of the way
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
              Core Services
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Tailored solutions for all your real estate needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {mainServices.map((service, index) => (
              <Card key={index} className="shadow-medium hover:shadow-large transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                      <service.icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <CardTitle className="font-serif text-xl">{service.title}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm">
                        <CheckCircle className="w-4 h-4 text-gold mr-2 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
              Additional Services
            </h2>
            <p className="text-muted-foreground">
              Specialized support services to enhance your real estate experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((service, index) => (
              <Card key={index} className="text-center shadow-soft hover:shadow-medium transition-shadow">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <service.icon className="w-8 h-8 text-gold" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{service.title}</h3>
                  <p className="text-muted-foreground text-sm">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
              Our Process
            </Badge>
            <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
              How We Work Together
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A proven methodology that ensures successful outcomes for every client
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-gradient-gold rounded-full flex items-center justify-center mx-auto shadow-gold">
                    <span className="font-bold text-primary text-lg">{step.step}</span>
                  </div>
                  {index < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-1/2 w-full h-0.5 bg-gradient-to-r from-gold to-transparent transform translate-x-8"></div>
                  )}
                </div>
                <h3 className="font-serif font-semibold text-lg mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing & Packages */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold mb-4">
              Transparent Pricing
            </h2>
            <p className="text-primary-foreground/90 text-lg">
              No hidden fees, no surprises - just professional service at competitive rates
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="bg-primary-foreground text-primary shadow-large">
              <CardHeader className="text-center">
                <CardTitle className="font-serif text-xl">Buyer Services</CardTitle>
                <div className="text-3xl font-bold text-gold">FREE</div>
                <p className="text-sm text-muted-foreground">For property buyers</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-gold mr-2" />
                    Property search assistance
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-gold mr-2" />
                    Market analysis
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-gold mr-2" />
                    Negotiation support
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-gold mr-2" />
                    Closing coordination
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-primary-foreground text-primary shadow-large border-2 border-gold">
              <CardHeader className="text-center">
                <Badge className="bg-gold text-primary mb-2">Most Popular</Badge>
                <CardTitle className="font-serif text-xl">Seller Services</CardTitle>
                <div className="text-3xl font-bold text-gold">3%</div>
                <p className="text-sm text-muted-foreground">Commission rate</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-gold mr-2" />
                    Professional photography
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-gold mr-2" />
                    Marketing & advertising
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-gold mr-2" />
                    Open house coordination
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-gold mr-2" />
                    Transaction management
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-primary-foreground text-primary shadow-large">
              <CardHeader className="text-center">
                <CardTitle className="font-serif text-xl">Consultation</CardTitle>
                <div className="text-3xl font-bold text-gold">$200</div>
                <p className="text-sm text-muted-foreground">Per hour</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-gold mr-2" />
                    Investment analysis
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-gold mr-2" />
                    Market research
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-gold mr-2" />
                    Strategy development
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-gold mr-2" />
                    Custom reports
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Let's discuss your real estate needs and create a customized plan 
            to achieve your goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-primary hover:bg-primary-dark text-primary-foreground">
              Schedule Consultation
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              View Properties
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;