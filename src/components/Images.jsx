import { useEffect } from "react"
import axios from "axios"
import { useSelector, useDispatch } from "react-redux"

// import { load_request_started,load_request_failed,load_request_success } from "../redux/actions/loadactions"
import {load_request} from "../redux/actions/loadactions"



const accessKey = import.meta.env.VITE_UNSPLASH_ACCESS_KEY
console.log("accessKey", accessKey)


const Images = ()=>{

    const {loading, data, error} =  useSelector(state => state.image)

    const dispatch = useDispatch()

    useEffect(()=>{
        apiCall()
    },[])


    // function apiCall(){
    //      dispatch(load_request_started())

    //      axios.get("https://api.unsplash.com/search/photos",{
    //         headers:{
    //             "Accept-Version": "v1",
    //             "Authorization": `Client-ID ${accessKey}`
    //         },
    //         params:{
    //             query: "dog"
    //         }
    //      })
    //      .then(res => {
    //          dispatch(load_request_success(res.data.results))
    //      })
    //      .catch(err => {
    //         console.log(err)
    //         dispatch(load_request_failed(err.res.data.message))
    //       })
    // }

    function apiCall(){
        dispatch(load_request())
    }





    return(
        <div> 
            <h1> Pics are comming...</h1>

            {
                data.length>0 && data.map(item => (
                    <div key={item.id}>
                           <img src={item.urls.small} alt={item.alt_description} />
                    </div>
                ))
            }



        </div>
    )
}

export default Images




// function hello(api_link, dispatch){
//     dispatch(load_request_started())

//          axios.get("https://api.unsplash.com/search/photos",{
//             headers:{
//                 "Accept-Version": "v1",
//                 "Authorization": `Client-ID ${accessKey}`
//             },
//             params:{
//                 query: "dog"
//             }
//          })
//          .then(res => {
//              dispatch(load_request_success(res.data.results))
//          })
//          .catch(err => {
//             console.log(err)
//             dispatch(load_request_failed(err.res.data.message))
//           })
// }