import api, { KYData, KYList } from "~/src/service";
import {
  BoxItemType,
  RoomCreateType,
  RoomDetailType,
  RoomItemType,
  TypeItemType,
} from "./type";
import dapi from "~/src/service/dapi";
import { KYDapiList } from "~/src/service/dapi";

export const getPeakFightRoom = async (
  page: number,
  pageSize: number,
  bet_kind: "0" | "1" | "2",
  state: "3" | "5" | "11" | "99999"
) =>
  dapi
    .get(
      `dapi/caseroom1/list?_page=${page}&_perpage=${pageSize}${
        bet_kind !== "0" ? `&bet_kind=${bet_kind}` : ""
      }${state ? `&state=${state}` : ""}`
    )
    .json<KYDapiList<RoomItemType>>();

export const getPeakFightType = async () =>
  api.get(`api/box/battle/category/list`).json<KYList<TypeItemType>>();

export const getPeakFightBoxList = async (
  page: number,
  pageSize: number,
  category: number
) =>
  api
    .get(
      `api/box/battle/box/list?page=${page}&pageSize=${pageSize}&category=${category}`
    )
    .json<KYList<BoxItemType>>();

export const createRoom = async (body: any) =>
  api
    .post(`api/box/room/create`, {
      body: JSON.stringify(body),
    })
    .json<KYData<any>>();

export const getRoomDetail = async (short_id: string) =>
  api
    .get(`api/box/room/detail?short_id=${short_id}`)
    .json<KYData<RoomDetailType>>();

export const joinRoom = async (body: any) =>
  api
    .post(`api/box/bets/join`, {
      body: JSON.stringify(body),
    })
    .json<KYData<any>>();
