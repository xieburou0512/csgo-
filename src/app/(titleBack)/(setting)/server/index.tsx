import api, { KYData } from "~/src/service";
import {
  editUserPhonePostType,
  editUserPostType,
  editUserRealNamePostType,
  editUserSteamPostType,
} from "./type";

// 修改用户信息
export const editUserPost = async (body: editUserPostType) =>
  api
    .post("api/authentication/reset/phone", {
      body: JSON.stringify(body),
    })
    .json<KYData<any>>();

// 修改用户手机号
export const editUserPhonePost = async (body: editUserPhonePostType) =>
  api
    .put("api/authentication/update/phone", {
      body: JSON.stringify(body),
    })
    .json<KYData<any>>();

// 修改用户Steam链接
export const editUserSteamPost = async (body: editUserSteamPostType) =>
  api
    .put("api/authentication/update/tradeurl", {
      body: JSON.stringify(body),
    })
    .json<KYData<any>>();

export const editUserRealNamePost = async (body: editUserRealNamePostType) =>
  api
    .post("api/coapp/ali/RealNameVerification", {
      body: JSON.stringify(body),
    })
    .json<KYData<any>>();
