"use client";

import {
  AiOutlineHeart,
  AiOutlineShoppingCart,
  AiOutlineUser,
} from "react-icons/ai";
import { motion } from "framer-motion";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface SearchProps {

    setSearch : (search : string) => void;
}

export const Search = ({setSearch} : SearchProps) => {

    const router = useRouter();
    const[openAccount , setOpenAccount] = useState<boolean>(false);
  
    const handleChange = (e : React.ChangeEvent<HTMLInputElement>) => {
        
        setSearch(e.target.value);
    }

    const logout = async () : Promise<void> => {

        const req = await fetch('/api/logout' , {

            method : "POST" ,
        });

        const res = await req.json();

        if(res.success){

            router.replace('/loginPage');
        }
        else{

            alert(res.message);
        }
    }

    return <div className='sea-c1'>

        <div className='sea-main1'>

            <div className='sea-left1'>

                <input type="text" placeholder='Search' onChange={handleChange} className="sea-search"/>

            </div>

            <div className='sea-right1'>

                <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => router.push('/cart')}><AiOutlineShoppingCart style={{fontSize : '25px'}}/></motion.button>
                <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => setOpenAccount(!openAccount)}><AiOutlineUser style={{fontSize : '25px'}}/></motion.button>
                {
                    openAccount && 

                    <motion.div initial={{opacity : 0 , y : -17}} animate={{opacity : 1 , y : 0}} transition={{duration : 0.2}} style={{position : "absolute" , top : "8vh" , right : '0px' , width : "150px" , borderTopLeftRadius : "10px" , borderBottomLeftRadius : "10px" , boxShadow: "0 4px 12px rgba(0,0,0,0.15)"}}>
                        <motion.button onClick={() => router.push('/account')} whileHover={{background : "#f2f2f2"}} whileTap={{ scale: 0.9 }} style={{width : "100%" , padding : '10px' , textAlign : "left" , borderTopLeftRadius : "10px"}}>Account</motion.button>
                        <motion.button onClick={logout} whileHover={{background : "#f2f2f2"}} whileTap={{ scale: 0.9 }} style={{width : "100%" , padding : '10px' , textAlign : "left" , borderBottomLeftRadius : "10px"}}>Log out</motion.button>
                    </motion.div>
                }

            </div>

        </div>


    </div>
}