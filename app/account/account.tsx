"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { AiOutlineArrowRight } from "react-icons/ai";

interface accountShoes {

  id : string ,
  img : string , 
  title : string ,
  company : string ,
  category : string ,
  color : string ,
  prevPrice : number ,
  newPrice : number ,
  reviews : number ,
  starRating : number
}

interface user {

    name : string ,
    email : string
}

const Account = ({initialData , User} : {initialData : accountShoes[] , User : user}) => {

    const router = useRouter();

    const [shoes , setShoes] = useState<accountShoes[]>(initialData);

    const getShoes = async () : Promise<void> => {

        const req = await fetch('/api/account');

        const res = await req.json();

        if(res.success){

            setShoes(res.shoes);
        }
        else{

            alert(res.message);
        }
    }

    const deleteShoe = async (id : string) : Promise<void> => {

        const req = await fetch(`/api/account?id=${id}` , {

            method : "DELETE"
        });

        const res = await req.json();

        if(res.success){

            await getShoes();
        }
        else{

            if(res.Authorized === "unAuthorized"){

                router.replace('/loginPage');
                return ;
            }
            
            alert(res.message);
        }
    }

    return <div className="min-h-screen bg-gray-50">

        <header className="bg-white shadow-md py-4 px-6 flex items-center justify-between">

            <h1 className="text-2xl font-semibold text-gray-800">My Account</h1>
            <button onClick={() => router.push('/parentProject')} className="text-gray-600 hover:text-gray-800"><AiOutlineArrowRight size={24}/></button>

        </header>

        <div className="max-w-4xl mx-auto mt-6 p-6 bg-white rounded-xl shadow flex items-center space-x-6">

            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center text-3xl font-bold text-gray-500">{User.name[0].toUpperCase()}</div>

            <div>

                <h2 className="text-xl font-semibold">{User.name}</h2>
                <p className="text-gray-500">{User.email}</p>
                
            </div>

        </div>

        <div className="max-w-5xl mx-auto mt-6 flex justify-center">

            <button onClick={() => router.push("/account/addShoe")} className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600">Add Shoe</button>

        </div>

        <div className="max-w-5xl mx-auto mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

            {shoes.map(shoe => (

                <div key={shoe.id} className="bg-white rounded-xl shadow p-4 flex flex-col">
                    
                    <div className="w-full h-48 rounded-lg mb-4 flex items-center justify-center">

                        <img src={shoe.img} alt="Shoe Name" className="w-[65%] object-cover rounded-lg" />

                    </div>

                    <h3 className="font-semibold text-lg mb-1">{shoe.title}</h3>
                    <p className="text-gray-500 text-sm mb-1">{shoe.category}</p>
                    <p className="text-gray-500 text-sm mb-2">{shoe.color}</p>

                    <div className="flex gap-2 mb-4 items-center">
                        <del className="text-gray-400">${shoe.prevPrice}</del>
                        <span className="font-semibold">${shoe.newPrice}</span>
                    </div>

                    <div className="mt-auto flex justify-between">

                        <button onClick={() => deleteShoe(shoe.id)} className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600">Delete</button>
                        <button onClick={() => router.push(`/account/editShoe/${shoe.id}`)} className="px-3 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600">Update</button>

                    </div>

                </div>

            ))}
       
        </div>

    </div>
}

export default Account;