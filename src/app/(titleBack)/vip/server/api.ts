import dapi, { KYDapiData, KYDapiList } from "~/src/service/dapi";

export const getVipList = async () =>
  dapi.get(`dapi/viplevel/list`).json<KYDapiList<any>>();
export const getVipCaseList = async () =>
  dapi.get(`dapi/vipcase/list`).json<KYDapiList<any>>();
