import React from "react";
import { useState } from "react";

function Slider({ images = [] }) {
  const [current, setCurrent] = useState(0);

  const handleChange = (workFlow) => {
    if (images.length === 0) return;

    if (workFlow === "next") {
      setCurrent((current) => (current === images.length - 1 ? 0 : current + 1));
    } else {
      setCurrent((current) => (current === 0 ? images.length - 1 : current - 1));
    }
  };

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gray-100 shadow-sm">
      <div className="relative aspect-square w-full">
        {images.map((image, index) => (
          <img
            key={image}
            src={image}
            alt={`Product image ${index + 1}`}
            id={`image-${index}`}
            className={`h-full w-full object-cover transition-opacity duration-300 ${
              current === index ? "block opacity-100" : "hidden opacity-0"
            }`}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={() => handleChange("prev")}
        className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-xl font-bold text-gray-900 shadow-md transition hover:bg-white"
      >
        &lt;
      </button>
      <button
        type="button"
        onClick={() => handleChange("next")}
        className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-xl font-bold text-gray-900 shadow-md transition hover:bg-white"
      >
        &gt;
      </button>

      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2 rounded-full bg-black/30 px-3 py-2 backdrop-blur-sm">
        {images.map((image, index) => (
          <button
            key={`${image}-dot`}
            type="button"
            onClick={() => setCurrent(index)}
            className={`h-2 rounded-full transition-all ${
              current === index ? "w-6 bg-white" : "w-2 bg-white/60"
            }`}
            aria-label={`Show image ${index + 1}`}
          ></button>
        ))}
      </div>
    </div>
  );
}

export default Slider;
