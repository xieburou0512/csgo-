import UserProfile from "./components/UserProfile";
import Setting from "./components/Setting";
const Page = () => {
  return (
    <div className=" relative gap-5 flex flex-col ">
      <UserProfile />
      <Setting />
    </div>
  );
};
export default Page;
