import { useEffect, useRef, useState } from "react";

interface EnvelopeProps {
  top: string;
  left: string;
  isRight?: boolean;
  index: number;
  src?: string;
}

export const RedEnvelope = ({
  top,
  left,
  isRight = false,
  index,
  src = "/image-109663.png",
}: EnvelopeProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [overlayOpen, setOverlayOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [startRect, setStartRect] = useState<DOMRect | null>(null);
  const [hasSettled, setHasSettled] = useState(false);

  useEffect(() => {
    return () => {
      setOverlayOpen(false);
      setIsAnimating(false);
      setStartRect(null);
    };
  }, []);

  const openOverlay = () => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setStartRect(rect);
    setOverlayOpen(true);
    // start animation on next frame
    requestAnimationFrame(() => requestAnimationFrame(() => setIsAnimating(true)));
  };

  const closeOverlay = () => {
    setIsAnimating(false);
    setHasSettled(false);
    setTimeout(() => {
      setOverlayOpen(false);
      setStartRect(null);
    }, 420);
  };

  const handleTransitionEnd = () => {
    if (isAnimating) setHasSettled(true);
  };

  const computeFinalSize = () => {
    const maxWidth = Math.min(520, window.innerWidth * 0.6);
    const finalWidth = maxWidth;
    const finalHeight = Math.min(820, finalWidth * (192.79 / 108.46));
    const leftPos = (window.innerWidth - finalWidth) / 2;
    const topPos = (window.innerHeight - finalHeight) / 2;
    return { width: finalWidth, height: finalHeight, left: leftPos, top: topPos };
  };

  const finalSize = typeof window !== "undefined" ? computeFinalSize() : { width: 420, height: 720, left: 0, top: 0 };

  return (
    <>
      <div
        ref={containerRef}
        onClick={openOverlay}
        className={`absolute ${top} ${left} w-[154px] h-[153px] ${isRight ? "rotate-180" : ""} cursor-pointer transition-transform hover:scale-110`}
      >
        <img
          className={`absolute top-[-30px] left-[-31px] w-[216px] h-[214px] ${isRight ? "-rotate-180" : ""} object-cover`}
          alt="Red envelope background"
          src="/image-20-2-14.png"
        />

        <img
          className={`absolute top-[-30px] left-[-31px] w-[216px] h-[214px] ${isRight ? "-rotate-180" : ""} object-cover`}
          alt="Red envelope background"
          src={src}
        />

      </div>

      {overlayOpen && startRect && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={closeOverlay} />

          <div
            aria-hidden
            style={{
              position: "absolute",
              top: isAnimating ? finalSize.top : startRect.top,
              left: isAnimating ? finalSize.left : startRect.left,
              width: isAnimating ? finalSize.width : startRect.width,
              height: isAnimating ? finalSize.height : startRect.height,
              transition: "top 420ms cubic-bezier(.22,.9,.3,1), left 420ms cubic-bezier(.22,.9,.3,1), width 420ms cubic-bezier(.22,.9,.3,1), height 420ms cubic-bezier(.22,.9,.3,1)",
              zIndex: 60,
            }}
            onTransitionEnd={handleTransitionEnd}
          >
            <img src={src} alt="Enlarged envelope" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 12 }} />
          </div>
        </div>
      )}
    </>
  );
};


