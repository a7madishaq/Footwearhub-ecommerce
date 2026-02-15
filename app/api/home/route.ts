import verifyToken from "@/lib/authorization";
import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req : NextRequest){

    try{

        const token = await verifyToken();

        if(!token){

            return NextResponse.json({message : "unAuthorized" , success : false , Authorized : "unAuthorized"} , {status : 401});
        }

        const {category , priceRange , color , search , typeOfShoes} = await req.json();

        // console.log("");
        // console.log("---------------------------------");
        // console.log("Received data in POST route:", category, priceRange, color, search, typeOfShoes);
        // console.log("---------------------------------");
        // console.log("");

        if(category === "All" && priceRange === "All" && color === "All" && (!search || !search.trim().length) && typeOfShoes === "All"){

            const allShoes = await prisma.shoes.findMany();
            return NextResponse.json({message : "No filters applied , returning all shoes" , success : true , data : allShoes} , {status : 200});
        }

        let where : any = {};

        if(typeof category === "string" && category !== "All"){

            where.category = {

                equals : category ,
                mode : 'insensitive'
            };
        }

        if(typeof priceRange === "string" && priceRange !== "All"){

            if(priceRange === "0-50"){

                where.newPrice = {

                    gt : 0 ,
                    lte : 50
                };
            }   

            else if(priceRange === "50-100"){

                where.newPrice = {

                    gt : 50 ,
                    lte : 100
                };
            }

            else if(priceRange === "100-150"){

                where.newPrice = {

                    gt : 100 ,
                    lte : 150
                };
            }
            
            else if(priceRange === "over-150"){

                where.newPrice = {

                    gt : 150
                };
            }
        }

        if(typeof color === "string" && color !== "All"){

            where.color = {
                
                equals : color ,
                mode : 'insensitive'
            };
        }

        const cleanSearch = search.trim();
        
        if(typeof search === "string" && cleanSearch.length){

            where.title = {

                contains : cleanSearch ,
                mode : 'insensitive'
            };
        }

        if(typeof typeOfShoes === "string" && typeOfShoes !== "All"){

            where.company = {
                
                equals : typeOfShoes ,
                mode : 'insensitive'
            };
        }   

        console.log("");
        console.log("<===========================================>");
        console.log("FINAL WHERE:", JSON.stringify(where, null, 2));
        console.log("<===========================================>");
        console.log("");
        
        const shoesResult = await prisma.shoes.findMany({where});

        if(shoesResult.length){

            return NextResponse.json({message : "Filters applied successfully" , success : true , data : shoesResult} , {status : 200});
        }

        return NextResponse.json({message : "No shoes found" , success : true , data : []} , {status : 200});
    }
    catch(err){
        
        return NextResponse.json({message : "Internal Server Error" , success : false} , {status : 500});   
    }
}