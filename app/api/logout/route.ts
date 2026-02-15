import { NextResponse } from "next/server";

export async function POST() {
    
    try{

        const response = NextResponse.json({success : true} , {status : 200});

        response.cookies.set("accessToken" , "" , {

            httpOnly : true ,
            expires : new Date(0) ,
            path : '/' ,
        });

        return response;
    }
    catch(err){

        console.error("error" , err);
        return NextResponse.json({message : "Internal Server Error" , success : false} , {status : 500});
    }
}