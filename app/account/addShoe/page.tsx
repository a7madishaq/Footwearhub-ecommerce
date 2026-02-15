import verifyToken from "@/lib/authorization";
import { redirect } from "next/navigation";
import Add from "./addShoe";

const AddPage = async () => {

  const isValidToken = await verifyToken();

  if(!isValidToken){

    redirect('/loginPage');
  }

  return <div>

    <Add />

  </div>
}

export default AddPage;