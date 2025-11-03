import logoImage from "@assets/LOGOTIPO_NAIPERS_CLUB (1)_1762200270606.png";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <img 
        src={logoImage} 
        alt="Naiper's Club" 
        className="h-20 md:h-24 w-auto object-contain"
      />
    </div>
  );
}
