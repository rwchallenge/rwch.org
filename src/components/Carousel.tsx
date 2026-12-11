import { useState, useEffect, type HTMLProps, type ReactNode } from 'react';
import IconChevronLeft from '@tabler/icons-react/icons/IconChevronLeft';
import IconChevronRight from '@tabler/icons-react/icons/IconChevronRight';
import IconPlayerPlay from '@tabler/icons-react/icons/IconPlayerPlay';
import IconPlayerPause from '@tabler/icons-react/icons/IconPlayerPause';

export interface PropsCarousel extends HTMLProps<HTMLDivElement> {
  children?: ReactNode;
  numImages: number;
  autoSlide?: boolean;
  autoSlideInterval?: number;
}

const Carousel = ({
  numImages,
  autoSlide = false,
  autoSlideInterval = 3000,
  children,
}: PropsCarousel) => {
  const [curr, setCurr] = useState(0);
  const [playing, setPlaying] = useState(false);
  const prev = () => setCurr((curr) => (curr === 0 ? numImages - 1 : curr - 1));
  const next = () => setCurr((curr) => (curr === numImages - 1 ? 0 : curr + 1));

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPlaying(autoSlide && !reduced.matches);
    sync();
    reduced.addEventListener('change', sync);
    return () => reduced.removeEventListener('change', sync);
  }, [autoSlide]);

  useEffect(() => {
    if (!playing || numImages < 2) {
      return;
    }

    const timer = setInterval(
      () => setCurr((i) => (i + 1) % numImages),
      autoSlideInterval,
    );

    return () => clearInterval(timer);
  }, [playing, numImages, autoSlideInterval]);

  return (
    <div
      role="group"
      aria-label="Фотогалерея"
      className="relative mb-10 overflow-hidden"
      onFocus={(event) => {
        if (event.target.matches(':focus-visible')) {
          setPlaying(false);
        }
      }}
      onMouseEnter={() => setPlaying(false)}
    >
      <div
        className="flex transition-transform duration-500 ease-out motion-reduce:transition-none"
        style={{ transform: `translateX(-${curr * 100}%)` }}
      >
        {children}
      </div>
      <div className="absolute inset-0 flex items-center justify-between p-4">
        <button
          type="button"
          aria-label="Предыдущее фото"
          onClick={prev}
          className="rounded-full bg-white/80 p-1 text-gray-800 shadow-sm hover:bg-white"
        >
          <IconChevronLeft />
        </button>
        <button
          type="button"
          aria-label="Следующее фото"
          onClick={next}
          className="rounded-full bg-white/80 p-1 text-gray-800 shadow-sm hover:bg-white"
        >
          <IconChevronRight />
        </button>
      </div>
      {autoSlide && numImages > 1 && (
        <button
          type="button"
          aria-label={playing ? 'Остановить показ' : 'Начать показ'}
          onClick={() => setPlaying(!playing)}
          className="absolute bottom-3 left-4 rounded-full bg-white/80 p-1 text-gray-800 hover:bg-white"
        >
          {playing ? <IconPlayerPause /> : <IconPlayerPlay />}
        </button>
      )}
      <span className="sr-only" aria-live={playing ? 'off' : 'polite'}>
        Фото {curr + 1} из {numImages}
      </span>
      <div className="pointer-events-none absolute right-0 bottom-4 left-0">
        <div className="flex items-center justify-center gap-2">
          {[...Array<number>(numImages)].map((_, i) => (
            <div
              key={i}
              className={`h-1.5 w-1.5 rounded-full bg-white transition-all ${curr === i ? 'p-0.5' : 'bg-white/50'}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Carousel;
