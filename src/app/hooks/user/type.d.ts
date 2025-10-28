export interface User {
  phone: string;
  password: string;
  code: string;
}
export interface UserInfo {
  profile: {
    id: number;
    nickname: string | null;
    avatar: string;
    tradeurl: string | null;
    user: number;
    headicon: string;
    real_name: string;
    diamond: string;
  };
  asset: {
    id: number;
    market_balance: number;
    balance: number;
    total_charge_balance: number;
    auto_charge_limit: number;
    market_buy_total: number;
    user: number;
  };
  extra: {
    ban_roll_room: boolean;
  };
  nick_name: string;
  code: string | null;
  uid: string;
  id: number;
  phone: string | null;
  promotion_user: string | null;
  viplevel_border: string;
  viplevel_brand: string;
  viplevel_brand_border: string;
  viplevel_level: number;
  viplevel_level_current_charge: number;
  viplevel_level_max_amount: number;
  viplevel_level_min_amount: number;
}

export interface registerPost {
  phone: string;
  password: string;
  confirmPassword?: string;
  code: string;
  ref_code?: string;
}

export interface ShareCodeType {
  code: string;
  count: number;
  custom: boolean;
  id: number;
  level: number;
  profit: number;
  profit_rate: number;
  total_charge: number;
  total_profit: number;
  user: number;
}
