import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { base_url, endpoints } from "../constants";
import { AxiosService } from "../service";

interface CommentThunkArgs {
  payload: any;
  callback?: (status: number, response: any) => void;
}

const initialState = {
    loading: false,
    status: "",
    message: "",
    data: [],
}

export const commentsSlice = createSlice({
    name: "comments",
    initialState,
    reducers: {
        commentReset: () => {
            return initialState;
        }
    },
    extraReducers: (builder) => {
        builder?.addCase(commentThunk?.pending, (state) => {
            state.loading=true
        })?.addCase(commentThunk?.fulfilled, (state:any, action:any) => {
            state.loading=false,
            state.status=action?.payload?.status,
            state.data=action?.payload?.data
            // state.message="Successfull"
        })?.addCase(commentThunk?.rejected, (state:any, action:any) => {
            state.loading=false,
            state.status=action?.payload?.status,
            state.data=[]
            // state.message="Error"
        })
    }
});

export default commentsSlice.reducer;

export const commentThunk = createAsyncThunk("comment/get", async({payload, callback}:CommentThunkArgs, thunkAPI) => {
    try{
        const response = await AxiosService({
        method: "get",
        base_url: base_url,
        endPoint: endpoints?.comments,
        payload: payload,
        isAuth: false,
        });
        if(callback){
            callback(
                response?.status,
                response?.data
                //response?.message
            )
        }
        return response?.data;
    }catch(error:any){
         return thunkAPI.rejectWithValue(error?.response?.data || error?.message);
        // console.log(error);
    }
});