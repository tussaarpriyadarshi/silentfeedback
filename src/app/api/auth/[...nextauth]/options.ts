import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";


import bcrypt from "bcryptjs";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      id: "credentials",
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials: any): Promise<any> {
        console.log("Authorize function called with credentials:", credentials); // Check if the authorize function is running
        await dbConnect();
        console.log("Attempting to connect to the database...");
        
        try {
          const user = await UserModel.findOne({
            $or: [
              { email: credentials.identifier },
              { username: credentials.identifier }
            ]
          });
          if (!user) {
            console.log("No user found with this email or username"); // Log for no user found
            throw new Error('No user found with this email');
          }
          if (!user.isVerified) {
            console.log("User not verified"); // Log for unverified user
            throw new Error('Please verify your account first');
          }
          const isPasswordCorrect = await bcrypt.compare(credentials.password, user.password);
          if (isPasswordCorrect) {
            console.log("User authenticated successfully");
            return user;
          } else {
            console.log("Incorrect password");
            throw new Error('Incorrect password');
          }
        } catch (err: any) {
          console.log("Error during authentication:", err); // Log any error that occurs
          throw new Error(err);
        }
      }
      
      
    }),
  ],
  callbacks:{
    async session ({session,token}){
      if(token){
        session.user._id=token._id
        session.user.isVerified=token.isVerified
        session.user.isAcceptingMessages=token.isAcceptingMessages
        session.user.username=token.username
      }
      return session
    },
    async jwt({token,user})
    
    {
      if(user){
        token._id=user._id?.toString()
        token.isVerified=user.isVerified
        token.isAcceptingMessages=user.isAcceptingMessages;
        token.username=user.username
      }
      return token
    }

  },

  pages:{
    signIn:'/sign-in'
  },
  session:{
    strategy:"jwt"
      
    
  },
  secret:process.env.NEXTAUTH_SECRET,

};
