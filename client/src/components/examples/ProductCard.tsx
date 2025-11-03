import ProductCard from '../ProductCard';
import productImage from "@assets/photo_1_2025-10-29_01-17-10_1762202588067.jpg";

export default function ProductCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <ProductCard 
        name="Sauvage"
        brand="Dior"
        image={productImage}
        price="R$ 580,00"
        description="Uma fragrância fresca e amadeirada, inspirada em paisagens selvagens sob um céu azul queimado pelo sol."
        match={95}
        isRecommended
      />
    </div>
  );
}
