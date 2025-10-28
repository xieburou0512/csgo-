import api, { KYData } from "~/src/service";
import { getOssSignResponse, getOssSignRquest, uploadAvatarRequest } from "./type";



// 导出一个异步函数getOssSign，用于获取OSS签名
export const getOssSign = async (body: getOssSignRquest) =>
    // 调用api的get方法，传入路径和参数
    api
      .get("api/coapp/oss/sign?filename=" + body.filename)
      // 返回json格式的数据
      .json<KYData<getOssSignResponse>>();
  
// 导出一个名为uploadAvatar的异步函数，接收一个名为body的参数，类型为uploadAvatarRequest
export const editAvatar = async (body: uploadAvatarRequest) =>
  // 调用api的post方法，传入路径和参数，返回一个json格式的数据
  api
    .post("api/authentication/update/headicon", {
      body: JSON.stringify(body),
    })
    .json<KYData<any>>();
