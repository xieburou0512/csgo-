import api, { KYData, KYList } from "~/src/service";
import dapi, { KYDapiData } from "~/src/service/dapi";

export const getRechargeList = async () =>
  api.get("api/charge/config/list").json<KYList<any>>();

export const userRecharge = async (body: any) =>
  api
    .post(`api/coapp/yima/order`, {
      body: JSON.stringify(body),
    })
    .json<KYData<any>>();

export const userPayOrder = async (out_trade_no: string) =>
  api
    .get(`api/coapp/yima/order?out_trade_no=${out_trade_no}`)
    .json<KYData<{ state: number }>>();

export const postCDKEY = async (body: { key: string }) =>
  dapi
    .post(`dapi/cdkey/charge`, {
      body: JSON.stringify(body),
    })
    .json<KYDapiData<any>>();
export const userPayWay = async () =>
  dapi.get(`dapi/paychannel/enabled/list`).json<KYDapiData<number[]>>();
