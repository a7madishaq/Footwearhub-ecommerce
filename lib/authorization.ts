import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';

const verifyToken = async () => {

    const cookie = await cookies();
    const token = cookie.get('accessToken')?.value;

    if(!token){
            
        return null;
    }

    try {

        const decoded = jwt.verify(token , process.env.JWT_SECRET_KEY!) as {id : string , username : string , email : string};

        return decoded;
    }
    catch (error) {

        return null;
    }
    
}

export default verifyToken;