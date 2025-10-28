import ky from "ky";

// Helper function to get a cookie by name
function getCookie(name: string): string | null {
  if (typeof document === "undefined") {
    return null;
  }
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) {
    const cookieValue = parts.pop()?.split(";").shift();
    return cookieValue || null;
  }
  return null;
}

export interface KYDapiData<T> {
  success: boolean;
  data: T;
  error: string;
  msg: string;
}

export interface KYDapiList<T> {
  success: boolean;
  data: {
    rows: T[];
    row_pages: {
      crt_page: number;
      total: number;
      perpage: number;
    };
  };
  error: string;
}

const dapi = ky.create({
  // prefixUrl: process.env.NEXT_PUBLIC_API_URL,
  prefixUrl: "/",
  credentials: "include",
  headers: {
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    platform: "web",
    "Content-Type": "application/json;charset=utf-8",
  },
  retry: 0,
  timeout: 10000,
  hooks: {
    beforeRequest: [
      (request) => {
        const token = window.localStorage.getItem("token");
        if (token) {
          request.headers.set("AUTHORIZATION", token);
        }
        const csrfToken = getCookie("csrftoken");
        if (csrfToken) {
          request.headers.set("X-CSRFToken", csrfToken);
        }
        const io = getCookie("io");
        if (io) {
          request.headers.set("io", io);
        }
      },
    ],
    afterResponse: [
      (request, options, response) => {
        // 如果响应不是200，记录更多信息
        if (!response.ok) {
          console.warn("⚠️ DAPI响应状态异常:", response.status, response.statusText);
        }
        return response;
      }
    ],
    beforeError: [
      (error) => {
        if (error.response) {
          console.error("错误响应:", error.response.status, error.response.statusText);
        }
        return error;
      }
    ]
  },
  parseJson: (text) => {
    const data = JSON.parse(text) as KYDapiData<never>;
    if (data.success !== true) {
      if (data.success === false) {
        window.localStorage.removeItem("token");
      }
      throw data;
    }

    return data;
  },
});
export default dapi;
