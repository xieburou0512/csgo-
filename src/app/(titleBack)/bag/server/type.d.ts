export interface BagListResponse {
  amount: number;
  case_cover: string;
  case_name: string;
  create_time: string;
  id: number;
  market_name_cn: string;
  price: number;
  source: number;
  state: number;
  uid: string;
  update_time: string;
  user: number;
  item_info: ItemInfo;
}
export interface ItemInfo {
  custom_rarity: string;
  exterior: string;
  icon_url: string;
  icon_url_large: string;
  id: number;
  market_hash_name: string;
  market_name: string;
  market_name_cn: string;
  name: string;
  name_cn: null;
  name_color: null;
  quality: string;
  quality_color: string;
  rarity: string;
  rarity_color: string;
  type: string;
  update_time: string;
  weapon: string;
}

export interface BagListRequest {
  uids: string[];
  tradeurl:string
}
export interface BagPageRequest {
  page: number;
  pageSize: number;
  all:0|1;
  order:string
}
export interface GiftRequest {
  uid: string;
  dest_userid: string;
}
