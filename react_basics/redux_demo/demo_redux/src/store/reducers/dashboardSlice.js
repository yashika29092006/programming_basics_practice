//step 1
import { createSlice } from '@reduxjs/toolkit';

//step 2 declare a initialState for a slice
const initialState = {
    profile: "",//user( (or) manager
    numberOfCustomers: 0,
};

const dashboardSlice = createSlice({
    name: "dashboard",
    initialState: initialState,
    reducers: {
        setProfile: (state, action) => {
            state.profile = action.payload;
        },
        setnumberOfCustomers: (state, action) => {
            state.numberOfCustomers = action.payload;
        }
    }
    
})

export const { setProfile, setnumberOfCustomers } = dashboardSlice.actions;

export default dashboardSlice.reducer;