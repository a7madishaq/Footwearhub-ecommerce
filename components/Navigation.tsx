"use client";
import { motion } from "framer-motion";
import { useState } from "react";

interface NavigationProps {

    setTypeOfShoes : (type : string) => void;
}

export const Navigation = ({setTypeOfShoes} : NavigationProps) => {

    const [active , setActive] = useState<string>('All');

    const handleChange = (e : React.MouseEvent<HTMLButtonElement>) => {

        setTypeOfShoes(e.currentTarget.value);
        setActive(e.currentTarget.value);
    }

    return <div className='nav-c2'>

        <div className='nav-main2'>

            <div>

                <h2 className="text-2xl font-semibold">Recommended</h2>

            </div>

            <div className="nav-forNav">

                <motion.button whileHover={{scale: 1.05}} value='All' onClick={handleChange} className={`text-[0.9rem] px-[15px] py-[7px] rounded-[5px] ${active === "All" ? "border border-black/20 bg-black/20" : "border border-black/10 text-black/70 bg-black/10"}`}>All Products</motion.button>
                <motion.button whileHover={{scale: 1.05}} value='Nike' onClick={handleChange} className={`text-[0.9rem] px-[15px] py-[7px] rounded-[5px] ${active === "Nike" ? "border border-black/20 bg-black/20" : "border border-black/10 text-black/70 bg-black/10"}`}>Nike</motion.button>
                <motion.button whileHover={{scale: 1.05}} value='Adidas' onClick={handleChange} className={`text-[0.9rem] px-[15px] py-[7px] rounded-[5px] ${active === "Adidas" ? "border border-black/20 bg-black/20" : "border border-black/10 text-black/70 bg-black/10"}`}>Adidas</motion.button>
                <motion.button whileHover={{scale: 1.05}} value='Puma' onClick={handleChange} className={`text-[0.9rem] px-[15px] py-[7px] rounded-[5px] ${active === "Puma" ? "border border-black/20 bg-black/20" : "border border-black/10 text-black/70 bg-black/10"}`}>Puma</motion.button>
                <motion.button whileHover={{scale: 1.05}} value='Vans' onClick={handleChange} className={`text-[0.9rem] px-[15px] py-[7px] rounded-[5px] ${active === "Vans" ? "border border-black/20 bg-black/20" : "border border-black/10 text-black/70 bg-black/10"}`}>Vans</motion.button>
            </div>

        </div>

    </div>
}