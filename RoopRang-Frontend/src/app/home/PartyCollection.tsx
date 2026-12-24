'use client';

import Image from 'next/image';
import Link from 'next/link';

const GRID_PRODUCTS = [
  {
    image: '/assets/images/party-collection/party-1.avif',
    title: 'hello kitty beaded ribbed tank top',
    price: 1280,
    mrp: 2499,
    slug: 'women-apparel',
  },
  {
    image: '/assets/images/party-collection/party-2.webp',
    title: 'whimsy beaded ribbed tank top',
    price: 1280,
    mrp: 2499,
    slug: 'women-apparel',
  },
  {
    image: '/assets/images/party-collection/party-3.jpg',
    title: 'heart embroidered ribbed fitted top',
    price: 1480,
    mrp: 2999,
    slug: 'women-apparel',
  },
  {
    image: '/assets/images/party-collection/party-4.jpg',
    title: 'pure cotton puff sleeve top & skirt set',
    price: 3780,
    mrp: 4699,
    slug: 'women-apparel',
  },
  {
    image: '/assets/images/party-collection/party-5.jpg',
    title: 'puff sleeves cotton dobby vest top',
    price: 1480,
    mrp: 2999,
    slug: 'women-apparel',
  },
  {
    image: '/assets/images/party-collection/party-6.jpg',
    title: 'corset back cotton dobby shirt',
    price: 1480,
    mrp: 2999,
    slug: 'women-apparel',
  },
];

const PartyCollection = () => {
  return (
    <section
      className="relative w-full overflow-hidden bg-[#7A1C1C] pt-14 md:pt-20 pb-10 md:pb-12"
      style={{
        backgroundImage: 'url(/assets/images/party-collection/banner-3.webp)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Reduced left/right space */}
      <div className="mx-auto max-w-[1350px] px-2 md:px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* LEFT COLUMN — 6 product cards + CTA */}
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
                shop the party
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN — Gold Text + Big PARTY + Feature Image */}
          <div className="lg:col-span-5">
            <p className="font-serif italic text-lg md:text-xl lg:text-2xl text-[#E6D7A3] leading-snug">
              sequins, red &amp; a little extra.
            </p>

            <h2 className="font-heading text-7xl md:text-8xl lg:text-9xl font-extrabold text-white tracking-tight mt-1 mb-7">
              PARTY
            </h2>

            <Link href="/products/women-apparel" className="group block relative max-w-lg">
              <div className="relative w-full aspect-[4/5] overflow-hidden rounded bg-white/5">
                <Image
                  src="/assets/images/party-collection/party-7.jpg"
                  alt="martini beaded ribbed tank top"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 35vw"
                />

                {/* Bottom Overlay Text */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 flex items-end justify-between">
                  <span className="text-xs md:text-sm font-medium text-white">
                    martini beaded ribbed tank top
                  </span>
                  <span className="text-xs md:text-sm font-bold text-white">₹1,280</span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartyCollection;
