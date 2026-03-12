import commonAPI from "./commonApi";
import serverUrl from "./serverUrl";

// addUserApi-post 
export const addUserApi=async(details)=>{
    return await commonAPI('POST',`${serverUrl}/bookings`,details)
}

// getUserApi-post 
export const getUserApi=async(id)=>{
    return await commonAPI('GET',`${serverUrl}/bookings/${id}`,{})
}
