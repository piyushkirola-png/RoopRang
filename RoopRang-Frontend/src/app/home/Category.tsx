'use client';
import Link from 'next/link';
import Image from 'next/image';

const CATEGORIES = [
  { id: 1, name: 'SKIRTS', slug: 'skirts', image: '/assets/images/category/skirts.jpg' },
  { id: 2, name: 'SHIRTS', slug: 'shirts', image: '/assets/images/category/shirts.jpg' },
  { id: 3, name: 'TOPS', slug: 'tops', image: '/assets/images/category/tops.jpg' },
  { id: 4, name: 'DENIM', slug: 'denim', image: '/assets/images/category/denim.jpg' },
  {
    id: 5,
    name: 'MEN FOOTWEAR',
    slug: 'men-footwear',
    image: '/assets/images/category/men-footwear.jpg',
  },
  {
    id: 6,
    name: 'WOMEN FOOTWEAR',
    slug: 'women-footwear',
    image: '/assets/images/category/women-footwear.jpg',
  },
];

const Category = () => {
  return (
    <section className="py-8 md:py-12 bg-[#FAF8F5]">
      <div className="mx-auto max-w-7xl">
        {/* Small centered title */}
        <div className="text-center mb-6 md:mb-8">
          <h2 className="text-[11px] md:text-xs font-medium tracking-[0.25em] uppercase text-gray-500">
            SHOP BY CATEGORY
          </h2>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 md:gap-5 justify-items-center">
          {CATEGORIES.map(category => (
            <Link
              key={category.id}
              href={`/products/${category.slug}`}
              className="group flex flex-col items-center w-full"
            >
              {/* Arch Image */}
              <div className="relative w-full max-w-[180px] aspect-[3/4] overflow-hidden rounded-t-full bg-[#F5F5F5] mb-2.5 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 640px) 30vw, 180px"
                />
              </div>

              {/* Small Bold Name */}
              <h3 className="text-[11px] md:text-xs font-bold tracking-wider uppercase text-[#111111] group-hover:text-[#C8102E] transition-colors text-center">
                {category.name}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Category;
