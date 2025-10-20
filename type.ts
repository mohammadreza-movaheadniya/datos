export interface coinDataType {
  cmcRank: number,
  name: string,
  symbol: string,
  price: number
}
export interface totalCoinDataType {
  id: string;
  value: number;
}

export interface CryptosResponse {
  source: "indexeddb" | "api";
  payload: coinDataType[];
  totalCryptos?: number;
}

export interface ResponseType {
  timestamp: string,
  totalCount: number,
  payload: coinDataType[]
}

export interface CryptosStoreType {
  isStaleCoins: boolean
  changeStaleStatus: (stealStatus: boolean) => void
}
export interface PaginationProps {
  totalPages: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}