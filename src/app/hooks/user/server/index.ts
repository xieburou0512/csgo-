import api, { KYData } from "~/src/service";
import { ShareCodeType, User, UserInfo, registerPost } from "../type";

// 导出一个名为serverLogin的异步函数，参数为User类型的body
export const serverLogin = async (body: User) =>
  api
    .post("api/authentication/login/phone", {
      body: JSON.stringify(body),
    })
    .json<KYData<any>>();

// 导出一个异步函数，用于获取服务器用户信息
export const serverUserInfo = async () =>
  // 调用api.get方法，传入服务器用户信息的接口地址，并返回json格式的数据
  api.get("api/authentication/userinfo/").json<KYData<UserInfo>>();

// 导出一个异步函数，用于服务器登出
export const serverLogout = async () =>
  // 发送GET请求，请求路径为"api/authentication/logout"，并返回JSON格式的数据
  api.get("api/authentication/logout").json<KYData<any>>();

// 导出一个异步函数serverRegister，用于注册手机号
export const serverRegister = async (body: registerPost) =>
  // 调用api.post方法，发送post请求，请求地址为"api/authentication/register/phone"，请求体为JSON字符串化的body
  api.post("api/authentication/register/phone", {
    body: JSON.stringify(body),
  }).json<KYData<any>>();


  export const serverCheckLogin = async () =>
    api.get("api/authentication/checklogin").json<KYData<any>>();

  export const serverShareCode = async () =>
    api.get("api/promotion/user/info").json<KYData<ShareCodeType>>();
