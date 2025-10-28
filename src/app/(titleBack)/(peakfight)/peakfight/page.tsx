"use client";
import { useEffect } from "react";
import RoomTab from "../components/RoomTab";
import RoomList from "../components/RoomList";
import RoomListFooter from "../components/RoomListFooter";
import usePeakFightRoom from "../hooks/usePeakFightRoom";

const PeakFightPage = () => {
  const {
    data,
    isLoading,
    error,
    hasMore,
    handleScroll,
    resetData,
    state,
    setState,
    bet_kind,
    setBetKind,
  } = usePeakFightRoom();


  return (
    <>
      <RoomTab
        state={state}
        setState={setState}
        bet_kind={bet_kind}
        setBetKind={setBetKind}
      />
      <RoomList 
        data={data} 
        isLoading={isLoading} 
        hasMore={hasMore}
        handleScroll={handleScroll}
      />
      {/* 暂时保留RoomListFooter，但它可能不再需要了 */}
      <RoomListFooter page={{ currentPage: 1, page: 1, pageSize: 10 }} setPage={() => {}} />
    </>
  );
};
export default PeakFightPage;
