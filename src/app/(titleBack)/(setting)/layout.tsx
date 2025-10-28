import Image from "next/image";
import getImageUrl from "~/src/utils/image";
import JTCSImage from "../../components/JTCSImage";
const SettingLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="w-full h-full relative">
      <JTCSImage src={getImageUrl("realName/bg.png")} alt="bg" className="absolute inset-0" fill sizes="(max-width: 768px) 100vw, 25rem" unoptimized={true}/>
      {children}
    </div>
  );
};
export default SettingLayout;
