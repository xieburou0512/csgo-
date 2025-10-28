import api, { KYData, KYList } from "~/src/service";
import { ShopItemType } from "./type";

export const getShopList = async (
  order: string,
  page: number,
  pageSize: number,
  search: string
) =>
  api
    .get(`api/market/items/list`, {
      searchParams: {
        order,
        page,
        pageSize,
        search,
      },
    })
    .json<KYList<ShopItemType>>();

export const postBuy = async (body: any) =>
  api
    .post("api/market/items/buy", {
      body: JSON.stringify(body),
    })
    .json<KYData<any>>();
