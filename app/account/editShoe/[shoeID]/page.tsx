import verifyToken from "@/lib/authorization";
import { redirect } from "next/navigation";
import Update from "./editShoe";
import prisma from "@/lib/prisma";

const EditPage = async ({params} : {params : {shoeID : string}}) => {

  const isValidToken = await verifyToken();

  if(!isValidToken){

    redirect('/loginPage');
  }

  const {shoeID} = await params;

  const shoe = await prisma.shoes.findUnique({

    where : {

      id : shoeID
    }
  });

  return <div>

    <Update Shoe={shoe}/>

  </div>
}

export default EditPage;