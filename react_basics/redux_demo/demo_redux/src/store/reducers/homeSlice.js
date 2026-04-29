import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    name: "",
}

const homeSlice = createSlice({
    name: "home",
    initialState : initialState,
    reducers: {
        setName: (state, action) => {
            state.name = action.payload;
        }
    }
})
export const { setName } = homeSlice.actions;//to be used for dispatching the state
//step4
export default homeSlice.reducer;
//components -> state -> store