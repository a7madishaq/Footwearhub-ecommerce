import verifyToken from "@/lib/authorization";
import Login from "./login";
import { redirect } from "next/navigation";

const LoginPage = async () => {

  const isValidToken = await verifyToken();

  if(isValidToken){

    redirect('/parentProject');
  }

  return <div>

    <Login />

  </div>
}

export default LoginPage;
