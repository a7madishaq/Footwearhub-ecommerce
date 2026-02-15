"use client";

import { AiOutlineArrowRight } from "react-icons/ai";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface shoe {

    id : string ,
    img : string , 
    title : string ,
    category : string ,
    color : string ,
    prevPrice : number ,
    newPrice : number ,
}

const Update = ({Shoe} : {Shoe : shoe}) => {

    const router = useRouter();

    const [img , setImg] = useState<string>(Shoe.img);
    const [title , setTitle] = useState<string>(Shoe.title);
    const [category , setCategory] = useState<string>(Shoe.category);
    const [color , setColor] = useState<string>(Shoe.color);
    const [prevPrice , setPrevPrice] = useState<number>(Shoe.prevPrice);
    const [newPrice , setNewPrice] = useState<number>(Shoe.newPrice);

    const editShoe = async (id : string) : Promise<void> => {

        const req = await fetch(`/api/account?id=${id}` , {

            method : "PUT" ,
            headers : {'Content-Type' : 'application/json'} ,
            body : JSON.stringify({img , title , category , color , prevPrice , newPrice})
        });

        const res = await req.json();

        if(res.success){

            router.push('/account');
        }
        else{

            if(res.Authorized === "unAuthorized"){

                router.replace('/loginPage');
                return ;
            }
            
            alert(res.message);
        }
    }

    return <div className="min-h-screen bg-gray-50 p-6">

        <header className="bg-white shadow-md py-4 px-6 flex items-center justify-between">
        
            <h1 className="text-2xl font-semibold text-gray-800">Update Shoe</h1>
            <button onClick={() => router.push('/account')} className="text-gray-600 hover:text-gray-800"><AiOutlineArrowRight size={24}/></button>
            
        </header>

        <div className="max-w-3xl mx-auto mt-8 bg-white p-6 rounded-xl shadow space-y-4">
                
            <div className="w-full h-64 rounded-lg flex items-center justify-center mb-4">

                <img src={img} alt={title} className="w-[30%] object-cover rounded-lg" />

            </div>

            <div className="space-y-4">

                <div>

                    <label className="block text-gray-700 mb-1">Title</label>
                    <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"/>

                </div>

                <div>

                    <label className="block text-gray-700 mb-1">Category</label>
                    <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"/>
                            
                </div>

                <div>

                    <label className="block text-gray-700 mb-1">Color</label>
                    <input type="text" value={color} onChange={(e) => setColor(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"/>
                            
                </div>

                <div className="flex gap-4">

                    <div className="flex-1">

                        <label className="block text-gray-700 mb-1">Previous Price</label>
                        <input type="text" value={prevPrice} onChange={(e) => setPrevPrice(Number(e.target.value))} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"/>

                    </div>
                        
                    <div className="flex-1">

                        <label className="block text-gray-700 mb-1">New Price</label>
                        <input type="text" value={newPrice} onChange={(e) => setNewPrice(Number(e.target.value))} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"/>
                        
                    </div>

                </div>

                <div>

                    <label className="block text-gray-700 mb-1">Image URL</label>
                    <input type="text" value={img} onChange={(e) => setImg(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"/>

                </div>

            </div>

    
            <div className="mt-6 flex justify-end">

                <button onClick={() => editShoe(Shoe.id)} className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">Save Changes</button>

            </div>

        </div>

    </div>
};

export default Update;
