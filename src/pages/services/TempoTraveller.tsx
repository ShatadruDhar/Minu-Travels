import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServiceHero from "@/components/ServiceHero";

const TempoTraveller = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1">
        <ServiceHero title="Tempo Traveller" subtitle="Spacious and comfortable travel for 10–17 passengers." />
        <section className="container px-4 mx-auto py-12 md:py-16">
          <ul className="grid md:grid-cols-2 gap-3 list-disc pl-5 text-muted-foreground">
            <li>AC tempo travellers with push-back seats</li>
            <li>Ample luggage space</li>
            <li>Perfect for family and group trips</li>
            <li>Music system and charging points</li>
          </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default TempoTraveller;


