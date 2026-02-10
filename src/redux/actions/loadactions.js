import { LOAD_REQUEST_FAILED,LOAD_REQUEST_STARTED,LOAD_REQUEST_SUCCESS } from "./actionTypes";



export function load_request_started(){

    return({
        type: LOAD_REQUEST_STARTED
    }
    )
}

export function load_request_success(data){

    return({
        type: LOAD_REQUEST_SUCCESS,
        payload: data
    }
    )
}

export function load_request_failed(errMessage){

    return({
        type: LOAD_REQUEST_FAILED,
        payload: errMessage
    }
    )
}