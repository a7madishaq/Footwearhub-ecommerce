import verifyToken from "@/lib/authorization";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import Cart from "./cart";

interface shoesCartSchema {

    user_id : string ,
    shoe_id : string ,
    id : string ,
    img : string , 
    title : string ,
    company : string ,
    category : string ,
    color : string ,
    prevPrice : number ,
    newPrice : number ,
    quantity : number
}

const CartPage = async () => {

  const isValidToken = await verifyToken();

  if(!isValidToken){

    redirect('/loginPage');
  }

  const userID = isValidToken.id;

  const shoesInCart = await prisma.$queryRaw<shoesCartSchema[]>`

    SELECT c.shoe_id , c.user_id , s.id , s.img , s.title , s.company , s.category , s.color , s."prevPrice" , s."newPrice" , COUNT(c.shoe_id) AS quantity
    FROM "Cart" c
    JOIN "shoes" s ON c.shoe_id = s.id
    WHERE c.user_id = ${userID}
    GROUP BY c.shoe_id , c.user_id , s.id , s.img , s.title , s.company , s.category , s.color , s."prevPrice" , s."newPrice";
  `;

  return <div>

    <Cart shoesCart={shoesInCart}/>

  </div>
}

export default CartPage;