"use client";

import { motion } from "framer-motion";
import { User, Mail, Lock, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const Login= () => {

  const router = useRouter();
  const [email , setEmail] = useState<string>("");
  const [password , setPassword] = useState<string>("");

  const getUser = async () : Promise<void> => {

    const req = await fetch("/api/login" , {

      method : "POST" ,
      headers : {"Content-Type" : "application/json"} ,
      body : JSON.stringify({email , password})
    });

    const res = await req.json();

    if(res.success){

      router.push("/parentProject");
    }
    else{

      alert(res.message);
    }
  }

  return <div className="min-h-screen grid grid-cols-[30%_70%]">

    <div className="hidden md:flex flex-col justify-center items-center bg-gradient-to-br from-neutral-900 to-black text-white p-10">

      <ShoppingBag size={48} className="mb-6"/>
      <h1 className="text-4xl font-bold mb-4">Sneaker Shop</h1>
      <p className="text-neutral-300 text-center max-w-sm">Discover premium sneakers from top brands. Style. Comfort. Confidence.</p>

    </div> 

    <div className="flex items-center justify-center bg-neutral-50">

      <motion.div initial={{opacity : 0 , x : 40}} animate={{opacity : 1 , x : 0}} transition={{duration : 0.6}} className="w-full max-w-md bg-white rounded-2xl p-8 shadow-lg">

        <h2 className="text-2xl font-semibold mb-1">Welcome back</h2>
        <p className="text-sm text-neutral-500 mb-6">Login to your account</p>

        <div className="space-y-4">

          <div className="relative">

            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={18}/>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"/>
              
          </div>

          <div className="relative">

            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={18}/>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"/>
              
          </div>

          <button onClick={getUser} className="w-full bg-black text-white py-3 rounded-lg hover:bg-neutral-800 transition">Login</button>

        </div>

        <p className="text-sm text-center text-neutral-500 mt-6">Don’t have an account?{" "}
          <Link href="/registerPage" className="text-black font-medium">Register</Link>
        </p>

      </motion.div>

    </div>
      
  </div>
}

export default Login;
