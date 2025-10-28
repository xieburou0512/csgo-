import Image from "next/image";
import getImageUrl from "~/src/utils/image";
import JTCSImage from "../../components/JTCSImage";

const WeaponLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="w-full relative h-[calc(var(--vh,1vh)*100-3.875rem)]">
      <JTCSImage src={getImageUrl("background/boxMore.png")} alt="bg" className="absolute inset-0" fill   sizes="(max-width: 768px) 100vw, 25rem" unoptimized={true}/>
      {children}
    </div>
  );
};
export default WeaponLayout;
