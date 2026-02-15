import verifyToken from "@/lib/authorization";
import Register from "./register";
import { redirect } from "next/navigation";

const RegisterPage = async () => {

  const isValidToken = await verifyToken();

  if(isValidToken){

    redirect('/parentProject');
  }

  return <div>

    <Register />

  </div>
}

export default RegisterPage;
