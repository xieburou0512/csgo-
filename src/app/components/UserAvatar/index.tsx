import getImageUrl from "~/src/utils/image";
import JTImage from "../JTImage";

interface UserAvatarProps {
  avatarUrl: string;
  vipUrl?: string;
  width: string;
  vipWidth: string;
  edit?: boolean;
  onClick?: () => void;
  loading?: boolean;
}
const UserAvatar = ({
  avatarUrl,
  vipUrl,
  width,
  vipWidth,
  edit,
  onClick,
  loading,
}: UserAvatarProps) => {
  return (
    <div
      className={` relative flex justify-center items-center ${
        edit ? "cursor-pointer" : ""
      }`}
      onClick={loading ? undefined : onClick}
    >
      <img
        src={avatarUrl}
        className=" absolute"
        style={{
          width: width,
          height: width,
        }}
      />
      {edit && (
        <div
          className="absolute  bg-black/50 flex items-center justify-center"
          style={{
            width: width,
            height: width,
          }}
        >
          <JTImage
            src={getImageUrl("icons/change.png")}
            alt="change"
            className="w-4 h-4 opacity-50"
          />
        </div>
      )}

      <img
        src={vipUrl}
        className=" relative aspect-[91/88]"
        style={{
          width: vipWidth,
        }}
      />
    </div>
  );
};
export default UserAvatar;
