import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Clock, Facebook } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const contactInfo = [
  {
    icon: Phone,
    title: "Phone Numbers",
    details: [
      { label: "Primary", value: "93300 60449", href: "tel:+919330060449" },
      { label: "Alternate", value: "91238 39665", href: "tel:+919123839665" }
    ],
    action: "Call Now"
  },
  {
    icon: Mail,
    title: "Email",
    details: [
      { label: "Email us at", value: "sayansantra199402@gmail.com", href: "mailto:sayansantra199402@gmail.com" }
    ],
    action: "Send Email"
  },
  {
    icon: MapPin,
    title: "Visit Us",
    details: [
      { label: "Address", value: "1, Grand Trunk Road (G T Road)", href: "https://maps.google.com/?q=1+Grand+Trunk+Road+Baidyabati+712222" },
      { label: "", value: "Near Bengal Col Storage", href: null },
      { label: "", value: "Baidyabati - 712222", href: null },
      { label: "", value: "Hooghly, West Bengal, India", href: null }
    ],
    action: "Get Directions"
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: [
      { label: "Working Days", value: "10:00 AM - 8:00 PM", href: null },
      { label: "", value: "Parking Available", href: null }
    ],
    action: null
  }
];

const Contact = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 md:py-20 bg-gradient-to-br from-primary/5 via-background to-accent/5">
          <div className="container px-4 mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Get in Touch
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Ready to start your journey? Contact us today for bookings, inquiries, or any assistance.
            </p>
          </div>
        </section>

        {/* Contact Cards */}
        <section className="py-16 md:py-20">
          <div className="container px-4 mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto mb-12">
              {contactInfo.map((info, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <info.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-lg mb-4">{info.title}</CardTitle>
                        <CardContent className="p-0 space-y-2">
                          {info.details.map((detail, idx) => (
                            <div key={idx} className="text-sm">
                              {detail.label && (
                                <span className="text-muted-foreground">{detail.label}: </span>
                              )}
                              {detail.href ? (
                                <a 
                                  href={detail.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-foreground font-medium hover:text-primary transition-colors"
                                >
                                  {detail.value}
                                </a>
                              ) : (
                                <span className="text-foreground font-medium">{detail.value}</span>
                              )}
                            </div>
                          ))}
                          {info.action && info.details[0].href && (
                            <a href={info.details[0].href} target="_blank" rel="noopener noreferrer">
                              <Button 
                                variant="outline" 
                                size="sm" 
                                className="mt-4 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                              >
                                {info.action}
                              </Button>
                            </a>
                          )}
                        </CardContent>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
            
            {/* Social Media */}
            <div className="text-center mb-12">
              <a 
                href="https://www.facebook.com/minu.travels?rdid=CKbis1bCB46pTHFU&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1JzWdhrj39%2F"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-lg font-medium"
              >
                <Facebook className="h-6 w-6" />
                <span>Follow us on Facebook</span>
              </a>
            </div>

            {/* Map Section */}
            <div className="max-w-4xl mx-auto">
              <Card>
                <CardHeader>
                  <CardTitle>Find Us on Map</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video w-full rounded-lg overflow-hidden bg-muted">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3682.7!2d88.33!3d22.79!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDQ3JzI0LjAiTiA4OMKwMTknNDguMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Minu Travels Location"
                    />
                  </div>
                  <p className="text-sm text-muted-foreground mt-4 text-center">
                    1, Grand Trunk Road (G T Road), Near Bengal Col Storage, Baidyabati - 712222, Hooghly, West Bengal, India
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container px-4 mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">
              Why Choose Minu Travels?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
              <div className="space-y-2">
                <div className="text-4xl font-bold text-primary">35+</div>
                <div className="text-sm text-muted-foreground">Years of Experience</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-bold text-primary">24/7</div>
                <div className="text-sm text-muted-foreground">Service Available</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-bold text-primary">100%</div>
                <div className="text-sm text-muted-foreground">Customer Satisfaction</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-bold text-primary">All India</div>
                <div className="text-sm text-muted-foreground">Service Coverage</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
