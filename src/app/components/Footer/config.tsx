import Font1 from "@/assets/footer/font1.png";
import Font2 from "@/assets/footer/font2.png";
import Font3 from "@/assets/footer/font3.png";
import Font4 from "@/assets/footer/font4.png";
import Font1_1 from "@/assets/footer/font1_1.png";
import Font2_1 from "@/assets/footer/font2_1.png";
import Font3_1 from "@/assets/footer/font3_1.png";
import Font4_1 from "@/assets/footer/font4_1.png";

export const FooterConfig = [
  {
    title: "我的",
    path: "/profile",
    font: Font1,
    font_1: Font1_1,
    isLogin: true,
  },
  {
    title: "分享",
    path: "/share",
    font: Font2,
    font_1: Font2_1,
    isLogin: true,
  },
  {
    title: "大厅",
    path: "/",
    font: Font3,
    font_1: Font3_1,
    isLogin: false,
  },
  {
    title: "背包",
    path: "/bag",
    font: Font4,
    font_1: Font4_1,
    isLogin: true,
  },
];
