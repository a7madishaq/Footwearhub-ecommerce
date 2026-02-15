import verifyToken from "@/lib/authorization";
import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
    
    try{

        const token = await verifyToken();

        if(!token){

            return NextResponse.json({message : "unAuthorized" , success : false , Authorized : "unAuthorized"} , {status : 401});
        }

        const userID = token.id;

        const shoesInCart = await prisma.$queryRaw`

            SELECT c.shoe_id , c.user_id , s.id , s.img , s.title , s.company , s.category , s.color , s."prevPrice" , s."newPrice" , COUNT(c.shoe_id)::int AS quantity
            FROM "Cart" c
            JOIN "shoes" s ON c.shoe_id = s.id
            WHERE c.user_id = ${userID}
            GROUP BY c.shoe_id , c.user_id , s.id , s.img , s.title , s.company , s.category , s.color , s."prevPrice" , s."newPrice";
        `;

        return NextResponse.json({shoes : shoesInCart , success : true} , {status : 200});
    }
    catch(err){
        
        console.error(err);
        return NextResponse.json({message : "Error occurred" , success : false} , {status: 500});
    }
}

export async function POST(req : NextRequest) {

    try{    

        const token = await verifyToken();

        if(!token){

            return NextResponse.json({message : "unAuthorized" , success : false , Authorized : "unAuthorized"} , {status : 401});
        }

        const userID = token.id;

        const {searchParams} = new URL(req.url);
        const id = searchParams.get("id");
        
        await prisma.cart.create({

            data : {

                user_id : userID ,
                shoe_id : id
            }
        });

        return NextResponse.json({message : "Added to Cart successfly" , success : true} , {status : 200});
    }
    catch(err){

        return NextResponse.json({message : "Error occurred" , success : false} , { status: 500 });
    }
}

export async function DELETE(req : NextRequest) {
    
    try{    

        const token = await verifyToken();

        if(!token){

            return NextResponse.json({message : "unAuthorized" , success : false , Authorized : "unAuthorized"} , {status : 401});
        }

        const userID = token.id;

        const {searchParams} = new URL(req.url);
        const id = searchParams.get("id");
        
        const cartIdOfshoe = await prisma.cart.findFirst({

            where : {

                user_id : userID ,
                shoe_id : id
            }
        });

        const cartID = cartIdOfshoe.id;

        await prisma.cart.delete({

            where : {

                id : cartID
            }
        });

        return NextResponse.json({message : "Shoe from cart deleted successfully" , success : true} , {status: 200});
    }
    catch(err){

        return NextResponse.json({message : "Error occurred" , success : false} , { status: 500 });
    }
}