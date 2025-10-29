import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Car, Bus, Users, Briefcase, MapPin, Clock } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const services = [
  {
    icon: Car,
    title: "Car Rental",
    description: "Comfortable and well-maintained cars for your personal travel needs. Available for local and outstation trips.",
    features: ["All car types", "Experienced drivers", "24/7 availability"],
    details: [
      "Sedans, SUVs, and luxury vehicles available",
      "Professional, courteous drivers with local knowledge",
      "Flexible rental periods: hourly, daily, or weekly",
      "Well-maintained and regularly serviced vehicles",
      "Transparent pricing with no hidden charges"
    ]
  },
  {
    icon: Bus,
    title: "Bus Services",
    description: "Modern buses perfect for group travel, pilgrimages, and long-distance journeys across India.",
    features: ["AC & Non-AC buses", "Comfortable seating", "Safe & reliable"],
    details: [
      "Various capacities: 20-seater to 50-seater buses",
      "Air-conditioned and non-AC options",
      "Perfect for corporate events, weddings, and tours",
      "GPS-enabled for tracking and safety",
      "Entertainment systems in premium buses"
    ]
  },
  {
    icon: Users,
    title: "Tempo Traveller",
    description: "Ideal for small group travel with family or friends. Spacious and comfortable for 10-15 passengers.",
    features: ["Group friendly", "Luggage space", "Flexible routes"],
    details: [
      "Comfortable seating for 10-17 passengers",
      "Ample luggage space for long trips",
      "AC tempo travellers with push-back seats",
      "Perfect for family vacations and group tours",
      "Music system and charging points available"
    ]
  },
  {
    icon: Briefcase,
    title: "Corporate Travel",
    description: "Professional transportation solutions for businesses, including regular pickups and event transportation.",
    features: ["Corporate rates", "Invoice facility", "Regular bookings"],
    details: [
      "Dedicated account management",
      "Monthly billing and invoice facility",
      "Regular pickup and drop services",
      "Airport transfers for executives",
      "Conference and event transportation"
    ]
  },
  {
    icon: MapPin,
    title: "Tour Packages",
    description: "Curated tour packages to popular destinations across India. Customizable itineraries to suit your needs.",
    features: ["Custom packages", "Expert guidance", "All India coverage"],
    details: [
      "Popular destinations: Darjeeling, Sikkim, Puri, Goa",
      "Customized itineraries based on your preferences",
      "Experienced tour coordinators",
      "Hotel bookings and sightseeing arrangements",
      "Special packages for pilgrimages and religious tours"
    ]
  },
  {
    icon: Clock,
    title: "Flexible Booking",
    description: "Book vehicles by the hour, day, or for extended trips. Flexible cancellation and modification policies.",
    features: ["Hourly/Daily rates", "Easy booking", "Transparent pricing"],
    details: [
      "Simple booking via phone or email",
      "Last-minute bookings accepted (subject to availability)",
      "Flexible payment options",
      "Advance booking discounts available",
      "Clear cancellation and modification policy"
    ]
  }
];

const Services = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 md:py-20 bg-gradient-to-br from-primary/5 via-background to-accent/5">
          <div className="container px-4 mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Our Services
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive travel solutions for every journey. From West Bengal to anywhere in India.
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16 md:py-20">
          <div className="container px-4 mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {services.map((service, index) => (
                <Card 
                  key={index} 
                  className="group hover:shadow-lg transition-all duration-300 border-border hover:border-primary/50 bg-card"
                >
                  <CardHeader>
                    <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                      <service.icon className="h-7 w-7 text-primary group-hover:text-primary-foreground" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                    <CardDescription className="text-base">{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-sm text-foreground mb-2">Key Features:</h4>
                        <ul className="space-y-2">
                          {service.features.map((feature, idx) => (
                            <li key={idx} className="flex items-center text-sm text-muted-foreground">
                              <div className="w-1.5 h-1.5 rounded-full bg-accent mr-2" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-sm text-foreground mb-2">Details:</h4>
                        <ul className="space-y-1.5">
                          {service.details.map((detail, idx) => (
                            <li key={idx} className="flex items-start text-xs text-muted-foreground">
                              <span className="mr-1.5 mt-1">•</span>
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-primary via-primary to-accent">
          <div className="container px-4 mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Start Your Journey?
            </h2>
            <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
              Contact us today for bookings, custom packages, or any inquiries about our services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact">
                <button className="px-8 py-3 bg-white text-primary font-semibold rounded-lg hover:bg-white/90 transition-all">
                  Get in Touch
                </button>
              </a>
              <a href="/chat">
                <button className="px-8 py-3 bg-white/10 backdrop-blur-sm border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-primary transition-all">
                  Chat with AI Assistant
                </button>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Services;
