import { useContext } from "react";
import { useState } from "react";
import { createContext } from "react";

const Context = createContext()

export const OrderContextProvider = ({ children }) => {
    const [selectedDropData, setSelectedDropData] = useState({
        country: null,
        city: null,
        neighbour: null,
        product: null
    });
    return <Context.Provider value={{ selectedDropData, setSelectedDropData }}>
        {children}
    </Context.Provider>
};

export const useDropData = () => useContext(Context);