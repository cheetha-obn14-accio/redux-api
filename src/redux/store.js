import { createStore, combineReducers } from "redux";
import loadReducer from "./reducers/loadReducer";

const rootReducer = combineReducers({
  image: loadReducer,
});

const store = createStore(rootReducer);

export default store
