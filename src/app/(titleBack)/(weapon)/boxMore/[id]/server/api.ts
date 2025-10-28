import { BoxRecentRequest, BoxRecentResponse } from "~/src/app/(titleBack)/openBox/server/type";
import api, { KYData, KYList } from "~/src/service";


export const serverBoxRecent = async (body: BoxRecentRequest) =>
    api.get(`api/box/records/recent?key=${body.key}&page=${body.page}&pageSize=${body.pageSize}&custom_rarity=${body.custom_rarity}`).json<KYList<BoxRecentResponse>>();
  