import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

import photo1 from "@assets/photo_1_2025-10-29_01-17-10_1762200288873.jpg";
import photo2 from "@assets/photo_2_2025-10-29_01-17-10_1762200288874.jpg";
import photo3 from "@assets/photo_3_2025-10-29_01-17-10_1762200288875.jpg";
import photo4 from "@assets/photo_4_2025-10-29_01-17-10_1762200288875.jpg";
import photo5 from "@assets/photo_5_2025-10-29_01-17-10_1762200288876.jpg";
import photo6 from "@assets/photo_6_2025-10-29_01-17-10_1762200288877.jpg";
import photo7 from "@assets/photo_7_2025-10-29_01-17-10_1762200288877.jpg";
import photo8 from "@assets/photo_8_2025-10-29_01-17-10_1762200288878.jpg";

const testimonialImages = [photo1, photo2, photo3, photo4, photo5, photo6, photo7, photo8];

export default function TestimonialsCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  return (
    <div className="relative max-w-4xl mx-auto">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-4">
          {testimonialImages.map((image, index) => (
            <div
              key={index}
              className="flex-[0_0_100%] md:flex-[0_0_80%] min-w-0"
            >
              <div className="rounded-lg overflow-hidden bg-gray-900 border border-gray-800">
                <img
                  src={image}
                  alt={`Depoimento ${index + 1}`}
                  className="w-full h-auto object-contain max-h-[500px]"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <Button
        variant="ghost"
        size="icon"
        onClick={scrollPrev}
        data-testid="button-carousel-prev"
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white border border-gray-700 rounded-full h-10 w-10"
      >
        <ChevronLeft className="h-6 w-6" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        onClick={scrollNext}
        data-testid="button-carousel-next"
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white border border-gray-700 rounded-full h-10 w-10"
      >
        <ChevronRight className="h-6 w-6" />
      </Button>

      <div className="flex justify-center gap-2 mt-4">
        {testimonialImages.map((_, index) => (
          <button
            key={index}
            onClick={() => emblaApi?.scrollTo(index)}
            className={`h-2 rounded-full transition-all ${
              index === selectedIndex
                ? "w-8 bg-[#FFD700]"
                : "w-2 bg-gray-600 hover:bg-gray-500"
            }`}
            aria-label={`Ir para depoimento ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
