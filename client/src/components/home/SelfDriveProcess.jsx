import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    num: '01',
    title: 'Choose Your Car',
    desc: 'Browse our self-drive fleet and pick the vehicle that suits your trip.',
  },
  {
    num: '02',
    title: 'Select Rental Dates',
    desc: 'Choose your pickup and return locations, dates, and times.',
  },
  {
    num: '03',
    title: 'Submit Booking & Verify Eligibility',
    desc: 'Submit your enquiry. Our team confirms availability and verifies eligibility.',
  },
  {
    num: '04',
    title: 'Collect Your Car',
    desc: 'Complete handover formalities and inspect the vehicle before departure.',
  },
  {
    num: '05',
    title: 'Enjoy Your Drive & Return',
    desc: 'Travel on your own terms and return the vehicle as scheduled.',
  },
];

export default function SelfDriveProcess() {
  const lineRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: lineRef.current,
            start: 'top 80%',
          },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="py-20 lg:py-28 bg-[#06283D] text-[#FFF9EE]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
            SELF-DRIVE RENTAL PROCESS
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold">
            5 Simple Steps to Hit the Road.
          </h2>
        </div>

        <div className="relative">
          <div
            ref={lineRef}
            className="hidden lg:block absolute top-8 left-10 right-10 h-[2px] origin-left bg-gradient-to-r from-[#C9A45C]/30 via-[#C9A45C] to-[#C9A45C]/30"
          />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5 relative z-10">
            {steps.map((step) => (
              <div key={step.num} className="flex flex-col items-start lg:items-center lg:text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#C9A45C] bg-[#031725] font-serif text-lg font-semibold text-[#C9A45C] shadow-lg">
                  {step.num}
                </div>
                <h3 className="mt-5 font-serif text-xl font-semibold text-[#FFF9EE]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#FFF9EE]/75">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
