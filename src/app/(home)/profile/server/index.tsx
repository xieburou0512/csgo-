import api, { KYData } from "~/src/service";
import { editCodePostType, editNamePostType } from "./type";

export const editNamePost = async (body: editNamePostType) =>
  api
    .put("api/authentication/update/name", {
      body: JSON.stringify(body),
    })
    .json<KYData<any>>();
export const editCodePost = async (body: editCodePostType) =>
  api
    .post("api/promotion/associate/bind", {
      body: JSON.stringify(body),
    })
    .json<KYData<any>>();
