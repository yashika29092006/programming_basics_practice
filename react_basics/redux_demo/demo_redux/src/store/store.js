import { configureStore } from '@reduxjs/toolkit';
import homeReducers from './reducers/homeSlice';
import dashboardReducers from './reducers/dashboardSlice';
import productReducers from './reducers/productSlice';

const commonStore = configureStore({
    reducer: {
        homeReducers,
        dashboardReducers,
        productReducers,
    }
})

export default commonStore;


// comes from components to store