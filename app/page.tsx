import verifyToken from "@/lib/authorization";
import { redirect } from "next/navigation";

const mainPage = async () => {

    const isValidToken = await verifyToken();

    if(isValidToken){

        redirect('/parentProject');
    }
    else{

        redirect('/loginPage');
    }
}

export default mainPage;