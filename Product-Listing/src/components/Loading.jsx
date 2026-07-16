import React from "react";

function Loading() {
  return (
    <div className="grid gap-6 p-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
        >
          <div className="aspect-square animate-pulse bg-gray-200"></div>
          <div className="space-y-4 p-5">
            <div className="h-5 w-4/5 animate-pulse rounded bg-gray-200"></div>
            <div className="space-y-2">
              <div className="h-3 w-full animate-pulse rounded bg-gray-100"></div>
              <div className="h-3 w-2/3 animate-pulse rounded bg-gray-100"></div>
            </div>
            <div className="h-4 w-1/2 animate-pulse rounded bg-gray-100"></div>
            <div className="h-7 w-1/3 animate-pulse rounded bg-gray-200"></div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Loading;
