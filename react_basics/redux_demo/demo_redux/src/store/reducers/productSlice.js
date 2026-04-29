import { createSlice , createAsyncThunk} from "@reduxjs/toolkit";
import myAPI from "../../api";

//def promise_methods(promise){
// print(promise)
// output will be[rejected , pending ,fullfilled ]
//}

//createAsyncThunk is used for api call

const initialState = {
    products: [],
    isLoading: false,//true or false, to handle the status of API call wheather it is completed or not
    error: null,//to handle the API err response
    
};

const getAllProducts = createAsyncThunk("api/products", async () => {
    try {
        //handle the API call for get all products 
        const res = await myAPI.getAllProducts();
        return res;
    } catch (err) {
        console.log("error",err)
    }
});

const productSlice = createSlice({
    name: "pages/products",
    initialState: initialState,
    reducers: {},
    extraReducers: (builder) => {
        // rejected
        builder.addCase(getAllProducts.rejected, (state, action) => {
            state.err = action.payload;
            state.isLoading = false;
        });
        //pending
        builder.addCase(getAllProducts.pending, (state) => {
            state.isLoading = true;
        });
        //fullfilled
        builder.addCase(getAllProducts.fulfilled, (state, action) => {
            state.products = action.payload;
            state.error = null;
            state.isLoading = false;
            })
     },
    
})

export default productSlice.reducer;

