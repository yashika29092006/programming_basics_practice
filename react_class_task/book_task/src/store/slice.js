import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    username: "",
    password: "",
    email: "",
};

const userSlice = createSlice({
    name: "AUTH",
    initialState: initialState,
    reducers: {
        setUsername: (state, action) => {         
            state.username = action.payload
        },
        setPassword: (state, action) => {
            state.password = action.payload
        },
        setEmail: (state, action) => {
            state.email = action.payload
        
        },
    }
    });

export const { setUsername, setPassword, setEmail } = userSlice.actions;
