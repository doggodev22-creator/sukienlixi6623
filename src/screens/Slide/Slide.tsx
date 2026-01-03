import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { Button } from "../../components/ui/button";
import { RedEnvelope } from "../../components/RedEnvelope";

export const Slide = (): JSX.Element => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  // Redirect to dashboard if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard", { replace: true });
    }
  }, [isAuthenticated, navigate]);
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
      labelSrc: "/image-109686-1.png",
      labelWidth: "w-[203px]",
      labelHeight: "h-[77px]",
      cloudTop: "top-[196px]",
      cloudLeft: "left-[46px]",
      cloudSrc: "/image-109687-1.png",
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
      labelSrc: "/image-109686-2.png",
      labelWidth: "w-[201px]",
      labelHeight: "h-[77px]",
      cloudTop: "top-[197px]",
      cloudLeft: "left-[46px]",
      cloudSrc: "/image-109687-2.png",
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
      labelSrc: "/image-109686-3.png",
      labelWidth: "w-[200px]",
      labelHeight: "h-[76px]",
      cloudTop: "top-[197px]",
      cloudLeft: "left-[46px]",
      cloudSrc: "/image-109687-3.png",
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
      cloudSrc: "/image-109687-4.png",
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
      labelSrc: "/image-109686-4.png",
      labelWidth: "w-[218px]",
      labelHeight: "h-[83px]",
      cloudTop: "top-[50px]",
      cloudLeft: "left-[46px]",
      cloudSrc: "/image-109687-5.png",
      cloudWidth: "w-[254px]",
      cloudHeight: "h-24",
      glowTop: "top-[69px]",
      glowLeft: "left-[89px]",
      glowWidth: "w-[164px]",
      glowHeight: "h-[164px]",
      glowRadius: "rounded-[82px]",
      extraLabelTop: "top-[257px]",
      extraLabelLeft: "left-[180px]",
      extraLabelSrc: "/image-109686-5.png",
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
      labelSrc: "/image-109686-6.png",
      labelWidth: "w-[225px]",
      labelHeight: "h-[86px]",
      cloudTop: "top-[45px]",
      cloudLeft: "left-[25px]",
      cloudSrc: "/image-109687-6.png",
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

  return (
    <main className="bg-white overflow-hidden w-full min-w-[1920px] min-h-[1080px] relative">
      <img
        className="absolute top-0 left-0 w-[1920px] h-[1080px] blur-[6px] object-cover"
        alt="Background"
        src="/image-109664.png"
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
          src="/image-20-2-14.png"
        />

        <div className="absolute top-[315px] left-[292px] w-[700px] h-[700px] bg-[#ffefd8] rounded-[350.03px] blur-[150px]" />
      </div>

      <img
        className="absolute top-[127px] left-[483px] w-[955px] h-[953px] object-cover"
        alt="Apricot tree"
        src="/-pngtree-a-yellow-apricot-tree-during-5902718-1.png"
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
            src="/image-109685-6.png"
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
            src="/image-20-2-14.png"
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
            src="/image-109685-6.png"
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
            src="/image-20-2-14.png"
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
  );
};
