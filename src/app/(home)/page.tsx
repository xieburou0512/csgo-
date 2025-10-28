import SwiperTop from "./components/SwiperTop";
import MenuTab from "./components/MenuTab";
import MenuTag from "./components/MenuTag";
import serverApi, { KYData, KYList } from "~/src/service/serverApi";
import { BannerData } from "./profile/server/type";
const HomePage = async () => {
  let list: BannerData[] = [];

  try {
    const { body } = await serverApi
      .get("api/sitecfg/banner/list")
      .json<KYList<BannerData>>();
    list = body.data || [];
  } catch (error) {
  }

  return (
    <>
      <SwiperTop bannerList={list} />
      <MenuTab />
      <MenuTag />
    </>
  );
};

export default HomePage;
