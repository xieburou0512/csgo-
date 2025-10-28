import api, { KYData, KYList } from "~/src/service";
import { BagListRequest, BagListResponse, BagPageRequest, GiftRequest } from "./type";
import dapi, { KYDapiData } from "~/src/service/dapi";

export const serverBagList = async (body: BagPageRequest) =>
  api
    .get(
      `api/package/package/list?order=${body.order}&page=${body.page}&pageSize=${body.pageSize}&all=${body.all}`
    )
    .json<KYList<BagListResponse>>();

export const serverWithdraw = async (body: BagListRequest) =>
  api
    .post("api/withdraw/trade/batch", {
      body: JSON.stringify(body),
    })
    .json<KYData<any>>();

export const serverGift = async (body: GiftRequest) =>
  dapi
    .post("dapi/package/transfer/item", {
      body: JSON.stringify(body),
    })
    .json<KYDapiData<any>>();
