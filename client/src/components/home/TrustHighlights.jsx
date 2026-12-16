import { Award, Car, HeartHandshake, ShieldCheck, Wallet } from 'lucide-react';

const highlights = [
  { icon: ShieldCheck, title: 'Safe & Secure Travel' },
  { icon: Award, title: 'Professional Drivers' },
  { icon: Car, title: 'Clean & Comfortable Cars' },
  { icon: Wallet, title: 'Affordable Travel Options' },
  { icon: HeartHandshake, title: 'Customer-Focused Service' },
];

export default function TrustHighlights() {
  return (
    <section className="border-b border-[#E8E2D8] bg-[#FFF9EE] py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex flex-col items-center text-center gap-3 p-3"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C9A45C]/40 bg-white text-[#C9A45C] shadow-sm">
                  <Icon className="h-5 w-5 stroke-[1.5]" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#06283D]">
                  {item.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
