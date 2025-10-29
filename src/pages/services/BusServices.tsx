import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServiceHero from "@/components/ServiceHero";

const BusServices = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1">
        <ServiceHero title="Bus Services" subtitle="Reliable AC and Non-AC buses for groups, events, and long-distance journeys." />
        <section className="container px-4 mx-auto py-12 md:py-16">
          <ul className="grid md:grid-cols-2 gap-3 list-disc pl-5 text-muted-foreground">
            <li>20 to 50-seater options</li>
            <li>Comfortable seating, GPS-enabled</li>
            <li>Perfect for weddings, tours, and corporate travel</li>
            <li>Premium entertainment options available</li>
          </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default BusServices;


