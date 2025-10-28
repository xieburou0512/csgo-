import Image from "next/image";
import { StaticImageData } from "next/image";

// 定义与Next.js Image组件相同的参数类型
type JTCSImageProps = {
  src: string | StaticImageData;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  quality?: number;
  fill?: boolean;
  width?: number;
  height?: number;
  onClick?: (e: React.MouseEvent<HTMLImageElement>) => void;
  onLoad?: (e: React.SyntheticEvent<HTMLImageElement>) => void;
  onError?: (e: React.SyntheticEvent<HTMLImageElement>) => void;
  unoptimized?: boolean;
  style?: React.CSSProperties;
  loading?: 'lazy' | 'eager';
  placeholder?: 'blur' | 'empty';
  blurDataURL?: string;
};

const JTCSImage = ({
  src,
  alt,
  className = "",
  priority = false,
  sizes = "100vw",
  quality,
  fill = false,
  width,
  height,
  onClick,
  onLoad,
  onError,
  unoptimized = false,
  style,
  loading,
  placeholder,
  blurDataURL,
}: JTCSImageProps) => {
  
  // 判断是否是远程图片
  const isRemoteImage = typeof src === 'string' && (src.startsWith('http://') || src.startsWith('https://'));
  // 如果使用了priority或fill参数，强制使用Image组件
  const shouldUseImageComponent = priority !== undefined || fill === true;
  
  // 如果是远程图片且没有使用特殊参数，使用img标签
  if (isRemoteImage && !shouldUseImageComponent) {
    return (
      <img
        src={src as string}
        alt={alt}
        className={className}
        style={style}
        onClick={onClick}
        onLoad={onLoad}
        onError={onError}
        loading={loading}
        width={width}
        height={height}
      />
    );
  }
  
  // 否则使用Next.js Image组件
  const imageProps = fill
    ? { fill: true }
    : { width: width || 1920, height: height || 1080 };

  return (
    <Image
      src={src}
      alt={alt}
      className={className}
      priority={priority}
      sizes={sizes}
      quality={quality}
      unoptimized={unoptimized}
      style={style}
      onClick={onClick}
      onLoad={onLoad}
      onError={onError}
      loading={loading}
      placeholder={placeholder}
      blurDataURL={blurDataURL}
      {...imageProps}
    />
  );
};

export default JTCSImage;