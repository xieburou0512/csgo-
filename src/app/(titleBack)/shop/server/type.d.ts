export interface ShopItemType {
  create_time: string;
  dark_gold: boolean;
  enable: boolean;
  exterior: string;
  hot: boolean;
  id: number;
  price: number;
  rarity_cn: string;
  stock: number;
  uid: string;
  unlimited: boolean;
  update_time: string;
  item_info: ItemInfoType;
}
export interface ItemInfoType {
  custom_rarity: string;
  exterior: string;
  icon_url: string;
  icon_url_large: string;
  id: number;
  market_hash_name: string;
  market_name: string;
  market_name_cn: string;
  name: string;
  name_cn: string;
  name_color: string;
  quality: string;
  quality_color: string;
  rarity: string;
  rarity_color: string;
  type: string;
  update_time: string;
  weapon: string;
}
