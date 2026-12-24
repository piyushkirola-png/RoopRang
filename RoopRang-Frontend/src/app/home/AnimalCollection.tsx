'use client';

import Image from 'next/image';
import Link from 'next/link';

const SMALL_PRODUCTS = [
  {
    image: '/assets/images/animal-vacation/animal-2.jpg',
    title: 'pure cotton puff sleeve top & skirt set',
    price: 3780,
    mrp: 4699,
    slug: 'women-apparel',
  },
  {
    image: '/assets/images/animal-vacation/animal-3.jpg',
    title: 'pure cotton puff sleeve top & skirt set',
    price: 3780,
    mrp: 4699,
    slug: 'women-apparel',
  },
  {
    image: '/assets/images/animal-vacation/animal-4.webp',
    title: 'pure cotton puff sleeve top & skirt set',
    price: 3780,
    mrp: 4699,
    slug: 'women-apparel',
  },
];

const AnimalCollection = () => {
  return (
    <section
      className="relative w-full overflow-hidden bg-[#3B2518] pt-14 md:pt-20 pb-10 md:pb-12"
      style={{
        backgroundImage: 'url(/assets/images/animal-vacation/animal-vacation-bg.webp)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="mx-auto max-w-[1350px] px-2 md:px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Text + Large Feature Image */}
          <div className="lg:col-span-5">
            <p className="font-serif italic text-lg md:text-xl lg:text-2xl text-[#E6D7A3] leading-snug">
              zebra, tiger, a little wild.
            </p>

            <h2 className="font-heading text-6xl md:text-7xl lg:text-8xl font-extrabold text-white tracking-tight mt-1 mb-6">
              ANIMAL
            </h2>

            <Link href="/products/women-apparel" className="group block relative max-w-lg">
              <div className="relative w-full aspect-[4/5] overflow-hidden rounded bg-white/5">
                <Image
                  src="/assets/images/animal-vacation/animal-1.jpg"
                  alt="pure linen zebra print puff sleeve top & pants co-ord set"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 35vw"
                />

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 flex items-end justify-between">
                  <span className="text-xs md:text-sm font-medium text-white">
                    pure linen zebra print puff sleeve top & pants co-ord set
                  </span>
                  <span className="text-xs md:text-sm font-bold text-white">₹3,780</span>
                </div>
              </div>
            </Link>
          </div>

          {/* RIGHT COLUMN — 3 small cards, then button below aligned to the left of this column */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 md:gap-7 lg:pt-[108px]">
              {SMALL_PRODUCTS.map((item, idx) => (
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
                      sizes="(max-width: 640px) 100vw, 24vw"
                    />
                  </div>

                  <p className="mt-2 text-xs md:text-sm font-medium text-white line-clamp-1">
                    {item.title}
                  </p>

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

            {/* Button placed below the 3 cards, aligned left of right column (sits beside big image bottom) */}
            <div className="mt-12 lg:mt-24 flex justify-start">
              <Link
                href="/products"
                className="inline-flex items-center justify-center rounded-full bg-[#F4E3A1] px-7 py-3 text-sm font-bold text-[#111111] transition-all duration-300 hover:bg-[#e6d27a] hover:scale-105"
              >
                shop animal print
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AnimalCollection;
