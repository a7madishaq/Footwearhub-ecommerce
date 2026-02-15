"use client";

import { AiOutlineArrowRight } from "react-icons/ai";
import { useState } from "react";
import { useRouter } from "next/navigation";

const Add = () => {

    const router = useRouter();

    const [img, setImg] = useState<string>("");
    const [title, setTitle] = useState<string>("");
    const [company, setCompany] = useState<string>("");
    const [category, setCategory] = useState<string>("");
    const [color, setColor] = useState<string>("");
    const [prevPrice, setPrevPrice] = useState<number>(0);
    const [newPrice, setNewPrice] = useState<number>(0);
    const [starRating, setStarRating] = useState<number>(0);
    const [reviews, setReviews] = useState<number>(0);

    const addShoe = async () : Promise<void> => {

        const req = await fetch('/api/account' , {

            method : "POST" ,
            headers : {'Content-Type' : 'application/json'} ,
            body : JSON.stringify({img , title , company , category , color , prevPrice , newPrice , starRating , reviews})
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

        <header className="bg-white shadow-md py-4 px-6 mb-6 flex justify-between">

            <h1 className="text-2xl font-semibold text-gray-800">Add New Shoe</h1>
            <button onClick={() => router.push('/account')} className="text-gray-600 hover:text-gray-800"><AiOutlineArrowRight size={24}/></button>

        </header>

        <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow space-y-4">

            <div>

                <label className="block text-gray-700 mb-1">Image URL</label>
                <input type="text" value={img} onChange={e => setImg(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"/>

            </div>

            <div>

                <label className="block text-gray-700 mb-1">Title</label>
                <input type="text" value={title} onChange={e => setTitle(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"/>

            </div>

            <div>

                <label className="block text-gray-700 mb-1">Company</label>
                <input type="text" value={company} onChange={e => setCompany(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"/>

            </div>

            <div>

                <label className="block text-gray-700 mb-1">Category</label>
                <input type="text" value={category} onChange={e => setCategory(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"/>

            </div>

            <div className="flex gap-4">

                <div className="flex-1">

                    <label className="block text-gray-700 mb-1">Previous Price</label>
                    <input type="number" value={prevPrice} onChange={e => setPrevPrice(Number(e.target.value))} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"/>

                </div>

                <div className="flex-1">

                    <label className="block text-gray-700 mb-1">New Price</label>
                    <input type="number" value={newPrice} onChange={e => setNewPrice(Number(e.target.value))} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"/>

                </div>

            </div>

            <div>

                <label className="block text-gray-700 mb-1">Color</label>
                <input type="text" value={color} onChange={e => setColor(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"/>
                
            </div>

            <div className="flex gap-4">

                <div className="flex-1">

                    <label className="block text-gray-700 mb-1">Star Rating</label>
                    <input type="number" min={0} max={5} value={starRating} onChange={e => setStarRating(Number(e.target.value))} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"/>

                </div>

                <div className="flex-1">

                    <label className="block text-gray-700 mb-1">Reviews</label>
                    <input type="number" value={reviews} onChange={e => setReviews(Number(e.target.value))} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"/>

                </div>

            </div>

            <div className="flex justify-end mt-4">

                <button onClick={addShoe} className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600">Add Shoe</button>

            </div>

        </div>

    </div>
}

export default Add;
