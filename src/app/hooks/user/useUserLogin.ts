"use client";
import { useState } from "react";
import { useSWRConfig } from "swr";
import {
  serverCheckLogin,
  serverLogin,
  serverLogout,
  serverRegister,
} from "./server";
import { registerPost, User } from "./type";
import { useUserStore } from "./store";
import { toast } from "../../components/BaseToast";
import { showLoginModal } from "../../components/LoginModal";

/**
 * 清除 csrftoken cookie
 */
const clearCsrfTokenCookie = () => {
  document.cookie = "csrftoken=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
};

/**
 * 设置 token 到 cookie
 * @param token a token
 * @param days 过期时间
 */
const setTokenCookie = (token: string, days: number) => {
  const d = new Date();
  d.setTime(d.getTime() + days * 24 * 60 * 60 * 1000);
  const expires = "expires=" + d.toUTCString();
  document.cookie = `token=${token};${expires};path=/`;
};

/**
 * Hook for handling user actions like login, logout, and checking auth.
 */
export const useUserLogin = () => {
  const { userInfo, setUserInfo } = useUserStore();
  const { mutate } = useSWRConfig();

  const [userForm, setUserForm] = useState<User>({
    phone: "",
    password: "",
    code: "",
  });

  const [registerForm, setRegisterForm] = useState<registerPost>({
    phone: "",
    password: "",
    confirmPassword: "",
    code: "",
    ref_code: "",
  });

  const login = async (): Promise<boolean> => {
    try {
      const res = await serverLogin(userForm);
      if (res.code === 0 && res.body?.token) {
        window.localStorage.setItem("token", res.body.token);
        setUserInfo(null);

        await mutate("userInfo");

        toast.success("登录成功！", { id: "login_success" });
        return true;
      }
      return false;
    } catch (error: any) {
      if (error.detail === "CSRF Failed: CSRF cookie not set.") {
        await logout();
      } else {
        toast.error(error?.message || "服务器错误", { id: "login_error" });
      }
      return false;
    }
  };

  const register = async (): Promise<boolean> => {
    try {
      const res = await serverRegister(registerForm);
      if (res.code === 0 && res.body?.token) {
        window.localStorage.setItem("token", res.body.token);
        setUserInfo(null);
        setTimeout(() => {
          mutate("userInfo");
        }, 3000);
        return true;
      }
      return false;
    } catch (error: any) {
      toast.error(error?.message || "服务器错误", { id: "register_error" });
      return false;
    }
  };

  const logout = async (): Promise<void> => {
    try {
      await serverLogout();
    } catch (error) {
    } finally {
      window.localStorage.removeItem("token");
      clearCsrfTokenCookie(); // 清除csrftoken
      setUserInfo(null);

      await mutate("userInfo", null, { revalidate: false });
      toast.error("已退出登录", { id: "logout_success" });
    }
  };

  const requireLogin = (): boolean => {
    if (!userInfo) {
      showLoginModal();
      return false;
    }
    return true;
  };

  return {
    login,
    logout,
    requireLogin,
    userForm,
    setUserForm,
    registerForm,
    setRegisterForm,
    register,
  };
};
