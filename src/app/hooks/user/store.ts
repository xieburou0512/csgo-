import { create } from 'zustand'
import { UserInfo } from './type'

interface UserStore {
  userInfo: UserInfo | null
  setUserInfo: (info: UserInfo | null) => void
}

export const useUserStore = create<UserStore>((set) => ({
  userInfo: null,
  setUserInfo: (info) => set({ userInfo: info }),
})) 