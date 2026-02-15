import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";


export async function POST(req : NextRequest) {
    
    try{

        const {email , password} = await req.json();

        if(!email || !password){

            return NextResponse.json({message : "All fields are required" , success : false} , { status: 400 });
        }

        const existingUser = await prisma.user.findUnique({

            where : {
                
                email : email
            }
        });

        if(!existingUser){

            return NextResponse.json({message : "Email of user does not exist" , success : false} , { status: 404 });
        }

        const decodePassword = await bcrypt.compare(password , existingUser.password);

        if(!decodePassword){

            return NextResponse.json({message : "Password is incorrect" , success : false} , { status: 401 });
        }

        const token = jwt.sign(

            {id : existingUser.id , username : existingUser.name , email : existingUser.email} ,
            process.env.JWT_SECRET_KEY!,
            {expiresIn : "15m"}
        );

        const response = NextResponse.json({message : "Login successful" , success : true} , { status: 200 });

        response.cookies.set("accessToken" , token , {

            httpOnly : true ,
            secure : process.env.NODE_ENV === "production" ,
            sameSite : "strict" ,
            maxAge : 15 * 60 , 
            path : "/"
        });

        return response;
    }
    catch(err){

        console.error("Login error: " , err);
        return NextResponse.json({message : "Error occurred" , success : false} , { status: 500 });
    }
}