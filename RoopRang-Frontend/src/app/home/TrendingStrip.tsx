'use client';

import Link from 'next/link';

const TAGS = [
  { label: 'sweatshirts 2 for 1500 · 3 for 1999', slug: 'sweatshirts' },
  { label: 'christmas party', slug: 'christmas-party' },
  { label: 'animal print', slug: 'animal-print', active: true },
  { label: 'vacation', slug: 'vacation' },
  { label: 'puff-sleeve vests', slug: 'puff-sleeve-vests' },
  { label: 'winterwear', slug: 'winterwear' },
  { label: 'polka', slug: 'polka' },
  { label: 'stripes', slug: 'stripes' },
  { label: 'off-shoulder tees', slug: 'off-shoulder-tees' },
];

const TrendingStrip = () => {
  return (
    <section className="w-full bg-[#141414]">
      <div className="mx-auto flex max-w-[1400px] items-center gap-3 overflow-x-auto px-4 py-4 no-scrollbar">
        <span className="flex-shrink-0 text-[11px] font-bold uppercase tracking-[0.18em] text-[#D4AF37]">
          TRENDING
        </span>

        <div className="flex items-center gap-2">
          {TAGS.map(tag => (
            <Link
              key={tag.slug}
              href={`/products/${tag.slug}`}
              className={
                tag.active
                  ? 'flex-shrink-0 whitespace-nowrap rounded-full bg-[#F2D08A] px-4 py-2 text-xs font-semibold text-[#1A1A2E] transition-all duration-300 hover:bg-[#D4AF37]'
                  : 'flex-shrink-0 whitespace-nowrap rounded-full border border-white/25 px-4 py-2 text-xs font-medium text-white transition-all duration-300 hover:border-[#D4AF37] hover:text-[#D4AF37]'
              }
            >
              {tag.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingStrip;
