export interface PageRequest {
  page: number;
  pageSize: number;
}

export interface BalanceListResponse {
  balance_after: number;
  balance_before: number;
  balance_changed: number;
  create_time: string;
  id: number;
  reason: string;
  uid: string;
  update_time: string;
  user: number;
}

export interface RechargeListResponse {
  amount: number;
  clientIp: string;
  client_type: number;
  create_time: string;
  id: number;
  origin: number;
  out_trade_no: string;
  pay_amount: number;
  pay_time: string | null;
  pay_type: number;
  pay_url: string;
  qr_code: string | null;
  real: boolean;
  state: number;
  uid: string;
  update_time: string;
}
export interface WithdrawListResponse {
  accept_time: null;
  amount: number;
  assetid: null;
  cancel_able: boolean;
  create_time: string;
  id: number;
  out_trade_no: string;
  package: number;
  state: number;
  trade_no: string | null;
  trade_url: string;
  uid: string;
  update_time: string;
  zbt_orderid: string | null;
  zbt_state: number;
  item_info: {
    custom_rarity: null;
    exterior: "WearCategory4";
    icon_url: "https://img.zbt.com/e/steam/item/730/R2FsaWwgQVIgfCBDb2xkIEZ1c2lvbiAoQmF0dGxlLVNjYXJyZWQp.png";
    icon_url_large: null;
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
  };
}
