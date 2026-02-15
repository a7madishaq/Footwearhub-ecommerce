"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { AiOutlineArrowRight } from "react-icons/ai";

interface shoesCartSchema {

    user_id : string ,
    shoe_id : string ,
    id : string ,
    img : string , 
    title : string ,
    company : string ,
    category : string ,
    color : string ,
    prevPrice : number ,
    newPrice : number ,
    quantity : number
}

const Cart = ({shoesCart} : {shoesCart : shoesCartSchema[]}) => {
    
    const router = useRouter();
    const [shoesInCart , setShoesInCart] = useState<shoesCartSchema[]>(shoesCart);
    
    const getShoesFromCart = async () : Promise<void> => {

        const req = await fetch('/api/cart');

        const res = await req.json();

        if(res.success){

            setShoesInCart(res.shoes);
        }
        else{

            alert(res.message);
        }
    }
    
    const deleteShoeFromCart = async (id : string) : Promise<void> => {

        const req = await fetch(`/api/cart?id=${id}` , {

            method : "DELETE"
        });

        const res = await req.json();

        if(res.success){

            await getShoesFromCart();
        }
        else{

            alert(res.message);
        }
    }

    const addShoeToCart = async (id : string) : Promise<void> => {

        const req = await fetch(`/api/cart?id=${id}` , {

            method : "POST"
        });

        const res = await req.json();

        if(res.success){

            await getShoesFromCart();
        }
        else{

            alert(res.message);
        }
    }

    return <div className="min-h-screen bg-gray-50">
        
        <header className="bg-white shadow-md py-4 px-6 flex items-center justify-between">

            <h1 className="text-2xl font-semibold text-gray-800">My Cart</h1>
            <button onClick={() => router.push('/parentProject')} className="text-gray-600 hover:text-gray-800"><AiOutlineArrowRight size={24}/></button>

        </header>

        <div className="max-w-5xl mx-auto mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

            {shoesInCart.map((shoeCart) => (

                <div key={shoeCart.id} className="bg-white rounded-xl shadow hover:shadow-lg p-4 flex flex-col transition-shadow duration-200">
                
                    <div className="w-full h-48 rounded-lg mb-4 flex items-center justify-center">

                        <img src={shoeCart.img} alt="Shoe Name" className="w-[65%] object-cover rounded-lg"/>

                    </div>

                    <h3 className="font-semibold text-lg mb-1 text-gray-800">{shoeCart.title}</h3>
                    <p className="text-gray-500 text-sm mb-2 font-medium">Company : {shoeCart.company}</p>
                    <p className="text-gray-500 text-sm mb-1 capitalize">{shoeCart.category} • {shoeCart.color}</p>

                    <div className="flex gap-2 mb-4 items-center">

                        <del className="text-gray-400">${shoeCart.prevPrice}</del>
                        <span className="font-bold text-green-600">${shoeCart.newPrice}</span>

                    </div>

                    <div className="mt-auto flex justify-between items-center">

                        <button onClick={() => deleteShoeFromCart(shoeCart.id)} className="w-8 h-8 rounded-lg bg-gray-200 hover:bg-gray-300 transition-colors duration-200 text-xl">-</button>
                        <p className="font-semibold text-2xl">{shoeCart.quantity}</p>
                        <button onClick={() => addShoeToCart(shoeCart.id)} className="w-8 h-8 rounded-lg bg-gray-200 hover:bg-gray-300 transition-colors duration-200 text-xl">+</button>
                        
                    </div>

                </div>
            ))}
        
        </div>

    </div>
}

export default Cart;