import getImageUrl from "~/src/utils/image";

export const peakTab = [
  {
    text: "全部",
    src: getImageUrl("peakfight/btn.png"),
    activeSrc: getImageUrl("peakfight/btnActive.png"),
    id: "0",
    color: "#CFFDFF",
  },
  {
    text: "欧皇",
    src: getImageUrl("peakfight/btn.png"),
    activeSrc: getImageUrl("peakfight/btnActive2.png"),
    id: "1",
    color: "#FFD95B",
  },
  {
    text: "非酋",
    src: getImageUrl("peakfight/btn.png"),
    activeSrc: getImageUrl("peakfight/btnActive3.png"),
    id: "2",
    color: "#AEFFFF",
  },
];

export const betKind = [
  {
    text: "普通模式",
    src: getImageUrl("/openBox/typeNone.png"),
    activeSrc: getImageUrl("openBox/type1.png"),
    id: "1",
    value: "normal",
    price:"price"
  },
  {
    text: "狂暴模式",
    src: getImageUrl("/openBox/typeNone.png"),
    activeSrc: getImageUrl("openBox/type2.png"),
    id: "2",
    value: "turbo",
    price: "turbo_price",
  },
  {
    text: "升压模式",
    src: getImageUrl("/openBox/typeNone.png"),
    activeSrc: getImageUrl("openBox/type3.png"),
    id: "3",
    value: "fly",
    price: "fly_price",
  },
];
