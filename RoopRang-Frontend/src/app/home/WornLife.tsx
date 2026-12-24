'use client';

import Link from 'next/link';

const VIDEOS = [
  {
    video: '/assets/images/worn-life/video-1.mp4',
    title: 'stretchable ribbed waistcoat with heart buttons',
    price: 980,
    mrp: 2799,
    slug: 'women-apparel',
  },
  {
    video: '/assets/images/worn-life/video-2.mp4',
    title: 'stretchable ruffled sleeve fit & flare dress',
    price: 1680,
    mrp: 3299,
    slug: 'women-apparel',
  },
  {
    video: '/assets/images/worn-life/video-3.mp4',
    title: 'stretchable ribbed peplum top',
    price: 790,
    mrp: 1799,
    slug: 'women-apparel',
  },
  {
    video: '/assets/images/worn-life/video-4.mp4',
    title: 'stretchable corset fit & flare midi dress',
    price: 1580,
    mrp: 2999,
    slug: 'women-apparel',
  },
  {
    video: '/assets/images/worn-life/video-5.mp4',
    title: 'whimsical beaded ribbed tank top',
    price: 1280,
    mrp: 2499,
    slug: 'women-apparel',
  },
];

const WornLife = () => {
  return (
    <section
      className="relative w-full overflow-hidden bg-[#2A1B12] pt-8 md:pt-10 pb-7 md:pb-9"
      style={{
        backgroundImage: 'url(/assets/images/worn-life/worn-life-bg.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="mx-auto max-w-[1450px] px-3 md:px-5">
        {/* Header */}
        <div className="mb-5 md:mb-7">
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
            WORN <span className="font-serif italic font-normal text-[#E6D7A3]">in real life.</span>
          </h2>
        </div>

        {/* Video Cards Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 md:gap-4">
          {VIDEOS.map((item, idx) => (
            <Link key={idx} href={`/products/${item.slug}`} className="group block w-full">
              {/* Video Card */}
              <div className="relative w-full aspect-[2/3] overflow-hidden rounded-md bg-black/30">
                <video
                  src={item.video}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Shop Pill */}
                <span className="absolute bottom-3 right-3 rounded-full bg-black/80 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-sm transition-colors group-hover:bg-black">
                  shop
                </span>
              </div>

              {/* Product Title */}
              <p className="mt-2 text-xs md:text-sm font-semibold text-white line-clamp-2 leading-snug">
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
      </div>
    </section>
  );
};

export default WornLife;
