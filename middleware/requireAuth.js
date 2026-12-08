import { fromNodeHeaders } from "better-auth/node";
import {auth} from '../config/auth.js';

const requireAuth = async (req, res, next) =>{
  try{
    const session = await auth.api.getSession({
      headers: fromNodeHeaders(req.headers),
    })

    if(!session){
      return res.status(401).json({
        success: false,
        message: 'Unauthorized',
      })
    }

    req.user = session.user;
    req.session = session.session;
    next();
  }
  catch(error){
    console.log(error.message);
    return res.status(500).json({
      success: false,
      message: 'Authentication failed',
    })
  }
}

export default requireAuth;