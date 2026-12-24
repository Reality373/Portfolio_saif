import { useEffect, useState } from 'react';

export const preload = (src: string) => {
  const img = new window.Image();
  img.src = src;
  return img;
};

// The pictures on screen, oldest first. A new one joins only once it has decoded, so there is never a blank frame.
export function useSwap(src: string) {
  const [stack, setStack] = useState([{ src, n: 0 }]);
  useEffect(() => {
    let live = true;
    const show = () => live && setStack((s) => {
      const top = s[s.length - 1];
      // A few old ones stay underneath, for quick changes while one is still moving.
      return top.src === src ? s : [...s.slice(-3), { src, n: top.n + 1 }];
    });
    preload(src).decode().then(show, show);
    return () => { live = false; };
  }, [src]);
  return stack;
}
