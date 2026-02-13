import { createStore, combineReducers, applyMiddleware } from "redux";
import loadReducer from "./reducers/loadReducer";
import { thunk } from "redux-thunk";

const rootReducer = combineReducers({
  image: loadReducer,
});

const store = createStore(rootReducer, applyMiddleware(thunk));

export default store


// function thunk(callback){
//   calkback(store.dispatch)
// }