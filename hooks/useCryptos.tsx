import { useQuery } from "@tanstack/react-query";
import { getCryptosRange, getTotalCryptos, saveCryptos, saveTotalCryptos } from "../lib/db";
import axios from "axios";
import { CryptosResponse, ResponseType } from "../type";

async function fetchCryptos(start: number, limit: number, isStaleCoins: boolean): Promise<CryptosResponse> {

  let localData = await getCryptosRange(start, limit);
  let totalData = await getTotalCryptos();
  // try to get data from indexdb
  if (!isStaleCoins && localData.length === limit && totalData !== null) {
    return {
      source: "indexeddb",
      payload: localData,
      totalCryptos: totalData
    };
  }

  let res = await axios.get<ResponseType>(`/api/cryptos?start=${start}&limit=${limit}`)
  let { data } = res
  await saveCryptos(data.payload);
  await saveTotalCryptos(data.totalCount);
  console.log("data.payload", data.payload);

  localData = await getCryptosRange(start, limit);
  totalData = await getTotalCryptos();

  return {
    source: "api",
    payload: localData,
    totalCryptos: totalData,
  };
}


export function useCryptos(start: number, limit: number, isStaleCoins: boolean) {

  return useQuery({
    queryKey: ["cryptos", start, limit],
    queryFn: () => fetchCryptos(start, limit, isStaleCoins),
    staleTime: 30_000,
    refetchInterval: 60_000,
    placeholderData: (prev) => prev,
  });
}
