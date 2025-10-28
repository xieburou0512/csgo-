import JTImage from "~/src/app/components/JTImage";
import getImageUrl from "~/src/utils/image";
const RoomBottom = ({ data }: { data: boolean }) => {
  return (
    <div className=" fixed bottom-0  w-[23.5rem] h-[5.25rem] z-50">
      {!data ? (
        <JTImage
          src={getImageUrl("peakfight/open/openBottom.png")}
          alt="openBottom"
          className="w-full h-[5.25rem]"
        />
      ) : (
        <JTImage
          src={getImageUrl("peakfight/open/openBottom2.png")}
          alt="openBottom2"
          className="w-full h-[5.4375rem]"
        />
      )}
    </div>
  );
};
export default RoomBottom;
