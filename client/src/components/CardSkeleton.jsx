export default function CardSkeleton({ count = 3, dark = false }) {
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className={`overflow-hidden rounded-2xl border animate-pulse ${
            dark
              ? 'border-white/10 bg-[#06283D]/60'
              : 'border-[#E8E2D8] bg-white'
          }`}
        >
          <div className={`h-56 w-full ${dark ? 'bg-white/10' : 'bg-[#E8E2D8]/60'}`} />
          <div className="p-6 space-y-4">
            <div className={`h-6 w-2/3 rounded ${dark ? 'bg-white/15' : 'bg-[#E8E2D8]'}`} />
            <div className={`h-4 w-full rounded ${dark ? 'bg-white/10' : 'bg-[#E8E2D8]/70'}`} />
            <div className={`h-4 w-4/5 rounded ${dark ? 'bg-white/10' : 'bg-[#E8E2D8]/70'}`} />
            <div className="pt-4 flex gap-3">
              <div className={`h-9 flex-1 rounded-full ${dark ? 'bg-white/10' : 'bg-[#E8E2D8]/80'}`} />
              <div className={`h-9 flex-1 rounded-full ${dark ? 'bg-[#C9A45C]/30' : 'bg-[#C9A45C]/40'}`} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
