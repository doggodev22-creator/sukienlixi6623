import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  redEnvelopeService,
  DrawResult,
} from "../services/redEnvelope.service";
import { userAuthService } from "../services/userAuth.service";
import { authService } from "../services/auth.service";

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
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [overlayOpen, setOverlayOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [startRect, setStartRect] = useState<DOMRect | null>(null);
  const [hasSettled, setHasSettled] = useState(false);
  const [drawResult, setDrawResult] = useState<DrawResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      setOverlayOpen(false);
      setIsAnimating(false);
      setStartRect(null);
    };
  }, []);

  const openOverlay = async () => {
    if (!containerRef.current || isLoading) return;

    // Kiểm tra: Nếu chưa đăng nhập user HOẶC là admin thì redirect về /login
    const isUserLoggedIn = userAuthService.isAuthenticated();
    const isAdminLoggedIn = authService.isAuthenticated();

    if (!isUserLoggedIn || isAdminLoggedIn) {
      navigate("/login", { replace: true });
      return;
    }

    setIsLoading(true);
    setError(null);
    setDrawResult(null);

    try {
      // Call API to draw
      const response = await redEnvelopeService.draw();
      setDrawResult(response.result);
    } catch (err: any) {
      setError(err.response?.data?.message || "Có lỗi xảy ra khi rút lì xì");
      console.error("Draw error:", err);
    } finally {
      setIsLoading(false);
    }

    // Lấy vị trí thực tế trên màn hình, tính cả scale nếu có
    const rect = containerRef.current.getBoundingClientRect();
    // Tìm parent có transform scale
    let parent = containerRef.current.parentElement;
    let scaleX = 1;
    let scaleY = 1;
    while (parent) {
      const style = window.getComputedStyle(parent);
      const transform = style.transform;
      if (transform && transform !== "none") {
        const matrix = transform.match(/matrix\(([^)]+)\)/);
        if (matrix) {
          const values = matrix[1].split(",").map(parseFloat);
          scaleX = values[0] || 1;
          scaleY = values[3] || 1;
          break;
        }
      }
      parent = parent.parentElement;
    }

    // Tính lại rect dựa trên scale
    const adjustedRect = {
      ...rect,
      width: rect.width / scaleX,
      height: rect.height / scaleY,
      left: rect.left + (rect.width * (1 - 1 / scaleX)) / 2,
      top: rect.top + (rect.height * (1 - 1 / scaleY)) / 2,
    };

    setStartRect(adjustedRect as DOMRect);
    setOverlayOpen(true);
    // start animation on next frame
    requestAnimationFrame(() =>
      requestAnimationFrame(() => setIsAnimating(true))
    );
  };

  const closeOverlay = () => {
    setIsAnimating(false);
    setHasSettled(false);
    setTimeout(() => {
      setOverlayOpen(false);
      setStartRect(null);
      setDrawResult(null);
      setError(null);
    }, 420);
  };

  const handleTransitionEnd = () => {
    if (isAnimating) setHasSettled(true);
  };

  const computeFinalSize = () => {
    // Trên mobile, phóng to rõ hơn (80% màn hình)
    const isMobile = window.innerWidth < 768;
    const maxWidth = isMobile
      ? Math.min(window.innerWidth * 0.8, 600)
      : Math.min(520, window.innerWidth * 0.6);
    const finalWidth = maxWidth;
    const finalHeight = Math.min(820, finalWidth * (192.79 / 108.46));
    const leftPos = (window.innerWidth - finalWidth) / 2;
    const topPos = (window.innerHeight - finalHeight) / 2;
    return {
      width: finalWidth,
      height: finalHeight,
      left: leftPos,
      top: topPos,
    };
  };

  const finalSize =
    typeof window !== "undefined"
      ? computeFinalSize()
      : { width: 420, height: 720, left: 0, top: 0 };

  return (
    <>
      <div
        ref={containerRef}
        onClick={openOverlay}
        className={`absolute ${top} ${left} w-[154px] h-[153px] ${
          isRight ? "rotate-180" : ""
        } cursor-pointer transition-transform hover:scale-110`}
      >
        <img
          className={`absolute top-[-30px] left-[-31px] w-[216px] h-[214px] ${
            isRight ? "-rotate-180" : ""
          } object-cover`}
          alt="Red envelope background"
          src="/light.png"
        />

        <img
          className={`absolute top-[-30px] left-[-31px] w-[216px] h-[214px] ${
            isRight ? "-rotate-180" : ""
          } object-cover`}
          alt="Red envelope background"
          src={src}
        />
      </div>

      {overlayOpen && startRect && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={closeOverlay}
          />

          <div
            aria-hidden
            style={{
              position: "absolute",
              top: isAnimating ? finalSize.top : startRect.top,
              left: isAnimating ? finalSize.left : startRect.left,
              width: isAnimating ? finalSize.width : startRect.width,
              height: isAnimating ? finalSize.height : startRect.height,
              transition:
                "top 420ms cubic-bezier(.22,.9,.3,1), left 420ms cubic-bezier(.22,.9,.3,1), width 420ms cubic-bezier(.22,.9,.3,1), height 420ms cubic-bezier(.22,.9,.3,1)",
              zIndex: 60,
            }}
            onTransitionEnd={handleTransitionEnd}
            className="relative"
          >
            <img
              src={src}
              alt="Enlarged envelope"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                borderRadius: 12,
              }}
            />

            {/* Result Modal */}
            {hasSettled && (
              <div className="absolute inset-0 bg-black/80 rounded-lg flex flex-col items-center justify-center p-6">
                {isLoading ? (
                  <div className="text-white text-xl">Đang rút lì xì...</div>
                ) : error ? (
                  <div className="text-center">
                    <div className="text-red-400 text-xl mb-4">{error}</div>
                    <button
                      onClick={closeOverlay}
                      className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600"
                    >
                      Đóng
                    </button>
                  </div>
                ) : drawResult ? (
                  <div className="text-center text-white">
                    {drawResult.type === "code" ? (
                      <>
                        <div className="text-4xl mb-4">🎊</div>
                        <div className="text-3xl font-bold mb-2">CODE</div>
                        <div className="text-lg mb-6">
                          Chúc mừng bạn đã nhận được CODE!
                        </div>
                      </>
                    ) : drawResult.prize ? (
                      <>
                        <div className="text-4xl mb-4">🎁</div>
                        <div className="text-2xl font-bold mb-2">
                          {drawResult.prize.name}
                        </div>
                        {drawResult.prize.description && (
                          <div className="text-lg mb-2">
                            {drawResult.prize.description}
                          </div>
                        )}
                        {drawResult.prize.value && (
                          <div className="text-lg mb-2">
                            Giá trị:{" "}
                            {drawResult.prize.value?.toLocaleString("vi-VN")}{" "}
                            VNĐ
                          </div>
                        )}
                        {drawResult.amount && (
                          <div className="text-lg mb-6">
                            Số tiền:{" "}
                            {drawResult.amount?.toLocaleString("vi-VN")} VNĐ
                          </div>
                        )}
                        {!drawResult.amount && !drawResult.prize.value && (
                          <div className="text-lg mb-6">
                            Chúc mừng bạn đã nhận được phần thưởng!
                          </div>
                        )}
                      </>
                    ) : (
                      <>
                        <div className="text-4xl mb-4">🎁</div>
                        <div className="text-2xl font-bold mb-2">
                          {drawResult.type.toUpperCase()}
                        </div>
                        <div className="text-lg mb-6">
                          Chúc mừng bạn đã nhận được phần thưởng!
                        </div>
                      </>
                    )}
                    <button
                      onClick={closeOverlay}
                      className="bg-orange-500 text-white px-8 py-3 rounded-lg hover:bg-orange-600 text-lg font-semibold"
                    >
                      Đóng
                    </button>
                  </div>
                ) : null}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
