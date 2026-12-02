
import { legacy_createStore } from "redux";
import depenseReducer from "./reducer";

const store = legacy_createStore(depenseReducer);

export default store;
