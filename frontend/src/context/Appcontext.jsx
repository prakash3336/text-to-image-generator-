import { createContext, useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export const AppContext = createContext();

const AppContextProvider=(props) => {
    const [user,setUser]=useState(false);
    const [showLogin,setShowLogin]=useState(false);
    const [token,setToken]=useState(localStorage.getItem('token'))
    const [credit,setCredit]=useState(false);
    const navigate=useNavigate();
    const backendUrl=import.meta.env.VITE_BACKEND_URL;
    const loadCreditsData=async() => {
        try{
             const {data} =await axios.get(backendUrl+'/api/users/credits',{headers: {token}})

             if(data.success)
            {
                setCredit(data.credits);
                setUser(data.user);
            }
             
        }
        catch(error)
        {
            console.log("Error in loadCreditsData:", error);
            toast.error("Failed to load credit data");
        }
    }


    const generateImage=async(prompt) => { 
        try{
            const {data} = await axios.post(backendUrl+'/api/image/generate-image',{prompt},{headers: {token}})
            if(data.success)
            {
                loadCreditsData();
                return data.resultImage;
            }
            else{
                toast.error(data.message || "Failed to generate image");
                 loadCreditsData();
                 if(data.creditBalance === 0)
                 {
                    navigate('/buy');
                 }
            }
        }
        catch(error)
        {
           toast.error(error.message || "Failed to generate image");
        }
    }


    const logout=() => {
        localStorage.removeItem('token');
        setToken('');
        setUser(false);
    }
    useEffect(() => {
        if(token)
        {
            loadCreditsData();
        }
    },[token])

    const value={
        user,setUser,showLogin,setShowLogin,backendUrl,token,setToken,credit,setCredit,loadCreditsData,logout,generateImage
    }



    return ( 
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}

export default AppContextProvider;