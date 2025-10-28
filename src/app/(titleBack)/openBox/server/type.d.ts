export interface OpenBoxListData {
  id: number;
  name: string;
  order: number;
  category: number;
  case: OpenBoxListCase[];
}

export interface OpenBoxMonitor {
  AncientCount: number;
  KnifeCount: number;
  LegendaryCount: number;
  MythicalCount: number;
  RareCount: number;
  StatTrakCount: number;
  case_number: string;
  online_number: number;
  users_number: number;
  case_records: OpenBoxCaseRecord[];
  online_number: number;
  users_number: number;
}
export interface OpenBoxCaseRecord {
  case: OpenBoxListCase;
  case_name: string;
  cost: number;
  create_time: string;
  id: number;
  limit: boolean;
  price: number;
  source: number;
  uid: string;
  update_time: string;
  item_info: OpenBoxItemInfo;
  user: OpenBoxUser;
}
export interface OpenBoxUser {
  uid: string;
  nick_name: string;
  profile: {
    avatar: string;
    headicon: string;
    id: number;
    nickname: string | null;
    tradeurl: string | null;
    user: number;
  };
}
export interface OpenBoxListCase {
  case_type: number;
  name: string;
  key: string;
  price: number;
  discount: number;
  cover: string;
  item?: string;
  order: number;
  tag?: string;
  tag_color?: string;
}

export interface BoxData {
  case_type_label: ReactNode;
  drops: BoxDrops[];
  color_chance: BoxColorChance[];
  case_type: number;
  cover: string;
  discount: number;
  item: null;
  key: string;
  name: string;
  order: number;
  price: number;
  fly_price: number;
  turbo_price: number;
  tag: null;
  tag_color: null;
}
export interface BoxColorChance {
  color: string;
  custom_rarity: string;
  drop_chance: number;
  fly_drop_chance: number;
  turbo_drop_chance: number;
}
export interface BoxDrops {
  item_info: BoxItemInfo;
  price: 1960.0;
  type: "ItemInfo";
  drop_chance: 0.01;
}
export interface BoxItemInfo {
  id: number;
  icon_url: string;
  rarity_color: string;
  name: string;
  market_name: string;
  market_hash_name: string;
  name_cn: null;
  market_name_cn: string;
  name_color: null;
  icon_url_large: null;
  rarity: string;
  quality: string;
  quality_color: string;
  type: string;
  weapon: string;
  exterior: string;
  update_time: string;
  custom_rarity: string;
}

export interface OpenBoxResult {
  count: number;
  key: string;
  try: boolean;
  kind: string;
}
export interface OpenBoxResponse {
  custom_rarity: string;
  exterior: string;
  icon_url: string;
  icon_url_large: null;
  id: number;
  item_type: string;
  market_hash_name: string;
  market_name: string;
  market_name_cn: string;
  name: string;
  name_cn: null;
  name_color: null;
  pid: string;
  price: number;
  quality: string;
  quality_color: string;
  rarity: string;
  rarity_color: string;
  type: string;
  uid: string;
  update_time: string;
  weapon: string;
}

export interface BreakItemRequest {
  uids: string[];
}
export interface BreakItemResponse {
  count: number;
  price: number;
  uids: string[];
}
export interface BoxRecentRequest {
  key: string;
  page: number;
  pageSize: number;
  custom_rarity: string;
}

export interface BoxRecentResponse {
  item_info: BoxItemInfo;
  id: number;
  price: number;
  source: number;
  update_time: string;
  user: OpenBoxUser;
}
