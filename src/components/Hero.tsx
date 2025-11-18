import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    eyebrow: "Siasa Poa Civic Journey",
    heading: "Chanuka. Chukua Nafasi.",
    description:
      "Awaken your civic power. Register, vote, and keep leaders accountable through informed participation.",
    cta: { label: "Start Learning", target: "about" },
    background: "/siasapoa_img.jpg",
  },
  {
    eyebrow: "County Peace Circles",
    heading: "Build Unity Through Dialogue.",
    description:
      "Grassroots forums and youth caravans equip every ward with the knowledge to protect democracy peacefully.",
    cta: { label: "See Programs", target: "leaders" },
    background: "/community_civic_ed.jpg",
  },
  {
    eyebrow: "Election Day Preparedness",
    heading: "Every Vote, Every Voice.",
    description:
      "Understand the full election cycle—from registration to results—and inspire others to show up at the ballot.",
    cta: { label: "Voting Guide", target: "voting" },
    background: "/siasapoa_hero3.jpg",
  },
];

const Hero = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 40 });

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    onSelect();

    const autoplay = setInterval(() => {
      emblaApi.scrollNext();
    }, 7000);

    return () => {
      emblaApi.off("select", onSelect);
      clearInterval(autoplay);
    };
  }, [emblaApi, onSelect]);

  return (
    <section id="home" className="relative overflow-hidden pb-12 pt-4 md:pb-16">
      <div className="container px-0 md:px-4">
        <div className="relative">
          <div className="overflow-hidden rounded-none md:rounded-[40px]" ref={emblaRef}>
            <div className="flex">
              {slides.map((slide, index) => (
                <div key={slide.heading} className="relative min-w-0 flex-[0_0_100%]">
                  <div className="relative min-h-[90vh] w-full md:min-h-[105vh]">
                    <img
                      src={slide.background}
                      alt={slide.heading}
                      className="absolute inset-0 h-full w-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/70 to-black/20" />

                    <div className="relative z-10 flex h-full flex-col justify-center px-6 py-16 text-white md:px-16 lg:px-24">
                      <AnimatePresence mode="wait">
                        {selectedIndex === index && (
                          <motion.div
                            key={slide.heading}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.6 }}
                            className="max-w-3xl space-y-6"
                          >
                            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-primary">{slide.eyebrow}</p>
                            <h1 className="text-4xl font-bold leading-tight md:text-6xl">{slide.heading}</h1>
                            <p className="text-lg text-white/80 md:text-xl">{slide.description}</p>
                            <Button
                              size="lg"
                              className="w-fit bg-white text-primary hover:bg-white/90"
                              onClick={() => scrollToSection(slide.cta.target)}
                            >
                              {slide.cta.label}
                            </Button>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="absolute left-6 top-1/2 z-20 -translate-y-1/2">
            <button
              aria-label="Previous slide"
              className="rounded-full border border-white/40 bg-white/20 p-3 text-white backdrop-blur hover:bg-white/30"
              onClick={scrollPrev}
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
          </div>
          <div className="absolute right-6 top-1/2 z-20 -translate-y-1/2">
            <button
              aria-label="Next slide"
              className="rounded-full border border-white/40 bg-white/20 p-3 text-white backdrop-blur hover:bg-white/30"
              onClick={scrollNext}
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => emblaApi?.scrollTo(index)}
                className={`h-2 rounded-full transition-all ${selectedIndex === index ? "w-10 bg-white" : "w-4 bg-white/40"}`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
