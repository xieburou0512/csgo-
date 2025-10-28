import Image, { StaticImageData } from "next/image";
import BaseIcon from "../BaseIcon";
import ChangePng from "@/assets/icons/change.png";
import JTImage from "../JTImage";
import JTCSImage from "../JTCSImage";

type LayeredImageProps = {
  bg: StaticImageData | string;
  alt: string;
  borderWidth?: string;
  className?: string;
  onClick?: () => void;
  edit?: boolean;
  loading?: boolean;
  width: string;
  avatar: StaticImageData | string | null | undefined;
};

const LayeredImage = ({
  bg,
  onClick,
  edit = false,
  loading = false,
  avatar,
  width = "62",
  alt,
  className,
  borderWidth = "0.5rem",
}: LayeredImageProps) => {
  return (
    <div
      className={`relative flex items-center justify-center ${
        edit && !loading ? "cursor-pointer" : ""
      }`}
      onClick={loading ? undefined : onClick}
    >
      <JTCSImage
        src={bg}
        className=" relative z-10 "
        style={{ width: width }}
        alt="main"
        sizes="100vw"
        width={1920}
        height={1080}
        unoptimized={true}
      />
      <div
        className={`absolute bg-black/50 ${className}`}
        style={{
          width: `calc(100% - ${borderWidth}) `,
          height: `calc(100% - ${borderWidth}) `,
        }}
      >
        {avatar && (
          <JTCSImage 
            src={avatar}  
            className="absolute inset-0" 
            alt={alt || ""} 
            sizes="100vw" 
            width={1920} 
            height={1080} 
            unoptimized={true}
            onError={(e) => {
              // 图片加载失败时隐藏
              e.currentTarget.style.display = 'none';
            }}
          />
        )}
      </div>
      {edit && !loading && (
        <div
          className={`cursor-pointer h-full w-full absolute `}
          style={{
            width: `calc(100% - ${borderWidth}) `,
            height: `calc(100% - ${borderWidth}) `,
          }}
        >
          <div className="bg-black/50 w-full h-full flex items-center justify-center">
            <JTImage
              src={ChangePng}
              alt="change"
              className="w-4 h-4 opacity-50"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default LayeredImage;
