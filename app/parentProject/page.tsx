import verifyToken from "@/lib/authorization";
import { redirect } from "next/navigation";
import App from "./home";
import prisma from "@/lib/prisma";

const AppPage = async () => {

  const isValidToken = await verifyToken();

  if(!isValidToken){

    redirect('/loginPage');
  }

  const data = await prisma.shoes.findMany();
  

  if(!data){

    return <div>No Data Found</div>
  }
  
  return <div>

    <App initialData={data}/>

  </div>
}

export default AppPage;