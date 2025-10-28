"use client";

import { socket } from "@/service/socket";
import { useEffect, useState, useRef } from "react";
import { useSWRConfig } from "swr";
import { RoomDetailType } from "./server/type";
import useRoomDetail from "./hooks/useRoomDetail";

const PeakFightLayout = ({ children }: { children: React.ReactNode }) => {
  const { mutate } = useSWRConfig();
  const { data: roomDetail } = useRoomDetail();
  const roomDetailRef = useRef(roomDetail);

  useEffect(() => {
    roomDetailRef.current = roomDetail;
  }, [roomDetail]);

  useEffect(() => {
    const handleMessage = (data: any) => {
      let msg = data;
      switch (msg[0]) {
        case "boxroomdetail":
          let shortId: string | undefined;

          // 根据收到的不同消息格式，尝试提取房间的 short_id
          if (
            typeof msg[1] === "object" &&
            msg[1] !== null &&
            msg[1].short_id
          ) {
            // 格式: ["boxroomdetail", { short_id: "..." ... }]
            shortId = msg[1].short_id;
          } else if (msg[1] === "round" && typeof msg[4] === "string") {
            // 格式: ["boxroomdetail", "round", [...], "...", "short_id_here"]
            if (
              roomDetailRef.current?.round_count &&
              msg[2][0].open_items.length === roomDetailRef.current.round_count
            ) {
              shortId = msg[4];
              roomDetailRef.current = undefined;
            }
          }
          if (shortId) {
            const key = `api/box/room/detail?short_id=${shortId}`;
            mutate(key);
          }
          break;
        case "boxroom":
          mutate(
            (key) =>
              typeof key === "string" && key.startsWith("api/box/room/list"),
            undefined,
            { revalidate: true }
          );
          break;
      }
    };

    socket.connect();

    // 添加事件监听器
    socket.on("message", handleMessage);

    return () => {
      // 移除事件监听器
      socket.off("message", handleMessage);
      socket.disconnect();
    };
  }, [mutate]);
  return (
    <div className="flex flex-col h-[calc(var(--vh,1vh)*100-3.875rem)] text-white">
      <div className="flex-1">{children}</div>
    </div>
  );
};
export default PeakFightLayout;
