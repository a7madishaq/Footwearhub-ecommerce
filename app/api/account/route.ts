import verifyToken from "@/lib/authorization";
import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const ImgaeSchema = z.object({
    img : z.string().url()
});

export async function GET() {
    
    try{

        const token = await verifyToken();

        if(!token){

            return NextResponse.json({message : "unAuthorized" , success : false , Authorized : "unAuthorized"} , {status : 401});
        }

        const user = token.id;

        const shoes = await prisma.shoes.findMany({

            where : {

                user_id : user
            }
        });

        return NextResponse.json({shoes , success : true} , {status : 200});
    }   
    catch(err){
        
        return NextResponse.json({message : "Internal Server Error" , success : false} , {status : 500});   
    }
}

export async function POST(req : NextRequest){

    try{

        const token = await verifyToken();

        if(!token){

            return NextResponse.json({message : "unAuthorized" , success : false , Authorized : "unAuthorized"} , {status : 401});
        }

        const {img , title , company , category , color , prevPrice , newPrice , starRating , reviews} = await req.json();

        if(!img || !title || !company || !category || !color){

            return NextResponse.json({message : "All fields are required" , success : false} , { status: 400 });
        }

        const isImgValid = ImgaeSchema.safeParse({img});

        if(!isImgValid.success){

            return NextResponse.json({message : "Format of Imgae URL is not valid" , success : false} , { status: 400 });
        }

        const companyValid = ["Puma" , "Nike" , "Adidas" , "Vans"];

        if(!companyValid.includes(company.trim())){

            return NextResponse.json({message : "The company should be one of these : [Puma , Nike , Adidas , Vans]" , success : false} , { status: 400 });
        }

        const categoryValid = ["sneakers" , "heels" , "flats" , "sandals"];

        if(!categoryValid.includes(category.trim())){

            return NextResponse.json({message : "The category should be one of these : [sneakers , heels , flats , sandals]" , success : false} , { status: 400 });
        }

        const colorValid = ["black" , "green" , "white" , "red" , "blue"];

        if(!colorValid.includes(color.trim())){

            return NextResponse.json({message : "The color should be one of these : [black , green , white , red , blue]" , success : false} , { status: 400 });
        }

        const user = token.id;
        const cleanTitle = title.trim();
        const cleanCompany = company.trim();
        const cleanCategory = category.trim();
        const cleanColor = color.trim();

        await prisma.shoes.create({

            data : {

                img : img ,
                title : cleanTitle ,
                company : cleanCompany ,
                category : cleanCategory ,
                color : cleanColor ,
                prevPrice : prevPrice ,
                newPrice : newPrice ,
                starRating : starRating ,
                reviews : reviews ,
                user_id : user
            }
        });

        return NextResponse.json({message : "Shoe added successfully" , success : true} , {status: 201});
    }
    catch(err){
        
        return NextResponse.json({message : "Internal Server Error" , success : false} , {status : 500});   
    }
}

export async function DELETE(req : NextRequest) {
    
    try{

        const token = await verifyToken();

        if(!token){

            return NextResponse.json({message : "unAuthorized" , success : false , Authorized : "unAuthorized"} , {status : 401});
        }

        const {searchParams} = new URL(req.url);
        const id = searchParams.get("id");
        const checkUser = token.id;

        await prisma.shoes.deleteMany({

            where : {

                id : id ,
                user_id : checkUser
            }
        });

        return NextResponse.json({message : "Shoe deleted successfully" , success : true} , {status: 200});
    }   
    catch(err){
        
        return NextResponse.json({message : "Internal Server Error" , success : false} , {status : 500});   
    }
}

export async function PUT(req : NextRequest) {
    
    try{

        const token = await verifyToken();

        if(!token){

            return NextResponse.json({message : "unAuthorized" , success : false , Authorized : "unAuthorized"} , {status : 401});
        }

        const {img , title , category , color , prevPrice , newPrice} = await req.json();

        if(!img || !title || !category || !color || prevPrice === undefined || newPrice === undefined){

            return NextResponse.json({message : "All fields are required" , success : false} , { status: 400 });
        }

        const isImgValid = ImgaeSchema.safeParse({img});

        if(!isImgValid.success){

            return NextResponse.json({message : "Format of Imgae URL is not valid" , success : false} , { status: 400 });
        }

        const categoryValid = ["sneakers" , "heels" , "flats" , "sandals"];

        if(!categoryValid.includes(category.trim())){

            return NextResponse.json({message : "The category should be one of these : [sneakers , heels , flats , sandals]" , success : false} , { status: 400 });
        }

        const colorValid = ["black" , "green" , "white" , "red" , "blue"];

        if(!colorValid.includes(color.trim())){

            return NextResponse.json({message : "The color should be one of these : [black , green , white , red , blue]" , success : false} , { status: 400 });
        }

        const cleanTitle = title.trim();
        const cleanCategory = category.trim();
        const cleanColor = color.trim();


        const {searchParams} = new URL(req.url);
        const id = searchParams.get("id");
        const checkUser = token.id;

        await prisma.shoes.update({

            where : {

                id : id ,
                user_id : checkUser
            } ,
            data : {

                img : img ,
                title : cleanTitle ,
                category : cleanCategory ,
                color : cleanColor ,
                prevPrice : prevPrice ,
                newPrice : newPrice
            }
        })

        return NextResponse.json({message : "Shoe updated successfully" , success : true} , {status: 200});
    }   
    catch(err){
        
        return NextResponse.json({message : "Internal Server Error" , success : false} , {status : 500});   
    }
}