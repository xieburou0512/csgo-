import api, { KYData } from "~/src/service";

export const robCdkPost = async (body: any) =>
  api
    .post("api/envelope/rule/rob", {
      body: JSON.stringify(body),
    })
    .json<KYData<any>>();
