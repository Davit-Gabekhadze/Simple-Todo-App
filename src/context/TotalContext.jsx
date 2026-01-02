import { createContext,useState } from "react";

export const TotalContext = createContext(null);

export function TotalProvider(props){
    const [total,setTotal] = useState(0);

    return(
        <TotalContext.Provider  value={{total: total,setTotal:setTotal}}>
             {props.children}
        </TotalContext.Provider>
    )
}