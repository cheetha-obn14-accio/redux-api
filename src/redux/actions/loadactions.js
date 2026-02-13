import { LOAD_REQUEST_FAILED,LOAD_REQUEST_STARTED,LOAD_REQUEST_SUCCESS } from "./actionTypes";

import axios from "axios";

const accessKey = import.meta.env.VITE_UNSPLASH_ACCESS_KEY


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



// prxoy action creator: 

export function load_request(dispatch){
   return(   
    (dispatch)=>{
        dispatch(load_request_started())

         axios.get("https://api.unsplash.com/search/photos",{
            headers:{
                "Accept-Version": "v1",
                "Authorization": `Client-ID ${accessKey}`
            },
            params:{
                query: "dog"
            }
         })
         .then(res => {
             dispatch(load_request_success(res.data.results))
         })
         .catch(err => {
            console.log(err)
            dispatch(load_request_failed(err.res.data.message))
          })
    }
)
}
