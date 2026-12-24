'use client';

import Image from 'next/image';
import Link from 'next/link';

const GRID_PRODUCTS = [
  {
    image: '/assets/images/bare-collection/bare-2.webp',
    title: 'off shoulder washed cotton tee',
    price: 870,
    mrp: 1699,
    slug: 'women-apparel',
  },
  {
    image: '/assets/images/bare-collection/bare-3.webp',
    title: 'off shoulder washed cotton tee',
    price: 870,
    mrp: 1699,
    slug: 'women-apparel',
  },
  {
    image: '/assets/images/bare-collection/bare-4.webp',
    title: 'off shoulder washed cotton tee',
    price: 870,
    mrp: 1699,
    slug: 'women-apparel',
  },
  {
    image: '/assets/images/bare-collection/bare-5.webp',
    title: 'off shoulder washed cotton tee',
    price: 870,
    mrp: 1699,
    slug: 'women-apparel',
  },
  {
    image: '/assets/images/bare-collection/bare-6.webp',
    title: 'off shoulder washed cotton tee',
    price: 870,
    mrp: 1699,
    slug: 'women-apparel',
  },
  {
    image: '/assets/images/bare-collection/bare-7.webp',
    title: 'off shoulder washed cotton tee',
    price: 870,
    mrp: 1699,
    slug: 'women-apparel',
  },
];

const BareCollection = () => {
  return (
    <section
      className="relative w-full overflow-hidden bg-[#F5E6A8] pt-14 md:pt-20 pb-10 md:pb-12"
      style={{
        backgroundImage: 'url(/assets/images/bare-collection/bare-collection-bg.webp)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="mx-auto max-w-[1350px] px-2 md:px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* LEFT COLUMN — Text + Large Feature Card */}
          <div className="lg:col-span-5">
            <p className="font-serif italic text-lg md:text-xl lg:text-2xl text-[#111111] leading-snug">
              off-shoulder tees, on repeat.
            </p>
            <h2 className="font-heading text-7xl md:text-8xl lg:text-9xl font-extrabold text-[#111111] tracking-tight mt-1 mb-7">
              BARE
            </h2>

            <Link href="/products/women-apparel" className="group block relative max-w-lg">
              <div className="relative w-full aspect-[4/5] overflow-hidden rounded bg-black/5">
                <Image
                  src="/assets/images/bare-collection/bare-1.webp"
                  alt="off shoulder washed cotton tee"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 35vw"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 flex items-end justify-between">
                  <span className="text-xs md:text-sm font-medium text-white">
                    off shoulder washed cotton tee
                  </span>
                  <span className="text-xs md:text-sm font-bold text-white">₹870</span>
                </div>
              </div>
            </Link>
          </div>

          {/* RIGHT COLUMN — 6 Small Cards + Dark CTA */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-5 md:gap-x-7 gap-y-7">
              {GRID_PRODUCTS.map((item, idx) => (
                <Link
                  key={idx}
                  href={`/products/${item.slug}`}
                  className="group block w-full max-w-[260px] mx-auto"
                >
                  <div className="relative w-full aspect-[3/4] overflow-hidden rounded bg-black/5">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 45vw, 24vw"
                    />
                  </div>
                  <p className="mt-2 text-xs md:text-sm font-medium text-[#111111] line-clamp-1">
                    {item.title}
                  </p>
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
            <div className="mt-7">
              <Link
                href="/products"
                className="inline-flex items-center justify-center rounded-full bg-[#111111] px-7 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-black hover:scale-105"
              >
                shop tees
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BareCollection;
