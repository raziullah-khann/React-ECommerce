import  { useState, useEffect } from "react";

//To check user is online or not
function useOnlineStatus() {
  const [onlineStatus, setOnlineStatus] = useState(true);

  useEffect(() => {
    //check online status
    addEventListener("online", () => {
        setOnlineStatus(true);
    });

    addEventListener("offline", () => {
        setOnlineStatus(false);
    })
  }, []); 

  //return boolean 
  return onlineStatus;
  
}

export default useOnlineStatus;
