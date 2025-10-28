import { StaticImageData } from "next/image";
import JTCSImage from "../JTCSImage";

type JTImageProps = {
  src: string | StaticImageData;
  alt: string;
  className?: string;
  imageClassName?: string;
  children?: React.ReactNode;
  childrenClassName?: string;
  priority?: boolean;
  sizes?: string;
  quality?: number;
  fill?: boolean;
  width?: number;
  height?: number;
  onClick?: (e: any) => void;
  unoptimized?: boolean; // 新增：允许手动控制是否优化
};

const JTImage = ({
  src,
  alt,
  className = "",
  imageClassName = "",
  children,
  childrenClassName = "",
  priority = false,
  sizes = "100vw",
  quality,
  fill = false,
  width,
  height,
  onClick,
  unoptimized, // 新增参数
}: JTImageProps) => {
  // 判断是否是URL
  const isUrl =
    typeof src === "string" &&
    (src.startsWith("http://") || src.startsWith("https://"));

  // 如果是URL，默认跳过优化；如果手动指定了unoptimized，则使用手动指定的值
  const shouldSkipOptimization =
    unoptimized !== undefined ? unoptimized : isUrl;

  // 如果不使用 fill，需要提供 width 和 height
  const imageProps = fill
    ? { fill: true }
    : { width: width || 1920, height: height || 1080 };

  return (
    <div className={`relative ${className}`} onClick={onClick}>
      <JTCSImage
        src={src}
        alt={alt}
        className={`${
          fill ? "absolute inset-0" : "absolute w-full h-full"
        } ${imageClassName}`}
        priority={priority}
        fill={fill}
        width={width}
        height={height}
        sizes="100vw"
        quality={quality}
        unoptimized={shouldSkipOptimization} // 自动判断是否跳过优化
        {...imageProps}
      />
      {children && (
        <div className={`relative w-full h-full ${childrenClassName}`}>
          {children}
        </div>
      )}
    </div>
  );
};

export default JTImage;
