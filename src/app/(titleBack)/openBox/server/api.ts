import api, { KYData, KYList } from "~/src/service";
import {
  BoxData,
  OpenBoxResult,
  OpenBoxResponse,
  BreakItemRequest,
  BreakItemResponse,
  OpenBoxListData,
} from "./type";

export const serverBoxDetail = async (key: string) =>
  api.get(`api/box/box/detail?key=${key}`).json<KYData<BoxData>>();

export const serverOpenBox = async (body: OpenBoxResult) =>
  api
    .post(`api/box/box/open`, {
      body: JSON.stringify(body),
    })
    .json<KYData<OpenBoxResponse[]>>();

export const serverBreak = async (body: BreakItemRequest) =>
  api
    .put(`api/package/package/exchange`, {
      body: JSON.stringify(body),
    })
    .json<KYData<BreakItemResponse>>();

export const serverBoxList = async () =>
  api.get(`api/box/category/list?category=index`).json<KYList<OpenBoxListData>>();
