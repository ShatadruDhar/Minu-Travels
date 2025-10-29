import { Facebook, Phone, Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "@/components/Logo";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-[#FFD54A] py-12">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="mb-4">
              <Logo showText={false} />
            </div>
            <p className="opacity-80 mb-4">
              Your trusted travel partner for over 35 years. Making journeys memorable across India.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://www.facebook.com/minu.travels?rdid=CKbis1bCB46pTHFU&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1JzWdhrj39%2F"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 text-[#FFD54A] flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-white">
              <li><Link to="/services" className="transition-colors hover:text-white">Services</Link></li>
              <li><Link to="/" className="transition-colors hover:text-white">About Us</Link></li>
              <li><Link to="/contact" className="transition-colors hover:text-white">Book Now</Link></li>
              <li><Link to="/chat" className="transition-colors hover:text-white">Chat with AI</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-3 text-white">
              <li className="flex items-start gap-2">
                <Phone className="h-5 w-5 mt-0.5 shrink-0" />
                <div>
                  <div>93300 60449</div>
                  <div>91238 39665</div>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-5 w-5 mt-0.5 shrink-0" />
                <span className="break-all">sayansantra199402@gmail.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 mt-0.5 shrink-0" />
                <span>Baidyabati, Hooghly, West Bengal</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-[#FFD54A]/30 pt-8 text-center opacity-80">
          <p>&copy; {currentYear} Minu Travels. All rights reserved. | 35+ Years of Trusted Service</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
