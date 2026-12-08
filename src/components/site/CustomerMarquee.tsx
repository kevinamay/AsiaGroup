import { ASIA_GROUP_DATA } from "@/data/asiaGroupData";

export function CustomerMarquee() {
  const midpoint = Math.ceil(ASIA_GROUP_DATA.customerLogos.length / 2);
  const row1 = ASIA_GROUP_DATA.customerLogos.slice(0, midpoint);
  const row2 = ASIA_GROUP_DATA.customerLogos.slice(midpoint);

  return (
    <div className="min-w-0 relative overflow-hidden py-2 marquee-wrapper space-y-4">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-white to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white to-transparent z-10" />

      {/* Baris 1: Bergulir ke kiri */}
      <div className="overflow-hidden">
        <div className="animate-marquee-left">
          {[...row1, ...row1].map((brand, idx) => (
            <div
              key={`row1-${brand.name}-${idx}`}
              className="w-36 sm:w-44 h-20 sm:h-24 mr-4 shrink-0 bg-white p-3 flex items-center justify-center"
            >
              <img
                src={brand.image}
                alt={brand.name}
                className="max-h-full max-w-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Baris 2: Bergulir ke kanan */}
      <div className="overflow-hidden">
        <div className="animate-marquee-right">
          {[...row2, ...row2].map((brand, idx) => (
            <div
              key={`row2-${brand.name}-${idx}`}
              className="w-36 sm:w-44 h-20 sm:h-24 mr-4 shrink-0 bg-white p-3 flex items-center justify-center"
            >
              <img
                src={brand.image}
                alt={brand.name}
                className="max-h-full max-w-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
