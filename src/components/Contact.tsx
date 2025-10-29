import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Clock, Facebook } from "lucide-react";

const contactInfo = [
  {
    icon: Phone,
    title: "Phone Numbers",
    details: [
      { label: "Primary", value: "93300 60449" },
      { label: "Alternate", value: "91238 39665" }
    ],
    action: "Call Now"
  },
  {
    icon: Mail,
    title: "Email",
    details: [
      { label: "Email us at", value: "sayansantra199402@gmail.com" }
    ],
    action: "Send Email"
  },
  {
    icon: MapPin,
    title: "Visit Us",
    details: [
      { label: "Address", value: "1, Grand Trunk Road (G T Road)" },
      { label: "", value: "Near Bengal Col Storage" },
      { label: "", value: "Baidyabati - 712222" },
      { label: "", value: "Hooghly, West Bengal, India" }
    ],
    action: "Get Directions"
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: [
      { label: "Working Days", value: "10:00 AM - 8:00 PM" },
      { label: "", value: "Parking Available" }
    ],
    action: null
  }
];

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Get in Touch
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to start your journey? Contact us today for bookings, inquiries, or any assistance.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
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
                          <span className="text-foreground font-medium">{detail.value}</span>
                        </div>
                      ))}
                      {info.action && (
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="mt-4 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                        >
                          {info.action}
                        </Button>
                      )}
                    </CardContent>
                  </div>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <a 
            href="https://www.facebook.com/minu.travels?rdid=CKbis1bCB46pTHFU&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1JzWdhrj39%2F"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
          >
            <Facebook className="h-5 w-5" />
            <span className="font-medium">Follow us on Facebook</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
