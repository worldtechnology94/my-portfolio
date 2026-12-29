import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import type { Shot } from '@/data/manufacturing';

/** Silent looping clip. Loads and plays only while on screen; visitors can pause it, and reduced motion keeps it still. */
const Clip = ({ shot }: { shot: Shot }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const wanted = useRef(true);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    wanted.current = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    const watch = new IntersectionObserver(
      ([entry]) => {
        // A browser may refuse autoplay (e.g. low power mode); the still and play button remain.
        if (entry.isIntersecting && wanted.current) video.play().catch(() => undefined);
        else video.pause();
      },
      { threshold: 0.2 },
    );
    watch.observe(video);
    return () => watch.disconnect();
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    wanted.current = video.paused;
    if (video.paused) video.play().catch(() => undefined);
    else video.pause();
  };

  return (
    <div className="clip">
      <video
        ref={ref}
        src={shot.video}
        poster={shot.src}
        width={shot.width}
        height={shot.height}
        aria-label={shot.alt}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button type="button" onClick={toggle} aria-label={`${playing ? 'Pause' : 'Play'} video: ${shot.alt}`}>
        {playing ? <Pause size={20} aria-hidden="true" /> : <Play size={20} aria-hidden="true" />}
      </button>
    </div>
  );
};

export default Clip;
