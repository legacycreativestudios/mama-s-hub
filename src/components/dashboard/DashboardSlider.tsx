import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

const BANNERS = [
  {
    id: 1,
    image: "/src/assets/banners/postnatal.png",
    alt: "Postnatal Mastery Course",
    title: "Postnatal Mastery",
    subtitle: "Expert-led care for you and your baby",
  },
  {
    id: 2,
    image: "/src/assets/banners/community.png",
    alt: "Global Mama Circle",
    title: "Global Mama Circle",
    subtitle: "Join the conversation in our global hub",
  },
  {
    id: 3,
    image: "/src/assets/banners/wellness.png",
    alt: "Mama Wellness Resources",
    title: "Daily Wellness",
    subtitle: "Reimagined resources for the modern mama",
  },
];

const DashboardSlider = () => {
  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  );

  return (
    <section className="w-full pb-2">
      <Carousel
        plugins={[plugin.current]}
        className="w-full"
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
        opts={{
          loop: true,
          align: "start",
        }}
      >
        <CarouselContent className="-ml-2 md:-ml-4">
          {BANNERS.map((banner) => (
            <CarouselItem key={banner.id} className="pl-2 md:pl-4">
              <div className="relative group cursor-pointer overflow-hidden rounded-xl border border-slate-100">
                <div className="aspect-[2/1] sm:aspect-[3/1]">
                  <img
                    src={banner.image}
                    alt={banner.alt}
                    className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Subtle Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent pointer-events-none" />
                  
                  {/* Text Overlay */}
                  <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-10 pointer-events-none">
                    <div className="flex flex-col gap-1 md:gap-2">
                      <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/90 drop-shadow-sm">
                        Featured
                      </span>
                      <h3 className="text-xl md:text-3xl font-black tracking-tight text-white drop-shadow-md">
                        {banner.title}
                      </h3>
                    </div>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  );
};

export default DashboardSlider;
