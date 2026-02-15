"use client";

import { motion } from "framer-motion";
import { User, Mail, Lock, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const Register = () => {

  const router = useRouter();
  const [userName , setUserName] = useState<string>("");
  const [email , setEmail] =  useState<string>("");
  const [password , setPassword] =  useState<string>("");
  const [errorUsername , setErrorUsername] = useState<string>("");
  const [errorEmail , setErrorEmail] = useState<string>("");
  const [errorPassword , setErrorPassword] = useState<string>("");

  const addUser = async () : Promise<void> => {
    
    const req = await fetch("/api/register" , {

      method : "POST",
      headers : {"Content-Type" : "application/json"},
      body : JSON.stringify({userName , email , password})
    });

    const res = await req.json();

    if(!res.success){
      
      if(res.message !== "invalid"){
        
        alert(res.message);
        return ;
      }

      (res.types.includes("username")) ? setErrorUsername("Username must be at least 3 characters long") : setErrorUsername("");
      (res.types.includes("email")) ? setErrorEmail("Invalid email format") : setErrorEmail("");
      (res.types.includes("password")) ? setErrorPassword("Password must be at least 8 characters long") : setErrorPassword("");
    }
    else{
      
      router.push("/loginPage");
    }
  }

  return <div className="min-h-screen grid grid-cols-[30%_70%]">

    <div className="hidden md:flex flex-col justify-center items-center bg-gradient-to-br from-neutral-900 to-black text-white p-10">

      <ShoppingBag size={48} className="mb-6"/>
      <h1 className="text-4xl font-bold mb-4">Join Our Store</h1>
      <p className="text-neutral-300 text-center max-w-sm">Create an account and enjoy exclusive sneaker deals.</p>

    </div> 

    <div className="flex items-center justify-center bg-neutral-50">

      <motion.div initial={{opacity : 0 , x : 40}} animate={{opacity : 1 , x : 0}} transition={{duration : 0.6}} className="w-full max-w-md bg-white rounded-2xl p-8 shadow-lg">

        <h2 className="text-2xl font-semibold mb-1">Create account</h2>
        <p className="text-sm text-neutral-500 mb-6">Start shopping with us</p>

        <div className="space-y-4">

          <div className="relative">

            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={18}/>
            <input type="text" value={userName} onChange={(e) => setUserName(e.target.value)} placeholder="Username" required className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ${errorUsername ? "border-red-500 focus:ring-red-500" : "focus:ring-black"}`}/>

          </div>

          {errorUsername && <p className="text-sm text-red-500 -mt-3">{errorUsername}</p>}

          <div className="relative">

            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={18}/>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ${errorEmail ? "border-red-500 focus:ring-red-500" : "focus:ring-black"}`}/>
              
          </div>

          {errorEmail && <p className="text-sm text-red-500 -mt-3">{errorEmail}</p>}

          <div className="relative">

            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={18}/>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ${errorPassword ? "border-red-500 focus:ring-red-500" : "focus:ring-black"}`}/>
              
          </div>

          {errorPassword && <p className="text-sm text-red-500 -mt-3">{errorPassword}</p>}

          <button onClick={addUser} className="w-full bg-black text-white py-3 rounded-lg hover:bg-neutral-800 transition">Register</button>

        </div>

        <p className="text-sm text-center text-neutral-500 mt-6">Already have an account?{" "}
          <Link href="/loginPage" className="text-black font-medium">Login</Link>
        </p>

      </motion.div>

    </div>
      
  </div>
}

export default Register;
