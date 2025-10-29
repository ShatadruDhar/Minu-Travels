import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServiceHero from "@/components/ServiceHero";

const CarRental = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1">
        <ServiceHero title="Car Rental" subtitle="Comfortable cars with professional drivers for local and outstation trips." />
        <section className="container px-4 mx-auto py-12 md:py-16">
          <div className="prose prose-invert max-w-none text-foreground">
            <h2 className="text-2xl font-semibold mb-4">Why choose our car rentals?</h2>
            <ul className="grid md:grid-cols-2 gap-3 list-disc pl-5 text-muted-foreground">
              <li>Sedans, SUVs, and premium options</li>
              <li>Experienced, courteous drivers</li>
              <li>Hourly, daily, and weekly plans</li>
              <li>Transparent pricing</li>
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default CarRental;


