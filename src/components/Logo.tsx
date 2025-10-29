import { Link } from "react-router-dom";

type LogoProps = {
  showText?: boolean;
  className?: string;
  imgClassName?: string;
};

const Logo = ({ showText = true, className, imgClassName }: LogoProps) => {
  return (
    <Link to="/" className={`flex items-center gap-2 ${className ?? ""}`}>
      <img
        src="/logo.png"
        alt="Minu Travels logo"
        className={imgClassName ?? "w-28 md:w-36 h-auto"}
      />
      {showText && (
        <span className="text-xl md:text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Minu Travels
        </span>
      )}
    </Link>
  );
};

export default Logo;


