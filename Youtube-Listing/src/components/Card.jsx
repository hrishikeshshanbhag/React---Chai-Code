import React from "react";

function Card({
  channel,
  title,
  description,
  thumbnail,
  tags,
  duration,
  views,
  likes,
}) {
  return (
    <article className='group w-full cursor-pointer overflow-hidden rounded-xl bg-white transition duration-200 hover:-translate-y-1 hover:shadow-lg'>
      <div className='relative overflow-hidden rounded-xl bg-gray-100'>
        <img
          src={thumbnail}
          alt={title}
          className='aspect-video w-full object-cover transition duration-300 group-hover:scale-105'
        />
        <div className='absolute left-3 top-3 flex items-center gap-2 rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm'>
          <span>{likes}</span>
          <span className='h-1 w-1 rounded-full bg-white/70'></span>
          <span>{views}</span>
        </div>
        <p className='absolute bottom-3 right-3 rounded-md bg-black/80 px-2 py-1 text-xs font-semibold text-white'>
          {duration.substr(2)}
        </p>
      </div>
      <div className='space-y-3 px-1 py-4'>
        <div className='space-y-1'>
          <p className='line-clamp-2 text-base font-semibold leading-snug text-gray-950'>
            {title}
          </p>
          <p className='text-sm font-medium text-gray-600'>{channel}</p>
        </div>
        <p className='line-clamp-2 text-sm leading-6 text-gray-500'>
          {`${description.substr(0, 40)}...`}
        </p>
        <div className='flex flex-wrap gap-2'>
          {tags.map((tag) => (
            <p
              key={tag}
              className='rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700 transition group-hover:bg-gray-200'
            >
              #{tag}
            </p>
          ))}
        </div>
      </div>
    </article>
  );
}

export default Card;
