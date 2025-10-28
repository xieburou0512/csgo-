"use client";
import Footer from "../components/Footer";
import HeaderBack from "../components/HeaderBack";
import { usePathname } from "next/navigation";
import { titleMap } from "~/src/config";

const TitleBackLayout = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  let title: string | undefined = titleMap[pathname];

  if (!title) {
    for (const key in titleMap) {
      // Check if the key is a dynamic route
      if (key.includes("[")) {
        // Convert the dynamic route pattern to a regular expression
        const regex = new RegExp(`^${key.replace(/\[.*?\]/g, "[^/]+")}$`);
        if (regex.test(pathname)) {
          title = titleMap[key];
          break;
        }
      }
    }
  }

  return (
    <>
      <HeaderBack title={title || "返回"} />
      <div className="w-full flex flex-col h-[calc(var(--vh,1vh)*100-3.875rem)] overflow-y-auto no-scrollbar">
        <div className=" relative h-full">{children}</div>
      </div>
      <Footer />
    </>
  );
};

export default TitleBackLayout;
