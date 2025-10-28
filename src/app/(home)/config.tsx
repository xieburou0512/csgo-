
import getImageUrl from "~/src/utils/image";

export const MenuTabConfig = [
  {
    name: "商城",
    path: "/shop",
    bg: getImageUrl("home/bg1.png"),
    font: getImageUrl("home/font1.png"),
    main:true,
    value:"shop",
    type:"url",
    login:true
  },
  {
    name: "福利",
    path: "/",
    bg: getImageUrl("home/bg2.png"),
    font: getImageUrl("home/font2.png"),
    main:true,
    value:"cdk",
    type:"url",
    login:true
  },
  {
    name: "任务",
    path: "/",
    bg: getImageUrl("home/bg2.png"),
    font: getImageUrl("home/font3.png"),
    main:false,
    value:"task",
    type:"url",
    login:true
  },
  {
    name: "消息",
    path: "/",
    bg: getImageUrl("home/bg2.png"),
    font: getImageUrl("home/font4.png"),
    main:false,
    value:"message",
    type:"url",
    login:true
  },
  {
    name: "客服",
    path: "/",
    bg: getImageUrl("home/bg2.png"),
    font: getImageUrl("home/font5.png"),
    main:true,
    value:"customer",
    type:"modal",
    login:true
  },
  {
    name: "下载",
    path: "/",
    bg: getImageUrl("home/bg2.png"),
    font: getImageUrl("home/font6.png"),
    main:false,
    value:"download",
    type:"url",
    login:false
  },
];

