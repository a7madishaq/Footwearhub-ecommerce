import verifyToken from "@/lib/authorization";
import { redirect } from "next/navigation";
import Account from "./account";
import prisma from "@/lib/prisma";

const AccountPage = async () => {

  const isValidToken = await verifyToken();

  if(!isValidToken){

    redirect('/loginPage');
  }

  const userID = isValidToken.id;

  const userShoes = await prisma.shoes.findMany({

    where : {

      user_id : userID 
    }
  });

  const user = {

    name : isValidToken.username ,
    email : isValidToken.email 
  }

  return <div>

    <Account initialData={userShoes} User={user} />

  </div>
}

export default AccountPage;