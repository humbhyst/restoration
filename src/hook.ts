import { useContext } from "react"
import StoreContext from "./store/mockData"


export const useStore = () => {
    const store = useContext(StoreContext)
    if(!store) throw new Error('useStore must be used within StoreProvider')
    return store
}