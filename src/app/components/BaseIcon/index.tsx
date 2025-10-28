import Image from "next/image";
import IconBg from "@/assets/icons/iconBg.png";
import JTCSImage from "../JTCSImage";
interface Props {
  width: string;
  height: string;
  icon: string;
  className?: string;
  onClick?: () => void;
}
const BaseIcon = ({ width, height, icon, className, onClick }: Props) => {
  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: width, height: height }}
      onClick={onClick}
    >
      <JTCSImage src={IconBg} className=" absolute inset-0" alt="IconBg" width={1920} height={1080}  sizes="100vw" />
      <JTCSImage
        src={icon}
        alt="icon"
        width={50}
        height={50}
        className={`w-[0.625rem] h-auto relative ${className}`}
        sizes="100vw"
      />
    </div>
  );
};
export default BaseIcon;
