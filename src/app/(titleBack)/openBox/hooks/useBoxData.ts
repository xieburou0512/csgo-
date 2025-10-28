import { useParams } from "next/navigation";
import { serverBoxDetail } from "../server/api";
import { BoxData } from "../server/type";
import useSWR from "swr";

const useBoxData = ({ boxkeys }: { boxkeys?: string }) => {
  const { id } = useParams();
  const boxkey = id ? id : boxkeys;
  const fetcher = async (): Promise<BoxData | null> => {
    try {
      const res = await serverBoxDetail(boxkey as string);
      if (res.code === 0 && res.body) {
        return res.body;
      }
      throw new Error(res.message || "Failed to fetch user info");
    } catch (error) {
      throw error;
    }
  };

  const {
    isLoading,
    mutate,
    data: boxData,
  } = useSWR(boxkey ? `/api/box/box/detail?key=${boxkey}` : null, fetcher, {
    revalidateOnFocus: false,
    shouldRetryOnError: false,
    onSuccess: (data) => {},
  });
  return {
    boxData,
    isLoading,
    mutate,
    key: boxkey,
  };
};
export default useBoxData;
