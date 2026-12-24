'use client';

import Image from 'next/image';
import Link from 'next/link';

const GRID_PRODUCTS = [
  {
    image: '/assets/images/vacation-collection/vacation-1.jpg',
    title: 'all over embroidered pure cotton shirt',
    price: 1680,
    mrp: 3799,
    slug: 'women-apparel',
  },
  {
    image: '/assets/images/vacation-collection/vacation-2.webp',
    title: 'pure cotton pleated top and skirt set',
    price: 3780,
    mrp: 4699,
    slug: 'women-apparel',
  },
  {
    image: '/assets/images/vacation-collection/vacation-3.jpg',
    title: 'pure cotton pin-tucked midi dress',
    price: 2830,
    mrp: 3499,
    slug: 'women-apparel',
  },
  {
    image: '/assets/images/vacation-collection/vacation-4.jpg',
    title: 'stretchable wrap top & skirt set',
    price: 1980,
    mrp: 3699,
    slug: 'women-apparel',
  },
  {
    image: '/assets/images/vacation-collection/vacation-5.jpg',
    title: 'pure cotton flared maxi skirt',
    price: 1580,
    mrp: 2499,
    slug: 'women-apparel',
  },
  {
    image: '/assets/images/vacation-collection/vacation-6.jpg',
    title: 'pure cotton wrap-tie co-ord set',
    price: 3780,
    mrp: 4899,
    slug: 'women-apparel',
  },
];

const VacationCollection = () => {
  return (
    <section
      className="relative w-full overflow-hidden bg-[#CBE8E3] pt-14 md:pt-20 pb-10 md:pb-12"
      style={{
        backgroundImage: 'url(/assets/images/vacation-collection/vacation-collection-bg.webp)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="mx-auto max-w-[1350px] px-2 md:px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* LEFT COLUMN — 6 Product Cards + CTA */}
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
                  <p className="mt-2 text-xs md:text-sm font-medium text-[#111111] line-clamp-1">
                    {item.title}
                  </p>

                  {/* Price + MRP */}
                  <div className="mt-1 flex items-baseline gap-1.5">
                    <span className="text-xs md:text-sm font-bold text-[#111111]">
                      ₹{item.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[11px] md:text-xs text-[#111111]/50 line-through">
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
                className="inline-flex items-center justify-center rounded-full bg-[#111111] px-7 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-black hover:scale-105"
              >
                shop vacation edit
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN — Text + Large Feature Card */}
          <div className="lg:col-span-5">
            <p className="font-serif italic text-lg md:text-xl lg:text-2xl text-[#111111] leading-snug">
              pack light, look good.
            </p>

            <h2 className="font-heading text-5xl md:text-6xl lg:text-7xl font-extrabold text-[#111111] tracking-tight mt-1 mb-7">
              VACATION
            </h2>

            <Link href="/products/women-apparel" className="group block relative max-w-lg">
              <div className="relative w-full aspect-[4/5] overflow-hidden rounded bg-white/5">
                <Image
                  src="/assets/images/vacation-collection/vacation-7.jpg"
                  alt="pure cotton pin-tucked midi dress"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 35vw"
                />

                {/* Bottom Overlay */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 flex items-end justify-between">
                  <span className="text-xs md:text-sm font-medium text-white">
                    pure cotton pin-tucked midi dress
                  </span>
                  <span className="text-xs md:text-sm font-bold text-white">₹2,830</span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VacationCollection;
