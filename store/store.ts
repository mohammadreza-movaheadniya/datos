import { create } from "zustand"
import { CryptosStoreType } from "../type"


const useCryptosStore = create<CryptosStoreType>()((set) => ({
    isStaleCoins: false,
    changeStaleStatus: (stealStatus) => set({ isStaleCoins: stealStatus }),
}))

export default useCryptosStore 