import ky from "ky";

export interface KYData<T> {
  code: string;
  message: string;
  body: T;
}

export interface KYList<T> {
  code: string;
  message: string;
  body: {
    data: T[];
    total: string;
  };
}

const serverApi = ky.create({
  prefixUrl: process.env.NEXT_PUBLIC_ADMIN_URL,
  credentials: "include",
  headers: {
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    platform: "web",
    "Content-Type": "application/json;charset=utf-8",
  },
  retry: 0,
  timeout: 10000,
  hooks: {
    beforeRequest: [(request) => {}],
  },
  parseJson: (text) => {
    const response = JSON.parse(text);
    // 检查 API 返回的 code 是否为成功的标识（数字 0）
    if (response.code !== 0) {
      // 如果不为 0，则抛出错误，错误信息使用 API 返回的 message
      throw new Error(response.message || "API request failed");
    }
    // 如果请求成功，则将返回的数据结构转换为应用内部期望的 KYData 格式
    // API response: { code, message, body: { data } }
    // Expected format: { code, msg, data }

    return response;
  },
});

export default serverApi;
