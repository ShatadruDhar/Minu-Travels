import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServiceHero from "@/components/ServiceHero";

const TourPackages = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1">
        <ServiceHero title="Tour Packages" subtitle="Curated experiences to popular destinations across India." />
        <section className="container px-4 mx-auto py-12 md:py-16">
          <p className="text-muted-foreground mb-4">Popular routes include Darjeeling, Sikkim, Puri, and Goa. Custom itineraries available.</p>
          <ul className="grid md:grid-cols-2 gap-3 list-disc pl-5 text-muted-foreground">
            <li>Hotel bookings and sightseeing</li>
            <li>Dedicated tour coordinators</li>
            <li>Pilgrimage and special interest tours</li>
            <li>Flexible duration and pricing</li>
          </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default TourPackages;


