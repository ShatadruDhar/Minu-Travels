import { Award, Users, MapPin, Heart } from "lucide-react";

const highlights = [
  {
    icon: Award,
    title: "35+ Years Experience",
    description: "Trusted since 1989"
  },
  {
    icon: Users,
    title: "Customer-Centric",
    description: "Your satisfaction is our priority"
  },
  {
    icon: MapPin,
    title: "Prime Location",
    description: "Easy access from Baidyabati"
  },
  {
    icon: Heart,
    title: "Dedicated Staff",
    description: "Knowledgeable & caring team"
  }
];

const About = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container px-4 mx-auto">
        <div className="max-w-4xl mx-auto text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Why Choose Minu Travels?
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            For over three decades, we've been West Bengal's trusted travel partner. 
            Our commitment to excellence, safety, and customer satisfaction has made us 
            the preferred choice for thousands of travelers across India.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {highlights.map((highlight, index) => (
            <div 
              key={index}
              className="text-center space-y-4 p-6 rounded-xl bg-gradient-to-b from-primary/5 to-transparent hover:from-primary/10 transition-all duration-300"
            >
              <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                <highlight.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground">{highlight.title}</h3>
              <p className="text-muted-foreground">{highlight.description}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-16 p-8 md:p-12 rounded-2xl bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5 border border-border">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground">
              All India Coverage
            </h3>
            <p className="text-lg text-muted-foreground">
              We offer pickup services throughout West Bengal and drop-off services to any region in India. 
              Whether it's a short trip to Kolkata or a long journey to any corner of the country, 
              we ensure a comfortable and safe experience.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
