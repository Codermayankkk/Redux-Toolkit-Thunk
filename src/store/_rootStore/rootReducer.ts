import { combineReducers } from "@reduxjs/toolkit";
import commentsSlices from "../slices/commentsSlices";

const rootReducer = combineReducers({
    commentsSlices: commentsSlices,
});

export default rootReducer;