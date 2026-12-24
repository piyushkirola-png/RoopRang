'use client';

import Image from 'next/image';
import Link from 'next/link';

const LOVED_PRODUCTS = [
  {
    image: '/assets/images/loved-collection/loved-1.jpg',
    title: 'stretchable pleated midi skirt',
    price: 1180,
    mrp: 2999,
    slug: 'women-apparel',
  },
  {
    image: '/assets/images/loved-collection/loved-2.jpg',
    title: 'cotton quarter sleeves raglan tee',
    price: 870,
    mrp: 1699,
    slug: 'women-apparel',
  },
  {
    image: '/assets/images/loved-collection/loved-3.jpg',
    title: 'paneled corset midi dress',
    price: 3280,
    mrp: 4899,
    slug: 'women-apparel',
  },
  {
    image: '/assets/images/loved-collection/loved-4.webp',
    title: 'stretchable ribbed flared peplum top',
    price: 980,
    mrp: 1899,
    slug: 'women-apparel',
  },
  {
    image: '/assets/images/loved-collection/loved-5.jpg',
    title: 'stretchable gold accent wrap top',
    price: 920,
    mrp: 1899,
    slug: 'women-apparel',
  },
  {
    image: '/assets/images/loved-collection/loved-6.jpg',
    title: 'stretchable corset fit & flare midi dress',
    price: 1580,
    mrp: 3699,
    slug: 'women-apparel',
  },
  {
    image: '/assets/images/loved-collection/loved-7.jpg',
    title: 'stretchable ribbed gold accent peplum top',
    price: 920,
    mrp: 1899,
    slug: 'women-apparel',
  },
  {
    image: '/assets/images/loved-collection/loved-8.jpg',
    title: 'off shoulder washed cotton tee',
    price: 870,
    mrp: 1699,
    slug: 'women-apparel',
  },
];

const LovedCollection = () => {
  return (
    <section
      className="relative w-full overflow-hidden bg-[#D4F1EC] pt-12 md:pt-16 pb-12 md:pb-16"
      style={{
        backgroundImage: 'url(/assets/images/loved-collection/loved-collection-bg.webp)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="mx-auto max-w-[1350px] px-2 md:px-4">
        {/* Header */}
        <div className="mb-8 md:mb-10">
          <p className="text-[10px] md:text-xs font-medium italic text-[#111111]/80 leading-tight mb-1">
            ranked by what you
            <br />
            bought this month.
          </p>

          <h2 className="font-heading text-5xl md:text-6xl lg:text-7xl font-extrabold text-[#111111] tracking-tight">
            LOVED
          </h2>
        </div>

        {/* 4x2 Product Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-8">
          {LOVED_PRODUCTS.map((item, idx) => (
            <Link key={idx} href={`/products/${item.slug}`} className="group block w-full">
              <div className="relative w-full aspect-[3/4] overflow-hidden rounded bg-black/5">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 45vw, 24vw"
                />

                {/* Rank Badge */}
                <span className="absolute left-2 top-2 rounded bg-[#111111] px-1.5 py-0.5 text-[9px] font-bold lowercase tracking-wider text-white">
                  no. {idx + 1}
                </span>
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

        {/* Bottom Centered CTA Button */}
        <div className="mt-10 md:mt-12 flex justify-center">
          <Link
            href="/products"
            className="inline-flex items-center justify-center rounded-full bg-[#111111] px-8 py-3 text-xs md:text-sm font-semibold text-white transition-all duration-300 hover:bg-black hover:scale-105"
          >
            see all most loved
          </Link>
        </div>
      </div>
    </section>
  );
};

export default LovedCollection;
