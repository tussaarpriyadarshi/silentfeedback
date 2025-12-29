import { getServerSession } from "next-auth";
import { AuthOptions } from "next-auth";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";
import { User } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/options";

export async function POST(request:Request){
    await dbConnect();

const session=await getServerSession(authOptions)
const user:User=session?.user as User

 //check session and user inside session
 if(!session || !session.user){
    return Response.json(
        {
            success:false,
            message:"not authenicated"
        },
        {status:401}
    )
 }
const userId=user._id;
const {acceptMessages}=await request.json()

try{
 const updatedUser=   await UserModel.findByIdAndUpdate(
        userId,
        {isAcceptingMessage:acceptMessages},
        {new:true}
    )
    if(!updatedUser){
        return Response.json(
            {
                success:false,
                message:"failed to update user status to accept messages "
            },
            {status:401}
        )
    }

    return Response.json(
        {
            success:true,
            message:"message acceptance status updated successfully "
        },
        {status:200}
    )

}catch(error){
    console.log("failed to accept messages")
    return Response.json(
        {
            success:false,
            message:"failed to update user status to accept messages "
        },
        {status:500}
    )
}
}


//GET


export async function GET(request:Request){
    await dbConnect();
    const session=await getServerSession(authOptions)
const user:User=session?.user as User

 //check session and user inside session
 if(!session || !session.user){
    return Response.json(
        {
            success:false,
            message:"not authenicated"
        },
        {status:401}
    )
 }
const userId=user._id;

try{
    const foundUser=await UserModel.findById(userId)

if(!foundUser){
    return Response.json(
        {
            success:false,
            message:"User Not found"
        },
        {status:404}
    )
}
return Response.json(
    {
        success:true,
        isAcceptingMessages:foundUser.isAcceptingMessage,
       
    },
    {status:200}
)
}
catch(error){
    console.log("failed to updte user status to  accept messages")
    return Response.json(
        {
            success:false,
            message:"error in getting message accepatance status "
        },
        {status:500}
    )

}



}
