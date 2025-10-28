"use client";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { useUserHeight } from "../hooks/useUserHeight";
const HomeLayout = ({ children }: { children: React.ReactNode }) => {
  const { userHeight } = useUserHeight();
  return (
    <>
      <Header />
      <div className="w-full flex flex-col overflow-y-auto no-scrollbar" style={{ height: `calc(${userHeight}px - 7.5rem)` }}>{children}</div>
      <Footer />
    </>
  );
};

export default HomeLayout;
