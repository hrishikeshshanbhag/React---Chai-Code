import React from "react";

function Product({
  title,
  description,
  price,
  discountPercentage,
  rating,
  stock,
  brand,
  category,
}) {
  const discountedPrice = price - (price * discountPercentage) / 100;
  const ratingCount = Math.round(rating);

  return (
    <article className='grid grid-cols-1 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-xl sm:grid-cols-2'>
      <div className='relative min-h-64 bg-gray-100'>
        <p className='absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-gray-800 shadow-sm'>
          {stock} in stock
        </p>
        <p className='absolute bottom-3 right-3 rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold text-white shadow-sm'>
          {discountPercentage}% off
        </p>
      </div>

      <div className='grid content-between gap-5 p-5'>
        <div className='space-y-2'>
          <div className='flex items-start justify-between gap-3'>
            <h3 className='line-clamp-2 text-lg font-bold leading-snug text-gray-950'>
              {title}
            </h3>
            <div className='shrink-0 rounded-full bg-amber-50 px-2.5 py-1 text-sm font-semibold text-amber-700'>
              {rating.toFixed(1)}
            </div>
          </div>
          <p className='line-clamp-2 text-sm leading-6 text-gray-500'>
            {`${description.substr(0, 80)}...`}
          </p>
        </div>

        <div className='space-y-3'>
          <p className='text-sm font-medium text-gray-500'>
            {brand} - {category}
          </p>

          <div className='flex items-center gap-1 text-amber-400'>
            {Array.from({ length: 5 }).map((_, index) => (
              <span
                key={index}
                className={
                  index < ratingCount ? "text-amber-400" : "text-gray-200"
                }
              >
                *
              </span>
            ))}
          </div>
        </div>

        <div className='flex items-end gap-3'>
          <p className='text-2xl font-bold text-gray-950'>
            ${discountedPrice.toFixed(2)}
          </p>
          <p className='pb-1 text-sm font-medium text-gray-400 line-through'>
            ${price}
          </p>
        </div>
      </div>
    </article>
  );
}

export default Product;
