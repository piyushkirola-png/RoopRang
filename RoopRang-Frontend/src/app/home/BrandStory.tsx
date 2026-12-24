'use client';

import Link from 'next/link';

const BrandStory = () => {
  return (
    <section className="w-full bg-[#111111] py-16 md:py-24 text-white">
      <div className="mx-auto max-w-4xl px-4">
        {/* Eyebrow */}
        <p className="text-center text-[10px] md:text-xs font-medium uppercase tracking-[0.2em] text-[#E6D7A3] mb-3">
          Delhi · Since 2026 · Built by Portnova
        </p>

        {/* Main Heading */}
        <h2 className="text-center font-heading text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight mb-6">
          RUN BY{' '}
          <span className="block font-serif italic font-normal text-[#E6D7A3]">Portnova.</span>
        </h2>

        {/* Paragraph 1 */}
        <div className="mx-auto max-w-2xl text-center sm:text-left text-sm md:text-base text-white/80 leading-relaxed space-y-4 mb-8">
          <p>
            Fashion is more than just clothing. It is about expressing who you are, feeling
            confident in what you wear, and finding styles that match your personality. We created
            RoopRang with a simple vision: to bring fashionable, stylish and comfortable clothing
            closer to everyone through an easy and accessible online shopping experience.
          </p>
          <p>
            RoopRang is built on the idea that everyone deserves to wear clothes that reflect their
            individuality. We bring together modern trends, thoughtful designs, quality fabrics and
            affordable prices to make fashion accessible for everyone.
          </p>
        </div>

        {/* Gold Divider */}
        <div className="w-[100%] mx-auto relative left-1/2 -translate-x-1/2 h-px bg-[#E6D7A3] mb-10" />

        {/* Highlight Quote */}
        <p className="text-center font-serif italic text-xl md:text-2xl lg:text-3xl text-white mb-8">
          We make clothes that fit people, not the other way around.
        </p>

        {/* 3-Column Vision + Founders */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          <div className="border-t border-white/20 pt-4">
            <h3 className="text-xs md:text-sm font-bold uppercase tracking-wider text-[#E6D7A3] mb-2">
              Our Vision
            </h3>
            <p className="text-sm text-white/80 leading-relaxed">
              We believe great fashion should combine good design, comfort, quality and
              affordability. Our goal is to make everyday fashion more accessible while helping
              people express themselves with confidence.
            </p>
          </div>

          <div className="border-t border-white/20 pt-4">
            <h3 className="text-xs md:text-sm font-bold uppercase tracking-wider text-[#E6D7A3] mb-2">
              Rakesh
            </h3>
            <p className="text-sm text-white/80 leading-relaxed">
              He founded RoopRang in 2026 with a vision to build a fashion-focused e-commerce brand
              that makes stylish and affordable clothing accessible to everyone.
            </p>
          </div>

          <div className="border-t border-white/20 pt-4">
            <h3 className="text-xs md:text-sm font-bold uppercase tracking-wider text-[#E6D7A3] mb-2">
              Robin
            </h3>
            <p className="text-sm text-white/80 leading-relaxed">
              He joined the journey to build RoopRang alongside Rakesh, bringing his ideas,
              dedication and business vision to help grow the brand and create a better online
              fashion experience.
            </p>
          </div>
        </div>

        {/* Paragraph 2 */}
        <div className="mx-auto max-w-2xl text-center sm:text-left text-sm md:text-base text-white/80 leading-relaxed space-y-4 mb-10">
          <p>
            Unlike brands that simply follow trends, RoopRang focuses on bringing together style,
            quality and affordability. As an e-commerce brand, we aim to make discovering and
            shopping for fashion simple, convenient and enjoyable.
          </p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center border-t border-white/10 pt-8">
          <div>
            <p className="text-2xl md:text-3xl font-extrabold text-white">10 lakh+</p>
            <p className="text-[11px] md:text-xs text-white/60 mt-1">customers</p>
          </div>
          <div>
            <p className="text-2xl md:text-3xl font-extrabold text-white">100</p>
            <p className="text-[11px] md:text-xs text-white/60 mt-1">people on the team</p>
          </div>
          <div>
            <p className="text-2xl md:text-3xl font-extrabold text-white">₹0</p>
            <p className="text-[11px] md:text-xs text-white/60 mt-1">outside funding</p>
          </div>
          <div>
            <p className="text-2xl md:text-3xl font-extrabold text-white">100%</p>
            <p className="text-[11px] md:text-xs text-white/60 mt-1">made in India, by us</p>
          </div>
        </div>

        {/* Read Our Story Button */}
        <div className="text-center mt-10">
          <Link
            href="/about"
            className="inline-block bg-[#E6D7A3] text-[#111111] px-8 py-3 text-xs md:text-sm uppercase tracking-[0.15em] font-semibold hover:bg-white transition-all duration-300"
          >
            Read Our Story
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BrandStory;
