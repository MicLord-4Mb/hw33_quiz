import type { CityImageData } from "../../../core/types";

interface QuestionImageProps {
  isLoading: boolean;
  img?: CityImageData;
}

export const QuestionImage = ({ isLoading, img }: QuestionImageProps) => {
  const isDataUrl = img?.urls.raw.startsWith('data:');
  const src1x = isDataUrl ? img?.urls.raw : `${img?.urls.raw}&w=800&fit=crop&q=80&fm=auto&dpr=1`;
  const src2x = isDataUrl ? img?.urls.raw : `${img?.urls.raw}&w=800&fit=crop&q=80&fm=auto&dpr=2`;
  const src3x = isDataUrl ? img?.urls.raw : `${img?.urls.raw}&w=800&fit=crop&q=80&fm=auto&dpr=3`;

  return (
    <div className="lg:col-span-7">
      <div className="relative group aspect-video lg:aspect-auto lg:h-[500px] bg-surface-container-highest rounded-xl border border-outline-variant shadow-card flex flex-col items-center justify-center overflow-hidden min-h-[300px]">
        {isLoading ? (
          <div className="flex flex-col items-center animate-pulse">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-body-lg font-medium text-on-surface-variant">Loading next location...</p>
          </div>
        ) : img ? (
          <figure>
            <img
              src={src1x}
              srcSet={`${src1x} 1x, ${src2x} 2x, ${src3x} 3x`}
              sizes="(max-width: 1024px) 100vw, 800px"
              alt="City View"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <figcaption className="absolute bottom-0 inset-x-0 bg-black/30 backdrop-blur-md text-white/90 text-label-md px-md py-sm flex justify-between items-center z-10">
              <span>
                Photo by <strong className="text-white font-medium">{img.authorName}</strong>
              </span>
              <a
                href={img.photoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 hover:text-white underline transition-colors"
              >
                Unsplash
              </a>
            </figcaption>


            {/* Zoom Button */}
            {/*<div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none"></div>*/}
            {/*<button className="absolute bottom-md right-md bg-white/20 backdrop-blur-md text-white px-md py-xs rounded-full border border-white/30 flex items-center gap-xs text-label-md hover:bg-white/40 transition-colors">*/}
            {/*  <span className="material-symbols-outlined text-[18px]">zoom_in</span>*/}
            {/*  Zoom in*/}
            {/*</button>*/}
          </figure>
        ) : (
          <div className="text-center p-md text-error">
            <p className="text-body-lg font-medium">Image unavailable</p>
          </div>
        )}
      </div>
    </div>
  )
}
