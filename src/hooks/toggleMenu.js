import React, { useEffect, useRef } from 'react'

const toggleMenu = (menu) => {
    const toggleRef = useRef(null);

    useEffect(()=>{
      if(toggleRef.current){
        //toggleRef.current.scrollIntoView({behaviour:'smooth'});
      }
    },[menu])

    return {
        toggleRef
    }
}

export default toggleMenu;
