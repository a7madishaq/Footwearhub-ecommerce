import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";


const userNameValidation = z.object({
    userName : z.string().min(3)
});

const emailValidation = z.object({
    email : z.string().email()
});

const passwordValidation = z.object({
    password : z.string().min(8)
});

export async function POST(req : NextRequest) {
    
    try{

        const {userName , email , password} = await req.json();

        if(!userName || !email || !password){

            return NextResponse.json({message : "All fields are required" , success : false} , { status: 400 });
        }

        const isUserNameValid = userNameValidation.safeParse({userName});
        const isEmailValid = emailValidation.safeParse({email});
        const isPasswordValid = passwordValidation.safeParse({password});

        let types = [];

        if(!isUserNameValid.success){

            types.push("username");
        } 
        if(!isEmailValid.success){

            types.push("email");
        }   
        if(!isPasswordValid.success){

            types.push("password");
        }   

        if(types.length){

            return NextResponse.json({types , message : "invalid" , success : false} , { status: 400 });
        }

        const existingUser = await prisma.user.findUnique({

            where : {
                
                email : email
            }
        });

        if(existingUser){

            return NextResponse.json({message : "User already exists" , success : false} , { status: 400 });
        }

        const passwordHash = await bcrypt.hash(password , 12);

        await prisma.user.create({

            data : {
                
                name : userName,
                email : email,
                password : passwordHash
            }
        });

        return NextResponse.json({message : "User registered successfully" , success : true} , { status: 201 });
    }
    catch(err){

        return NextResponse.json({message : "Error occurred" , success : false} , { status: 500 });
    }
}