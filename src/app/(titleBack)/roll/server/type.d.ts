export type RollRoomItemType = {
  begin_ts: string;
  begin_ts_val: number;
  charge_begin_time: null | string;
  charge_end_time: null | string;
  charge_limit: number;
  due_ts: string;
  due_ts_val: number;
  fee: number;
  has_password: boolean;
  id: number;
  items_count: number;
  joiners_count: number;
  name: string;
  official: number;
  state: number;
  total_amount: number;
  type: number;
  uid: string;
  items_preview: ItemPreviewType[];
  user: any;
  desc: string;
  is_joiner: boolean;
};

export interface ItemPreviewType {
  balance: number;
  bet: null;
  create_time: string;
  id: number;
  item_type: number;
  package: null | PackageType;
  price: null | number;
  room: number;
  uid: string;
  update_time: string;
}

export interface PackageType {
  item_info: ItemInfoType;
  amount: number;
  market_name_cn: string;
  price: number;
}

export interface ItemInfoType {
  custom_rarity: string;
  exterior: string;
  icon_url: string;
  icon_url_large: null;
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
export interface RollUserType {
  balance: number;
  create_time: string;
  id: number;
  items_preview: ItemPreviewType[];
  room: number;
  uid: string;
  update_time: string;
  victory: boolean;
  win_amount: number;
  win_items: WinItemType[];
  win_items_count: number;
  user: UserType;
}
export interface WinItemType {
  id: number;
  uid: string;
  create_time: string;
  update_time: string;
  price: number;
  balance: number;
  item_type: number;
  room: number;
  bet: number;
  package: {
    id: number;
    market_name_cn: string;
    market_name: string;
    icon_url: string;
    price: number;
    part: number;
    amount: number;
    rarity_color: string;
    item_info: {
      id: number;
      market_hash_name: string;
      market_name: string;
      market_name_cn: string;
      icon_url: string;
      rarity_color: string;
      custom_rarity: string ;
    };
  };
}
export interface UserType {
  code: null;
  date_joined: string;
  email: null;
  groups: [];
  id: number;
  is_active: boolean;
  is_staff: boolean;
  is_superuser: boolean;
  last_login: string;
  nick_name: string;
  phone: string;
  profile: ProfileType;
  uid: string;
  username: string;
}
export interface ProfileType {
  avatar: string;
  diamond: string;
  headicon: string;
  id: number;
  idcard: string;
  is_real_validate: boolean;
  nickname: string | null;
  real_name: string;
  tradeurl: string | null;
  user: number;
}
