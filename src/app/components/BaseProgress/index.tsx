import Image from "next/image";
import ProgressPng from "@/assets/baseProgress/progress.png";
import JTCSImage from "../JTCSImage";

interface BaseProgressProps {
  progress: number;
  className?: string;
}
const BaseProgress = ({ progress, className }: BaseProgressProps) => {
  return (
    <div className={` relative w-[6.25rem] h-[1.3125rem] ${className}`}>
      <JTCSImage src={ProgressPng} className=" absolute h-full w-full" alt="icon" width={1920} height={1080} sizes="100vw"/>
      <div
        className=" h-full bg-gradient-yellow2"
        style={{
          width: `${progress}%`,
        }}
      ></div>
    </div>
  );
};
export default BaseProgress;
