"use client";

import { AnimatePresence } from "framer-motion";
import NiceModal from "@ebay/nice-modal-react";
import { HeroUIProvider } from "@heroui/system";
import { SWRConfig } from "swr";
import { useEffect } from "react";
import { checkAndStoreInviteCode } from "~/src/utils/inviteCode";

type Props = {
  children: React.ReactNode;
};

const Provider = ({ children }: Props) => {
  // 🎯 自动检查和存储邀请码
  useEffect(() => {
    checkAndStoreInviteCode();
  }, []);

  return (
    <>
      <SWRConfig value={{ errorRetryCount: 0 }}>
        <HeroUIProvider >
          <NiceModal.Provider>
            <AnimatePresence mode="wait">{children}</AnimatePresence>
          </NiceModal.Provider>
        </HeroUIProvider>
      </SWRConfig>
    </>
  );
};

export default Provider;
