export interface RoomItemType {
  bets: BetItemType[];
  rounds: RoundItemType[];
  create_time: string;
  joiner_count: number;
  max_joiner: number;
  price: number;
  short_id: string;
  state: number;
  uid: string;
  bet_kind: number;
  kind: string;
}
export interface RoomCreateType {
  rid: string;
  room: string;
}
export interface BetItemType {
  open_items: OpenItemType[];
  user: OpenBoxUser;
  win_items: WinItemType[];
  create_time: string;
  id: number;
  open_amount: number;
  room: number;
  uid: string;
  update_time: string;
  victory: boolean;
  win_amount: number;
  win_items_count: number;
  kind: number;
  headicon: string;
}
export interface OpenItemType {
  item_info: OpenBoxItemInfo[];
  price: number;
  room: number;
  round: number;
  uid: string;
  update_time: string;
  winner: number;
  bet: number;
  create_time: string;
  id: number;
  turbo_price: number;
  fly_price: number;
}
export interface WinItemType {
  bet: number;
  create_time: string;
  id: number;
  item_info: OpenBoxItemInfo[];
  price: number;
  room: number;
  round: number;
  uid: string;
  update_time: string;
  winner: number;
}
export interface RoundItemType {
  create_time: string;
  id: number;
  opened: boolean;
  room: number;
  uid: string;
  update_time: string;
  case: CaseItemType;
}
export interface CaseItemType {
  drops: BoxRecentResponse[];
  cover: string;
  item: null;
  key: string;
  name: string;
  price: number;
  turbo_price: number;
  fly_price: number;
}

export interface TypeItemType {
  category: number;
  id: number;
  name: string;
  order: number;
}
export interface BoxItemType {
  name: string;
  key: string;
  price: number;
  turbo_price: number;
  fly_price: number;
  discount: number;

  cover: string;
  item: string;
}

export interface RoomDetailType {
  bet_group: string;
  bet_group_kind: number;
  bet_kind: number;
  create_time: string;
  id: number;
  joiner_count: number;
  max_joiner: number;
  price: number;
  private: number;
  round_count: number;
  round_count_current: number;
  short_id: string;
  state: number;
  uid: string;
  update_time: string;
  rounds: RoundItemType[];
  bets: BetItemType[];
  kind: number;
}
