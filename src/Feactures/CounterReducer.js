import { createSlice } from "@reduxjs/toolkit";

// state
const initialState = {
   count:0
};
//logic
 export const counterSlice = createSlice({
    name :"cntSlice",
    initialState,
    reducers:{
        inc:(state)=>{
            state.count++     
        },
        dec:(state)=>{
            state.count--
        },
        reset:(state)=>{
            state.count=0
        }
    }
 })
 export const {inc,dec} = counterSlice.actions;
 const CounterReducer = counterSlice.reducer;
 export default CounterReducer;