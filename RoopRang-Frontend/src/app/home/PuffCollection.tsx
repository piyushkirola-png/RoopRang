'use client';

import Image from 'next/image';
import Link from 'next/link';

const GRID_PRODUCTS = [
  {
    image: '/assets/images/puff-collection/puff-2.jpg',
    title: 'puff sleeves rayon twill vest top',
    price: 1480,
    mrp: 2999,
    slug: 'women-apparel',
  },
  {
    image: '/assets/images/puff-collection/puff-3.jpg',
    title: 'puff sleeves rayon twill vest top',
    price: 1480,
    mrp: 2999,
    slug: 'women-apparel',
  },
  {
    image: '/assets/images/puff-collection/puff-4.jpg',
    title: 'puff sleeves rayon twill vest top',
    price: 1480,
    mrp: 2999,
    slug: 'women-apparel',
  },
  {
    image: '/assets/images/puff-collection/puff-5.jpg',
    title: 'puff sleeves cotton dobby vest top',
    price: 1480,
    mrp: 2999,
    slug: 'women-apparel',
  },
  {
    image: '/assets/images/puff-collection/puff-6.avif',
    title: 'puff sleeves cotton dobby vest top',
    price: 1480,
    mrp: 2999,
    slug: 'women-apparel',
  },
  {
    image: '/assets/images/puff-collection/puff-7.avif',
    title: 'puff sleeves cotton dobby vest top',
    price: 1480,
    mrp: 2999,
    slug: 'women-apparel',
  },
];

const PuffCollection = () => {
  return (
    <section
      className="relative w-full overflow-hidden bg-[#5C1F28] pt-14 md:pt-20 pb-10 md:pb-12"
      style={{
        backgroundImage: 'url(/assets/images/puff-collection/puff-collection-bg.webp)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="mx-auto max-w-[1350px] px-2 md:px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* LEFT COLUMN — Gold Text + PUFF + Large Feature Card */}
          <div className="lg:col-span-5">
            <p className="font-serif italic text-lg md:text-xl lg:text-2xl text-[#E6D7A3] leading-snug">
              rayon rtw vest tops, just in.
            </p>

            <h2 className="font-heading text-7xl md:text-8xl lg:text-9xl font-extrabold text-white tracking-tight mt-1 mb-7">
              PUFF
            </h2>

            <Link href="/products/women-apparel" className="group block relative max-w-lg">
              <div className="relative w-full aspect-[4/5] overflow-hidden rounded bg-white/5">
                <Image
                  src="/assets/images/puff-collection/puff-1.jpg"
                  alt="puff sleeves rayon twill vest top with trims"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 35vw"
                />

                {/* Bottom Overlay */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 flex items-end justify-between">
                  <span className="text-xs md:text-sm font-medium text-white">
                    puff sleeves rayon twill vest top with trims
                  </span>
                  <span className="text-xs md:text-sm font-bold text-white">₹1,480</span>
                </div>
              </div>
            </Link>
          </div>

          {/* RIGHT COLUMN — 6 Small Cards in 2x3 Grid + CTA */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-5 md:gap-x-7 gap-y-7">
              {GRID_PRODUCTS.map((item, idx) => (
                <Link
                  key={idx}
                  href={`/products/${item.slug}`}
                  className="group block w-full max-w-[260px] mx-auto"
                >
                  <div className="relative w-full aspect-[3/4] overflow-hidden rounded bg-white/5">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 45vw, 24vw"
                    />
                  </div>

                  {/* Product Title */}
                  <p className="mt-2 text-xs md:text-sm font-medium text-white line-clamp-1">
                    {item.title}
                  </p>

                  {/* Price + MRP */}
                  <div className="mt-1 flex items-baseline gap-1.5">
                    <span className="text-xs md:text-sm font-bold text-white">
                      ₹{item.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[11px] md:text-xs text-white/50 line-through">
                      ₹{item.mrp.toLocaleString('en-IN')}
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            {/* CTA Button */}
            <div className="mt-7">
              <Link
                href="/products"
                className="inline-flex items-center justify-center rounded-full bg-[#F4E3A1] px-7 py-3 text-sm font-bold text-[#111111] transition-all duration-300 hover:bg-[#e6d27a] hover:scale-105"
              >
                shop vest tops
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PuffCollection;
