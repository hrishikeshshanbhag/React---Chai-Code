import React from "react";

function Card({ author, content, authorSlug, tags, dateAdded, dateModified }) {
  return (
    <article className='flex h-full flex-col rounded-2xl border border-slate-700 bg-slate-900/80 p-6 shadow-lg shadow-slate-950/30 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/70 hover:shadow-cyan-950/30'>
      <p className='mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400'>
        {authorSlug}
      </p>
      <h3 className='text-lg font-semibold leading-relaxed text-slate-100'>
        {author} - {content}
      </h3>
      <div className='mt-5 flex flex-wrap gap-2'>
        {tags.map((tag, index) => (
          <p
            key={index}
            className='rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-300'
          >
            {tag}
          </p>
        ))}
      </div>
      <div className='mt-6 border-t border-slate-800 pt-4 text-xs text-slate-400'>
        <p>created-at {dateAdded}</p>
        <p className='mt-1'>modifited-at {dateModified}</p>
      </div>
    </article>
  );
}

export default Card;
