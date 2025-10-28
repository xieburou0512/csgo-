import getImageUrl from "~/src/utils/image";
export interface SettingConfigItem {
  id: number;
  name: string;
  value: string;
  icon: string;
  type: string;
  path: string;
}
export const settingConfig: SettingConfigItem[] = [
  {
    id: 1,
    name: "余额记录",
    value: "balance",
    icon: getImageUrl('profile/font1.png'),
    type: "url",
    path: "/balanceRecord",
  },
  {
    id: 2,
    name: "充值记录",
    value: "recharge",
    icon: getImageUrl('profile/font3.png'),
    type: "url",
    path: "/rechargeRecord",
  },
  {
    id: 3,
    name: "提货记录",
    value: "withdraw",
    icon: getImageUrl('profile/font7.png'),
    type: "url",
    path: "/withdrawRecord",
  },
  {
    id: 4,
    name: "赠送记录",
    value: "transfer",
    icon: getImageUrl('profile/font7.png'),
    type: "url",
    path: "/transferRecord",
  },
  {
    id: 5,
    name: "修改密码",
    value: "editUser",
    icon: getImageUrl('profile/font2.png'),
    type: "url",
    path: "/editUser",
  },
  // {
  //   id: 3,
  //   name: "欧皇记录",
  //   value: "lucky",
  //   icon: Icon3,
  //   type: "url",
  //   path: "/lucky",
  // },
  {
    id: 6,
    name: "实名认证",
    value: "realName",
    icon: getImageUrl('profile/font4.png'),
    path: "/realName",
    type: "url",
  },
  {
    id: 7,
    name: "steam",
    value: "steam",
    icon: getImageUrl('profile/font5.png'),
    type: "url",
    path: "/steam",
  },
  {
    id: 8,
    name: "手机号",
    value: "editPhone",
    icon: getImageUrl('profile/font6.png'),
    type: "url",
    path: "/editPhone",
  },
  // {
  //   id: 7,
  //   name: "设置",
  //   value: "setting",
  //   icon: Icon7,
  //   type: "modal",
  //   path: "setting",
  // },
];
