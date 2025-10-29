import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Car, Bus, Users, Briefcase, MapPin, Clock } from "lucide-react";

const services = [
  {
    icon: Car,
    title: "Car Rental",
    description: "Comfortable and well-maintained cars for your personal travel needs. Available for local and outstation trips.",
    features: ["All car types", "Experienced drivers", "24/7 availability"]
  },
  {
    icon: Bus,
    title: "Bus Services",
    description: "Modern buses perfect for group travel, pilgrimages, and long-distance journeys across India.",
    features: ["AC & Non-AC buses", "Comfortable seating", "Safe & reliable"]
  },
  {
    icon: Users,
    title: "Tempo Traveller",
    description: "Ideal for small group travel with family or friends. Spacious and comfortable for 10-15 passengers.",
    features: ["Group friendly", "Luggage space", "Flexible routes"]
  },
  {
    icon: Briefcase,
    title: "Corporate Travel",
    description: "Professional transportation solutions for businesses, including regular pickups and event transportation.",
    features: ["Corporate rates", "Invoice facility", "Regular bookings"]
  },
  {
    icon: MapPin,
    title: "Tour Packages",
    description: "Curated tour packages to popular destinations across India. Customizable itineraries to suit your needs.",
    features: ["Custom packages", "Expert guidance", "All India coverage"]
  },
  {
    icon: Clock,
    title: "Flexible Booking",
    description: "Book vehicles by the hour, day, or for extended trips. Flexible cancellation and modification policies.",
    features: ["Hourly/Daily rates", "Easy booking", "Transparent pricing"]
  }
];

const Services = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive travel solutions for every journey. From West Bengal to anywhere in India.
          </p>
        </div>
        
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
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
