import heroImage from "@/assets/hero-travel.jpg";

type ServiceHeroProps = {
  title: string;
  subtitle?: string;
  imageUrl?: string;
};

const ServiceHero = ({ title, subtitle, imageUrl }: ServiceHeroProps) => {
  return (
    <section className="relative min-h-[70vh] flex items-end overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${imageUrl ?? heroImage})` }}
      >
        <div className="absolute inset-0 bg-[var(--gradient-hero)] opacity-80" />
      </div>

      <div className="container relative z-10 px-4 pb-16 mx-auto text-white">
        <h1 className="text-4xl md:text-6xl font-bold drop-shadow-md">{title}</h1>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-white/90 text-lg md:text-xl">{subtitle}</p>
        )}
      </div>
    </section>
  );
};

export default ServiceHero;


