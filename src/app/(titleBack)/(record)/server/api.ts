import dapi, { KYDapiList } from "~/src/service/dapi";
import { PageRequest, BalanceListResponse, RechargeListResponse, WithdrawListResponse } from "./type";
import api, { KYList } from "~/src/service";


export const serverBalanceList = async (body: PageRequest) =>
    api.get(`api/authentication/record/balance?page=${body.page}&pageSize=${body.pageSize}`).json<KYList<BalanceListResponse>>();
export const serverRechargeList = async (body: PageRequest) =>
    api.get(`api/charge/order/list?page=${body.page}&pageSize=${body.pageSize}`).json<KYList<RechargeListResponse>>();
export const serverWithdrawList = async (body: PageRequest) =>
    api.get(`api/withdraw/record/list?page=${body.page}&pageSize=${body.pageSize}`).json<KYList<WithdrawListResponse>>();
export const serverTransferList = async (body: PageRequest) =>
    dapi.get(`dapi/package/transfer/list?_page=${body.page}&_perpage=${body.pageSize}`).json<KYDapiList<any>>();
