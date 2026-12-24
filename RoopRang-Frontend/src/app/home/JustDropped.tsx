'use client';

import { useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const JUST_DROPPED_ITEMS = [
  {
    image: '/assets/images/just-dopped/Stretchable-top.avif',
    title: 'stretchable draped crop top',
    price: 590,
    mrp: 1599,
    slug: 'women-apparel',
  },
  {
    image: '/assets/images/just-dopped/blue-seaside.png',
    title: 'stretchable draped crop top',
    price: 590,
    mrp: 1599,
    slug: 'women-apparel',
  },
  {
    image: '/assets/images/just-dopped/pink-outfit.jpg',
    title: 'stretchable asymmetrical ruched top',
    price: 740,
    mrp: 1999,
    slug: 'women-apparel',
  },
  {
    image: '/assets/images/just-dopped/olive-suit.jpg',
    title: 'pure cotton leopard print puff sleeve top',
    price: 3780,
    mrp: 4699,
    slug: 'women-apparel',
  },
  {
    image: '/assets/images/just-dopped/maroon-suit.jpg',
    title: 'stretchable ribbed full sleeves flared top',
    price: 1180,
    mrp: 2199,
    slug: 'women-apparel',
  },
  {
    image: '/assets/images/just-dopped/Velvet-Top.avif',
    title: 'stretchable ribbed full sleeves top',
    price: 1180,
    mrp: 2199,
    slug: 'women-apparel',
  },
  {
    image: '/assets/images/just-dopped/green-cafe.jpg',
    title: 'relaxed everyday co-ord set',
    price: 1980,
    mrp: 2999,
    slug: 'women-apparel',
  },
  {
    image: '/assets/images/just-dopped/navy-beach.jpg',
    title: 'breezy coastal maxi dress',
    price: 2480,
    mrp: 3599,
    slug: 'women-apparel',
  },
  {
    image: '/assets/images/just-dopped/urban-street.jpg',
    title: 'urban street oversized tee',
    price: 980,
    mrp: 1799,
    slug: 'women-apparel',
  },
  {
    image: '/assets/images/just-dopped/yellow-dress.jpg',
    title: 'sunlit yellow midi dress',
    price: 2980,
    mrp: 4299,
    slug: 'women-apparel',
  },
];

const JustDropped = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const dragState = useRef({ startX: 0, startScrollLeft: 0, moved: false });

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const onMouseDown = (e: MouseEvent) => {
      draggingRef.current = true;
      dragState.current = {
        startX: e.pageX - el.offsetLeft,
        startScrollLeft: el.scrollLeft,
        moved: false,
      };
      el.style.cursor = 'grabbing';
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!draggingRef.current) return;
      e.preventDefault();
      const x = e.pageX - el.offsetLeft;
      const walk = x - dragState.current.startX;
      if (Math.abs(walk) > 5) dragState.current.moved = true;
      el.scrollLeft = dragState.current.startScrollLeft - walk;
    };

    const onMouseUp = () => {
      draggingRef.current = false;
      el.style.cursor = 'grab';
    };

    el.style.cursor = 'grab';
    el.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    return () => {
      el.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, []);

  const handleItemClick = (e: React.MouseEvent) => {
    if (dragState.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      dragState.current.moved = false;
    }
  };

  return (
    <section className="py-10 md:py-14 bg-[#FAF8F5]">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-6 md:mb-8">
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-[#111111] tracking-tight">
            JUST <span className="font-serif italic font-normal text-[#4A2E1B]">dropped.</span>
          </h2>
          <p className="mt-1.5 text-xs md:text-sm font-mono tracking-wide text-gray-600">
            newest first, straight from the wednesday launch
          </p>
        </div>

        {/* Product Row */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-2 select-none"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            scrollSnapType: 'x proximity',
          }}
        >
          {JUST_DROPPED_ITEMS.map((item, idx) => (
            <Link
              key={idx}
              href={`/products/${item.slug}`}
              onClick={handleItemClick}
              draggable={false}
              className="group flex-shrink-0 w-[210px] sm:w-[240px] lg:w-[260px]"
              style={{ scrollSnapAlign: 'start' }}
            >
              {/* Image */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md bg-[#F5F5F5]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  draggable={false}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 210px, (max-width: 1024px) 240px, 260px"
                />
              </div>

              {/* Title */}
              <p className="mt-3 line-clamp-1 text-sm font-medium text-[#111111]">{item.title}</p>

              {/* Price + MRP */}
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-sm font-bold text-[#111111]">
                  ₹{item.price.toLocaleString('en-IN')}
                </span>
                {item.mrp && (
                  <span className="text-xs text-gray-400 line-through">
                    ₹{item.mrp.toLocaleString('en-IN')}
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default JustDropped;
