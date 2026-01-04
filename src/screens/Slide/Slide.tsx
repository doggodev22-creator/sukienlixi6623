import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Button } from "../../components/ui/button";
import { RedEnvelope } from "../../components/RedEnvelope";
import { useIsMobile } from "../../hooks/useIsMobile";

export const Slide = (): JSX.Element => {
  const navigate = useNavigate();
  const isMobile = useIsMobile(768);
  const [scale, setScale] = useState(1);

  // Disable scroll on mobile
  useEffect(() => {
    if (isMobile) {
      // Disable scroll on body and html
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
      document.body.style.height = "100vh";
      document.documentElement.style.height = "100vh";

      return () => {
        // Re-enable scroll when component unmounts
        document.body.style.overflow = "";
        document.documentElement.style.overflow = "";
        document.body.style.height = "";
        document.documentElement.style.height = "";
      };
    }
  }, [isMobile]);

  // Calculate scale for desktop
  useEffect(() => {
    if (isMobile) {
      setScale(1);
      return;
    }

    const calculateScale = () => {
      const baseWidth = 1920;
      const baseHeight = 1080;
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;

      const scaleX = viewportWidth / baseWidth;
      const scaleY = viewportHeight / baseHeight;
      const newScale = Math.min(scaleX, scaleY, 1);

      setScale(newScale);
    };

    calculateScale();
    window.addEventListener("resize", calculateScale);
    return () => window.removeEventListener("resize", calculateScale);
  }, [isMobile]);
  const redEnvelopesLeft = [
    {
      top: "top-[297px]",
      left: "left-[613px]",
    },
    {
      top: "top-[489px]",
      left: "left-[565px]",
    },
    {
      top: "top-[597px]",
      left: "left-[689px]",
    },
    {
      top: "top-[178px]",
      left: "left-[781px]",
    },
  ];

  const redEnvelopesRight = [
    {
      top: "top-[233px]",
      left: "left-[1001px]",
    },
    {
      top: "top-[305px]",
      left: "left-[1209px]",
    },
    {
      top: "top-[507px]",
      left: "left-[1250px]",
    },
    {
      top: "top-[597px]",
      left: "left-[1078px]",
    },
  ];

  const giftItemsLeft = [
    {
      top: "top-[127px]",
      left: "left-[275px]",
      imageTop: "top-[99px]",
      imageLeft: "left-[calc(50.00%_-_75px)]",
      imageSrc: "/gift2.png",
      imageWidth: "w-[149px]",
      imageHeight: "h-[149px]",
      labelTop: "top-[216px]",
      labelLeft: "left-[95px]",
      labelSrc: "/cloud-right.png",
      labelWidth: "w-[203px]",
      labelHeight: "h-[77px]",
      cloudTop: "top-[196px]",
      cloudLeft: "left-[46px]",
      cloudSrc: "/cloud-left-big.png",
      cloudWidth: "w-[255px]",
      cloudHeight: "h-[97px]",
      glowTop: "top-[86px]",
      glowLeft: "left-[95px]",
      glowWidth: "w-[153px]",
      glowHeight: "h-[179px]",
      glowRadius: "rounded-[76.5px/89.5px]",
    },
    {
      top: "top-[348px]",
      left: "left-[189px]",
      imageTop: "top-[127px]",
      imageLeft: "left-[104px]",
      imageSrc: "/gift3.png",
      imageWidth: "w-[138px]",
      imageHeight: "h-[118px]",
      labelTop: "top-[216px]",
      labelLeft: "left-[99px]",
      labelSrc: "/cloud-right.png",
      labelWidth: "w-[201px]",
      labelHeight: "h-[77px]",
      cloudTop: "top-[197px]",
      cloudLeft: "left-[46px]",
      cloudSrc: "/cloud-left-big.png",
      cloudWidth: "w-[253px]",
      cloudHeight: "h-24",
      glowTop: "top-[92px]",
      glowLeft: "left-[84px]",
      glowWidth: "w-[175px]",
      glowHeight: "h-[175px]",
      glowRadius: "rounded-[87.5px]",
    },
    {
      top: "top-[596px]",
      left: "left-[275px]",
      imageTop: "top-[99px]",
      imageLeft: "left-[calc(50.00%_-_80px)]",
      imageSrc: "/gift5.png",
      imageWidth: "w-40",
      imageHeight: "h-[166px]",
      labelTop: "top-[217px]",
      labelLeft: "left-[98px]",
      labelSrc: "/cloud-right.png",
      labelWidth: "w-[200px]",
      labelHeight: "h-[76px]",
      cloudTop: "top-[197px]",
      cloudLeft: "left-[46px]",
      cloudSrc: "/cloud-left-big.png",
      cloudWidth: "w-[251px]",
      cloudHeight: "h-24",
      glowTop: "top-[86px]",
      glowLeft: "left-[82px]",
      glowWidth: "w-[179px]",
      glowHeight: "h-[179px]",
      glowRadius: "rounded-[89.5px]",
    },
  ];

  const giftItemsRight = [
    {
      top: "top-[134px]",
      left: "left-[1321px]",
      imageTop: "top-[58px]",
      imageLeft: "left-10",
      imageSrc: "/gift1.png",
      imageWidth: "w-[266px]",
      imageHeight: "h-[194px]",
      labelTop: "",
      labelLeft: "",
      labelSrc: "",
      labelWidth: "",
      labelHeight: "",
      cloudTop: "top-[42px]",
      cloudLeft: "left-[45px]",
      cloudSrc: "/cloud-right-big.png",
      cloudWidth: "w-[274px]",
      cloudHeight: "h-[104px]",
      glowTop: "top-[78px]",
      glowLeft: "left-24",
      glowWidth: "w-[152px]",
      glowHeight: "h-[153px]",
      glowRadius: "rounded-[76px/76.5px]",
    },
    {
      top: "top-[353px]",
      left: "left-[1407px]",
      imageTop: "top-[78px]",
      imageLeft: "left-[calc(50.00%_-_51px)]",
      imageSrc: "/gift4.png",
      imageWidth: "w-[102px]",
      imageHeight: "h-[156px]",
      labelTop: "top-[42px]",
      labelLeft: "left-[82px]",
      labelSrc: "/cloud-left.png",
      labelWidth: "w-[218px]",
      labelHeight: "h-[83px]",
      cloudTop: "top-[50px]",
      cloudLeft: "left-[46px]",
      cloudSrc: "/cloud-right-big.png",
      cloudWidth: "w-[254px]",
      cloudHeight: "h-24",
      glowTop: "top-[69px]",
      glowLeft: "left-[89px]",
      glowWidth: "w-[164px]",
      glowHeight: "h-[164px]",
      glowRadius: "rounded-[82px]",
      extraLabelTop: "top-[257px]",
      extraLabelLeft: "left-[180px]",
      extraLabelSrc: "/cloud-left.png",
      extraLabelWidth: "w-[210px]",
      extraLabelHeight: "h-20",
    },
    {
      top: "top-[563px]",
      left: "left-[1321px]",
      imageTop: "top-[105px]",
      imageLeft: "left-[calc(50.00%_-_71px)]",
      imageSrc: "/gift6.png",
      imageWidth: "w-[139px]",
      imageHeight: "h-[116px]",
      labelTop: "top-[38px]",
      labelLeft: "left-[79px]",
      labelSrc: "/cloud-left.png",
      labelWidth: "w-[225px]",
      labelHeight: "h-[86px]",
      cloudTop: "top-[45px]",
      cloudLeft: "left-[25px]",
      cloudSrc: "/cloud-right-big.png",
      cloudWidth: "w-[282px]",
      cloudHeight: "h-[107px]",
      glowTop: "top-20",
      glowLeft: "left-[88px]",
      glowWidth: "w-[167px]",
      glowHeight: "h-[166px]",
      glowRadius: "rounded-[83.5px/83px]",
    },
  ];

  const decorativeImages = [
    {
      top: "top-[744px]",
      left: "left-5",
      width: "w-[271px]",
      height: "h-[271px]",
    },
    {
      top: "top-[744px]",
      left: "left-[1630px]",
      width: "w-[271px]",
      height: "h-[271px]",
    },
    {
      top: "top-[596px]",
      left: "left-5",
      width: "w-40",
      height: "h-40",
    },
    {
      top: "top-[596px]",
      left: "left-[1741px]",
      width: "w-40",
      height: "h-40",
    },
    {
      top: "top-[673px]",
      left: "left-[203px]",
      width: "w-[92px]",
      height: "h-[92px]",
    },
    {
      top: "top-[673px]",
      left: "left-[1626px]",
      width: "w-[92px]",
      height: "h-[92px]",
    },
  ];

  const headerButtons = [
    {
      text: "Đăng nhập",
      leftOffset: "left-[calc(50.00%_-_88px)]",
      onClick: () => navigate("/login"),
      imgSrc: "/Login.png",
    },
    {
      text: "Hướng dẫn",
      leftOffset: "left-[calc(50.00%_-_90px)]",
      onClick: () => console.log("Hướng dẫn clicked"),
      imgSrc: "/Huongdan.png",
    },
  ];

  // Mobile Layout với thứ tự: Logo → Buttons → 6 gifts (2-1-3 trên, 4-5-6 dưới) → Cây và bao lì xì
  if (isMobile) {
    // Sắp xếp gifts theo thứ tự: Hàng trên: 2-1-3, Hàng dưới: 4-5-6
    // giftItemsLeft: [gift2, gift3, gift5] (index 0, 1, 2)
    // giftItemsRight: [gift1, gift4, gift6] (index 0, 1, 2)
    // Lấy frameSrc theo desktop - tất cả đều dùng paperfan.png
    // Mỗi gift có 3 loại image bổ trợ: frame (109685-6), cloud (109687-x), label (109686-x)
    const topRowGifts = [
      { ...giftItemsLeft[0], frameSrc: "/paperfan.png" }, // gift2
      {
        ...giftItemsRight[0],
        frameSrc: "/paperfan.png",
        extraCloudSrc: "/cloud-left.png",
        cloudSrc: "/cloud-right-big.png", // Dùng cloud-big cho gift 1
      }, // gift1 - thêm cloud-left vì không có label, dùng cloud-big
      { ...giftItemsLeft[1], frameSrc: "/paperfan.png" }, // gift3
    ];
    const bottomRowGifts = [
      {
        ...giftItemsRight[1],
        frameSrc: "/paperfan.png",
        cloudSrc: "/cloud-left-big.png", // Đổi cloud-right-big thành cloud-left-big để giống gift 2, 3
        labelSrc: "/cloud-right.png", // Đổi cloud-left thành cloud-right cho gift 4
      }, // gift4
      { ...giftItemsLeft[2], frameSrc: "/paperfan.png" }, // gift5 - đã có cloud-left-big và cloud-right
      {
        ...giftItemsRight[2],
        frameSrc: "/paperfan.png",
        cloudSrc: "/cloud-left-big.png", // Đổi cloud-right-big thành cloud-left-big để giống gift 2, 3
        labelSrc: "/cloud-right.png", // Đổi cloud-left thành cloud-right cho gift 6
      }, // gift6
    ];

    return (
      <div className="w-full h-screen overflow-hidden relative">
        {/* Mobile Background */}
        <img
          className="fixed top-0 left-0 w-full h-full object-cover z-0"
          alt="Background"
          src="/bg.png"
        />

        {/* Decorative corner */}
        <img
          className="absolute top-0 left-0 w-32 h-28 sm:w-40 sm:h-36 opacity-60 z-[1]"
          alt="Decorative corner"
          src="/053dac1344608fd110bb910604ca61306fda4158898c5-1uwrvd.png"
        />

        {/* Background layer với glow effect - trung tâm màn hình */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] z-[1] opacity-40 rotate-[-15deg]">
          <div className="relative w-full h-full">
            <img
              className="absolute top-[5.7%] left-[-10.5%] w-[122%] h-[84%] rotate-[15deg] object-cover opacity-50"
              alt="Background layer"
              src="/light.png"
            />
            <div className="absolute top-[24.6%] left-[22.6%] w-[54%] h-[54%] bg-[#ffefd8] rounded-full blur-[80px] sm:blur-[100px] opacity-60" />
          </div>
        </div>

        {/* Mobile Content Container */}
        <div className="relative z-10 w-full px-4 pt-2 pb-4">
          {/* 1. Logo ở sát top */}
          <div className="flex justify-center mb-2 sm:mb-3">
            <img
              className="object-contain flex-shrink-0"
              style={{
                width: "340.405px",
                height: "81.802px",
              }}
              alt="Logo"
              src="/logo.png"
            />
          </div>

          {/* 2. Buttons (Đăng nhập, Hướng dẫn) dưới logo */}
          <div className="flex justify-center gap-2 sm:gap-3 mb-3 sm:mb-4">
            {headerButtons.map((button, index) => (
              <Button
                key={`button-mobile-${index}`}
                variant="ghost"
                className="relative p-0 hover:bg-transparent"
                style={{
                  width: "204.278px",
                  height: "46.185px",
                }}
                onClick={button.onClick}
              >
                <img
                  className="w-full h-full object-contain"
                  alt={button.text}
                  src={button.imgSrc}
                />
              </Button>
            ))}
          </div>

          {/* 3. 3 Gift trên (grid 3 cột): 2 - 1 - 3 */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-3 sm:mb-4 items-end">
            {topRowGifts.map((item, index) => (
              <div
                key={`gift-mobile-top-${index}`}
                className={`relative w-full aspect-square flex items-end justify-center ${
                  index === 1 ? "-mt-16 sm:-mt-20 overflow-visible" : ""
                }`}
              >
                <div
                  className={`relative w-full h-full flex items-end justify-center ${
                    index === 1 ? "overflow-visible" : ""
                  }`}
                >
                  {/* Light background - đằng sau mỗi gift - z-index = 2, chỉ thua gift - gift 1 to gấp 2 lần, trùng với Ellipse */}
                  <img
                    className={`absolute object-contain opacity-80 z-[2] ${
                      index === 1
                        ? "top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[202.46%] h-[218.76%]"
                        : "top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[101.23%] h-[109.38%]"
                    }`}
                    alt="Gift light background"
                    src="/light.png"
                  />

                  {/* Ellipse SVG - đằng sau mỗi gift, gift 1 to gấp 2 lần */}
                  <svg
                    className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-0 ${
                      index === 1 ? "w-[200%] h-[200%]" : "w-full h-full"
                    }`}
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 104 116"
                    fill="none"
                    preserveAspectRatio="xMidYMid meet"
                  >
                    <g filter={`url(#filter0_f_1_820_top_${index})`}>
                      <ellipse
                        cx="51.7235"
                        cy="57.7942"
                        rx="35.7235"
                        ry="41.7942"
                        fill="#FFE4BB"
                      />
                    </g>
                    <defs>
                      <filter
                        id={`filter0_f_1_820_top_${index}`}
                        x="-1.90735e-06"
                        y="-1.90735e-06"
                        width="103.447"
                        height="115.588"
                        filterUnits="userSpaceOnUse"
                        colorInterpolationFilters="sRGB"
                      >
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feBlend
                          mode="normal"
                          in="SourceGraphic"
                          in2="BackgroundImageFix"
                          result="shape"
                        />
                        <feGaussianBlur
                          stdDeviation="8"
                          result="effect1_foregroundBlur_1_820"
                        />
                      </filter>
                    </defs>
                  </svg>

                  {/* Glow effect */}

                  {/* Frame 1: Paperfan (frame chính) - gift 1 căn giữa ellipse, to gấp 2 lần gift 2 */}
                  {(item as any).frameSrc && (
                    <img
                      className={`absolute object-contain z-15 ${
                        index === 1
                          ? "top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[134.56%] h-[136.26%]"
                          : "top-[21.88%] left-[16.05%] w-[67.28%] h-[68.13%]"
                      }`}
                      alt="Gift frame"
                      src={(item as any).frameSrc}
                    />
                  )}

                  {/* Cloud-left đằng sau gift (z-index thấp) - gift 1 to gấp 2 lần */}
                  {index === 1 && (item as any).extraCloudSrc && (
                    <img
                      className="absolute top-[40.62%] left-1/2 transform -translate-x-1/2 object-contain opacity-90 z-5 w-[146.92%] h-[56.26%]"
                      alt="Cloud left behind gift"
                      src={(item as any).extraCloudSrc}
                    />
                  )}

                  {/* Gift image - gift 1 căn giữa ellipse, kích thước 167.141px x 121.491px */}
                  <img
                    className={`absolute object-contain z-20 ${
                      index === 1
                        ? "top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[146.6%] h-[106.6%]"
                        : "top-[28.75%] left-[calc(50%_-_21.60%)] w-[43.21%] h-[43.75%]"
                    }`}
                    alt="Gift item"
                    src={item.imageSrc}
                  />

                  {/* Cloud-right trước gift (z-index cao hơn gift) - gift 1 ngang cloud-left, kích thước = cloud-left */}
                  {item.cloudSrc && (
                    <img
                      className={`absolute object-contain opacity-90 ${
                        index === 1
                          ? "top-[40.62%] left-1/2 transform -translate-x-1/2 z-30 w-[146.92%] h-[56.26%]"
                          : "top-[57.50%] left-[13.58%] z-10 w-[73.46%] h-[28.13%]"
                      }`}
                      alt="Cloud decoration"
                      src={item.cloudSrc}
                    />
                  )}

                  {/* Frame 3: Label (cloud-right hoặc cloud-left) - theo tỉ lệ từ code riêng lẻ */}
                  {item.labelSrc && (
                    <img
                      className={`absolute h-auto object-contain z-30 ${
                        index === 0 || index === 2
                          ? "top-[63.13%] left-[27.78%] w-[58.64%] h-[5.63%]"
                          : "top-[63.13%] left-[28.40%] w-[58.02%] h-[5.63%]"
                      }`}
                      alt="Gift label"
                      src={item.labelSrc}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* 4. 3 Gift dưới (grid 3 cột): 4 - 5 - 6 */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-3 sm:mb-4 items-end">
            {bottomRowGifts.map((item, index) => (
              <div
                key={`gift-mobile-bottom-${index}`}
                className="relative w-full aspect-square flex items-end justify-center"
              >
                <div className="relative w-full h-full flex items-end justify-center">
                  {/* Light background - đằng sau mỗi gift - z-index = 2, chỉ thua gift - trùng với Ellipse */}
                  <img
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[101.23%] h-[109.38%] object-contain opacity-80 z-[2]"
                    alt="Gift light background"
                    src="/light.png"
                  />

                  {/* Ellipse SVG - đằng sau mỗi gift - y hệt gift 2, 3 */}
                  <svg
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full z-0"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 104 116"
                    fill="none"
                    preserveAspectRatio="xMidYMid meet"
                  >
                    <g filter={`url(#filter0_f_1_820_bottom_${index})`}>
                      <ellipse
                        cx="51.7235"
                        cy="57.7942"
                        rx="35.7235"
                        ry="41.7942"
                        fill="#FFE4BB"
                      />
                    </g>
                    <defs>
                      <filter
                        id={`filter0_f_1_820_bottom_${index}`}
                        x="-1.90735e-06"
                        y="-1.90735e-06"
                        width="103.447"
                        height="115.588"
                        filterUnits="userSpaceOnUse"
                        colorInterpolationFilters="sRGB"
                      >
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feBlend
                          mode="normal"
                          in="SourceGraphic"
                          in2="BackgroundImageFix"
                          result="shape"
                        />
                        <feGaussianBlur
                          stdDeviation="8"
                          result="effect1_foregroundBlur_1_820"
                        />
                      </filter>
                    </defs>
                  </svg>

                  {/* Glow effect - y hệt gift 2, 3 */}
                  {/* {item.glowTop && item.glowLeft && (
                    <div
                      className={`absolute ${item.glowTop} ${item.glowLeft} ${item.glowWidth} ${item.glowHeight} ${item.glowRadius} bg-[#ffe4bb] blur-[8px] sm:blur-[12px]`}
                      style={{
                        transform: "scale(0.3)",
                        transformOrigin: "center center",
                      }}
                    />
                  )} */}

                  {/* Frame 1: Paperfan (frame chính) - tăng kích thước gift 4, 5, 6 */}
                  {(item as any).frameSrc && (
                    <img
                      className="absolute top-[21.88%] left-[16.05%] w-[80.74%] h-[81.76%] object-contain z-15"
                      alt="Gift frame"
                      src={(item as any).frameSrc}
                    />
                  )}

                  {/* Cloud-right trước gift (z-index cao hơn gift) - tăng kích thước gift 4, 5, 6 */}
                  {item.cloudSrc && (
                    <img
                      className="absolute top-[57.50%] left-[13.58%] z-10 w-[88.15%] h-[33.76%] object-contain opacity-90"
                      alt="Cloud decoration"
                      src={item.cloudSrc}
                    />
                  )}

                  {/* Gift image - tăng kích thước gift 4, 5, 6 */}
                  <img
                    className="absolute top-[28.75%] left-[calc(50%_-_25.92%)] w-[51.85%] h-[52.5%] object-contain z-20"
                    alt="Gift item"
                    src={item.imageSrc}
                  />

                  {/* Frame 3: Label (cloud-right hoặc cloud-left) - tăng kích thước gift 4, 5, 6 */}
                  {item.labelSrc && (
                    <img
                      className={`absolute h-auto object-contain z-30 ${
                        index === 0 || index === 2
                          ? "top-[63.13%] left-[27.78%] w-[70.37%] h-[6.76%]"
                          : "top-[63.13%] left-[28.40%] w-[69.62%] h-[6.76%]"
                      }`}
                      alt="Gift label"
                      src={item.labelSrc}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* 5. Cây và bao lì xì trên cây - Container với scale để giữ nguyên vị trí */}
          <div className="relative w-full flex justify-center">
            <div
              className="relative"
              style={{
                width: "100%",
                maxWidth: "660px",
                aspectRatio: "955/953",
              }}
            >
              {/* Light background sau cây - to hơn và sáng hơn */}
              <img
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] object-cover opacity-80 z-0"
                alt="Tree light background"
                src="/light.png"
              />

              {/* Glow effect trắng để sáng hơn */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[100%] h-[100%] bg-white rounded-full blur-[60px] opacity-40 z-0" />

              {/* Cây mai */}
              <img
                className="relative w-full h-full object-cover z-10"
                alt="Apricot tree"
                src="/tree-mobile.png"
              />

              {/* Bao lì xì trên cây - Scale theo container */}
              {redEnvelopesLeft.map((envelope, index) => {
                // Tính toán vị trí tương đối dựa trên container cây
                const treeBaseLeft = 483;
                const treeBaseTop = 127;
                const treeBaseWidth = 955;
                const treeBaseHeight = 953;

                // Lấy vị trí absolute từ envelope (format: "top-[297px]")
                const envelopeTop = parseInt(
                  envelope.top.match(/\d+/)?.[0] || "0"
                );
                const envelopeLeft = parseInt(
                  envelope.left.match(/\d+/)?.[0] || "0"
                );

                // Tính vị trí tương đối so với cây (0-100%)
                const relativeTop =
                  ((envelopeTop - treeBaseTop) / treeBaseHeight) * 100;
                const relativeLeft =
                  ((envelopeLeft - treeBaseLeft) / treeBaseWidth) * 100;

                return (
                  <div
                    key={`envelope-mobile-left-${index}`}
                    className="absolute z-20"
                    style={{
                      top: `${Math.max(0, Math.min(100, relativeTop))}%`,
                      left: `${Math.max(0, Math.min(100, relativeLeft))}%`,
                      width: "48px",
                      height: "48px",
                      transform: "translate(-50%, -50%)",
                    }}
                  >
                    {/* Light background đằng sau bao lì xì */}
                    <img
                      className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full object-contain opacity-80 z-0"
                      alt="Envelope light background"
                      src="/light.png"
                    />
                    <div
                      style={{ transform: "scale(0.32)" }}
                      className="pointer-events-auto"
                    >
                      <RedEnvelope
                        top="top-0"
                        left="left-0"
                        index={index}
                        src="/image-109663.png"
                      />
                    </div>
                  </div>
                );
              })}

              {redEnvelopesRight.map((envelope, index) => {
                const treeBaseLeft = 483;
                const treeBaseTop = 127;
                const treeBaseWidth = 955;
                const treeBaseHeight = 953;

                const envelopeTop = parseInt(
                  envelope.top.match(/\d+/)?.[0] || "0"
                );
                const envelopeLeft = parseInt(
                  envelope.left.match(/\d+/)?.[0] || "0"
                );

                const relativeTop =
                  ((envelopeTop - treeBaseTop) / treeBaseHeight) * 100;
                const relativeLeft =
                  ((envelopeLeft - treeBaseLeft) / treeBaseWidth) * 100;

                return (
                  <div
                    key={`envelope-mobile-right-${index}`}
                    className="absolute z-20"
                    style={{
                      top: `${Math.max(0, Math.min(100, relativeTop))}%`,
                      left: `${Math.max(0, Math.min(100, relativeLeft))}%`,
                      width: "48px",
                      height: "48px",
                      transform: "translate(-50%, -50%) rotate(-15deg)",
                    }}
                  >
                    {/* Light background đằng sau bao lì xì */}
                    <img
                      className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full object-contain opacity-80 z-0"
                      alt="Envelope light background"
                      src="/light.png"
                    />
                    <div
                      style={{ transform: "scale(0.32)" }}
                      className="pointer-events-auto"
                    >
                      <RedEnvelope
                        top="top-0"
                        left="left-0"
                        isRight
                        index={index + redEnvelopesLeft.length}
                        src="/image-109663-1.png"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Ground image */}
          <img
            className="fixed bottom-0 left-0 w-full h-48 sm:h-32 object-cover -z-10"
            alt="Ground"
            src="/image-109650.png"
          />

          {/* Decorative gold ingots */}
          <div className="absolute bottom-4 left-2 w-12 h-12 sm:w-16 sm:h-16 opacity-60">
            <img
              className="w-full h-full object-contain"
              alt="Decorative gold ingot"
              src="/image-109688.png"
            />
          </div>
          <div className="absolute bottom-4 right-2 w-12 h-12 sm:w-16 sm:h-16 opacity-60">
            <img
              className="w-full h-full object-contain"
              alt="Decorative gold ingot"
              src="/image-109688.png"
            />
          </div>
        </div>
      </div>
    );
  }

  // Desktop Layout với scale transform
  return (
    <div className="w-full h-screen overflow-hidden bg-white relative flex items-center justify-center">
      <main
        className="bg-white relative"
        style={{
          width: "1920px",
          height: "1080px",
          transform: `scale(${scale})`,
          transformOrigin: "center center",
        }}
      >
        <img
          className="absolute top-0 left-0 w-[1920px] h-[1080px] blur-[6px] object-contain"
          alt="Background"
          src="/bg.png"
        />

        <img
          className="absolute top-0 left-0 w-[562px] h-[488px]"
          alt="Decorative corner"
          src="/053dac1344608fd110bb910604ca61306fda4158898c5-1uwrvd.png"
        />

        <div className="absolute top-[calc(50.00%_-_612px)] left-[calc(50.00%_-_655px)] w-[1294px] h-[1283px] rotate-[-15deg]">
          <img
            className="top-[73px] left-[-136px] w-[1582px] h-[1080px] rotate-[15deg] absolute object-cover"
            alt="Background layer"
            src="/light.png"
          />

          <div className="absolute top-[315px] left-[292px] w-[700px] h-[700px] bg-[#ffefd8] rounded-[350.03px] blur-[150px]" />
        </div>

        <img
          className="absolute top-[127px] left-[483px] w-[955px] h-[953px] object-cover"
          alt="Apricot tree"
          src="/tree.png"
        />

        {redEnvelopesRight.map((envelope, index) => (
          <div
            key={`envelope-right-${index}`}
            className={`absolute ${envelope.top} ${envelope.left}`}
            style={{
              position: "absolute",
              transform: "rotate(-15deg)",
              aspectRatio: "108.46/192.79",
            }}
          >
            <RedEnvelope
              top="top-0"
              left="left-0"
              isRight
              index={index}
              src="/image-109663-1.png"
            />
          </div>
        ))}

        {redEnvelopesLeft.map((envelope, index) => (
          <RedEnvelope
            key={`envelope-left-${index}`}
            top={envelope.top}
            left={envelope.left}
            index={index}
            src="/image-109663.png"
          />
        ))}

        <img
          className="absolute top-[684px] left-[calc(50.00%_-_960px)] w-[1920px] h-[396px] object-cover"
          alt="Ground"
          src="/image-109650.png"
        />

        {giftItemsLeft.map((item, index) => (
          <div
            key={`gift-left-${index}`}
            className={`absolute ${item.top} ${item.left} w-[346px] h-[343px]`}
          >
            <img
              className={`${
                index === 1
                  ? "absolute top-[76px] left-14"
                  : "top-[76px] left-14 absolute"
              } w-[234px] h-[234px] object-cover`}
              alt="Gift frame"
              src="/paperfan.png"
            />

            <img
              className={`${
                index === 0
                  ? "top-0 -left-4 w-[378px] h-[375px]"
                  : index === 1
                  ? "absolute top-[7px] left-[-13px] w-[371px] h-[368px]"
                  : "top-0 left-[-17px] w-[379px] h-[375px]"
              } absolute object-cover`}
              alt="Gift background"
              src="/light.png"
            />

            <img
              className={`absolute ${item.cloudTop} ${item.cloudLeft} ${item.cloudWidth} ${item.cloudHeight}`}
              alt="Cloud decoration"
              src={item.cloudSrc}
            />

            <div
              className={`${item.glowTop} ${item.glowLeft} ${item.glowWidth} ${item.glowHeight} ${item.glowRadius} absolute bg-[#ffe4bb] blur-[17.13px]`}
            />

            <img
              className={`absolute ${item.imageTop} ${item.imageLeft} ${item.imageWidth} ${item.imageHeight} object-cover`}
              alt="Gift item"
              src={item.imageSrc}
            />

            <img
              className={`absolute ${item.labelTop} ${item.labelLeft} ${item.labelWidth} ${item.labelHeight}`}
              alt="Gift label"
              src={item.labelSrc}
            />
          </div>
        ))}

        {giftItemsRight.map((item, index) => (
          <div
            key={`gift-right-${index}`}
            className={`absolute ${item.top} ${item.left} w-[346px] h-[343px] rotate-180`}
          >
            <img
              className="top-[33px] left-14 w-[234px] h-[234px] -rotate-180 absolute object-cover"
              alt="Gift frame"
              src="/paperfan.png"
            />

            <img
              className={`${
                index === 0
                  ? "-top-4 left-[11px] w-[323px] h-[321px]"
                  : index === 1
                  ? "-top-8 -left-px w-[348px] h-[345px]"
                  : "top-[-23px] -left-1 w-[353px] h-[350px]"
              } -rotate-180 absolute object-cover`}
              alt="Gift background"
              src="/light.png"
            />

            <img
              className={`absolute ${item.cloudTop} ${item.cloudLeft} ${item.cloudWidth} ${item.cloudHeight} -rotate-180`}
              alt="Cloud decoration"
              src={item.cloudSrc}
            />

            <div
              className={`${item.glowTop} ${item.glowLeft} ${item.glowWidth} ${item.glowHeight} ${item.glowRadius} absolute bg-[#ffe4bb] blur-[17.13px]`}
            />

            <img
              className={`absolute ${item.imageTop} ${item.imageLeft} ${
                item.imageWidth
              } ${item.imageHeight} -rotate-180 ${
                index === 2 ? "object-cover" : ""
              }`}
              alt={index === 2 ? "Gift item" : "Gift item"}
              src={item.imageSrc}
            />

            {item.labelSrc && (
              <img
                className={`absolute ${item.labelTop} ${item.labelLeft} ${item.labelWidth} ${item.labelHeight} -rotate-180`}
                alt="Gift label"
                src={item.labelSrc}
              />
            )}

            {index === 1 && item.extraLabelSrc && (
              <img
                className={`absolute ${item.extraLabelTop} ${item.extraLabelLeft} ${item.extraLabelWidth} ${item.extraLabelHeight} -rotate-180`}
                alt="Extra gift label"
                src={item.extraLabelSrc}
              />
            )}
          </div>
        ))}

        {decorativeImages.map((img, index) => (
          <img
            key={`decorative-${index}`}
            className={`${index === 4 || index === 5 ? "" : "absolute"} ${
              img.top
            } ${img.left} ${img.width} ${img.height} object-cover`}
            alt="Decorative gold ingot"
            src="/image-109688.png"
          />
        ))}

        <img
          className="absolute top-0 left-[698px] w-[524px] h-[151px]"
          alt="Logo"
          src="/logo.png"
        />

        <nav className="inline-flex items-center gap-[19px] absolute top-[31px] left-[1259px]">
          {headerButtons.map((button, index) => (
            <Button
              key={`button-${index}`}
              variant="ghost"
              className="relative w-[300.77px] h-[68px] p-0 hover:bg-transparent"
              onClick={button.onClick}
            >
              <img
                className="absolute top-0 left-0 w-[299px] h-[68px] object-cover"
                alt="Button background"
                src={button.imgSrc}
              />
            </Button>
          ))}
        </nav>
      </main>
    </div>
  );
};
