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

export interface KYData<T> {
  code: number;
  message: string;
  body: T;
}

export interface KYList<T> {
  code: number;
  message: string;
  body: {
    pageNum: number;
    pageSize: number;
    total: number;
    data: T[];
  };
}

const api = ky.create({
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
        if (response.status === 403) {
          return response.json();
        }
      },
    ],
  },
  parseJson: (text) => {
    const data = JSON.parse(text) as KYData<never>;
    if (data.code !== 0) {
      console.log(data);
      if (data.code === 403) {
        window.localStorage.removeItem("token");
      }
      throw data;
    }
    return data;
  },
});
export default api;
