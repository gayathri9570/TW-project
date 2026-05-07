import React from "react";
import {inc,dec} from "./CounterReducer"
import { useDispatch,useSelector } from "react-redux";
function Counter(){
    var { count } = useSelector((state) => state.counterR);
    const dispatch = useDispatch()
    return(
        <div className="myclass">
            <h1>Count:{count}</h1>
            <button onClick={(dispatch(inc()))}>Increment</button>
            <button onClick={(dispatch(dec()))}>Decrement</button>
        </div>
    )
}
export default Counter;