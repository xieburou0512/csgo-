import serverApi from "~/src/service/serverApi";
import { OpenBoxMonitor } from "../server/type";
import EmblaTitle from "./components/EmblaTitle";
import List from "./components/List";
import { KYData } from "~/src/service";
const Page = async () => {
  let list: OpenBoxMonitor = {
    AncientCount: 0,
    KnifeCount: 0,
    LegendaryCount: 0,
    MythicalCount: 0,
    RareCount: 0,
    StatTrakCount: 0,
    case_number: "",
    online_number: 0,
    users_number: 0,
    case_records: [],
  };
  try {
    const responseBody = await serverApi
      .get("api/monitor/data")
      .json<KYData<OpenBoxMonitor>>();

    list = responseBody.body || {};
  } catch (error) {
  }
  return (
    <>
    
      <EmblaTitle data={list} />
      <div className="flex flex-col items-center  pb-20">
        <List />
      </div>
    </>
  );
};
export default Page;
