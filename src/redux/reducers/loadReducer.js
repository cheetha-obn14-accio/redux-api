import {
  LOAD_REQUEST_STARTED,
  LOAD_REQUEST_SUCCESS,
  LOAD_REQUEST_FAILED,
} from "../actions/actionTypes";

const intialState = {
  loading: false,
  data: [],
  error: "",
};

function loadReducer(state = intialState, action) {
  switch (action.type) {
    case LOAD_REQUEST_STARTED:
      return { ...state, loading: true };

    case LOAD_REQUEST_SUCCESS:
      return { ...state, loading: false, data: action.payload, error: "" };

    case LOAD_REQUEST_FAILED:
      return { ...state, loading: false, data: [], error: action.payload };

    default:
      return state;
  }
}

export default loadReducer
