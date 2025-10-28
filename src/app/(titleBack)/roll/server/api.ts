import api, { KYData, KYList } from "~/src/service";
import { ItemPreviewType, RollRoomItemType, RollUserType } from "./type";

export const getRollRoomList = async (
  page: number,
  pageSize: number,
  official?: 1 | 2,
  state?: 11,
  ever_joined?: 1,
  search?: string
) =>
  api
    .get(
      `api/roll/room/list?page=${page}&pageSize=${pageSize}&itemsPreviewCount=3${
        official ? `&official=${official}` : ""
      }${state ? `&state=${state}` : ""}${
        ever_joined ? `&ever_joined=${ever_joined}` : ""
      }${search ? `&search=${encodeURIComponent(search)}` : ""}`
    )
    .json<KYList<RollRoomItemType>>();

export const getRollRoomDetail = async (uid: string) =>
  api.get(`api/roll/room/detail?uid=${uid}`).json<KYData<RollRoomItemType>>();

export const getuseRollRoomBoxs = async (
  uid: string,
  page: number,
  pageSize: number
) =>
  api
    .get(
      `api/roll/items/list?uid=${uid}&page=${page}&pageSize=${pageSize}&victory=0`
    )
    .json<KYList<ItemPreviewType>>();

export const getuseRollRoomUser = async (
  uid: string,
  page: number,
  pageSize: number,
) =>
  api
    .get(
      `api/roll/bets/list?uid=${uid}&page=${page}&pageSize=${pageSize}&victory=0&itemsPreviewCount=1`
    )
    .json<KYList<RollUserType>>();
export const getuseRollRoomVictory = async (
  uid: string,
  page: number,
  pageSize: number,
) =>
  api
    .get(
      `api/roll/bets/list?uid=${uid}&page=${page}&pageSize=${pageSize}&victory=1&itemsPreviewCount=1`
    )
    .json<KYList<RollUserType>>();

export const postRollRoomJoin = async (uid: string) =>
  api.post(`api/roll/bets/join`,{
    body:JSON.stringify({
      uid
    })
  }).json<KYData<any>>();
