import { email } from './../../node_modules/zod/src/v4/core/regexes';
import { NextAuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import connectDb from './db';
import User from '@/models/user.model';
import bcrypt from 'bcryptjs';
import Google from 'next-auth/providers/google';

const  authOptions : NextAuthOptions = {
    providers : [
        CredentialsProvider({
            name:"Credentials",
            credentials : {
                email : {label : 'Email',type : 'text'},
                password : {label : 'Password',type : 'password'}
            },
            async authorize(credentials , req){
                let email = credentials?.email;
                let password = credentials?.password
                if(!email || !password) {
                    throw new Error("email or password is not found")
                }
                await connectDb()
                let existUser = await User.findOne({email})

                if(!existUser) {
                    throw new Error("user not found")
                }
                let isMatchPass = await bcrypt.compare(password,existUser.password)
                if(!isMatchPass) {
                    throw new  Error("incorrect password")
                }

                return {
                    id : existUser._id,
                    name : existUser.name,
                    email : existUser.email,
                    image : existUser.image,
                }
            }
        }),
        Google({
            clientId: process.env.GOOGLE_CLIENT_ID !,
            clientSecret:process.env.GOOGLE_CLIENT_SECRET! ,
})
    ],
    callbacks : {
        async signIn({account , user}) {
            if (account?.provider == "google") {
                await connectDb()

                let existuser = await User.findOne({email: user?.email})
                if(!existuser) {
                    existuser = await User.create({
                        email : user?.email,
                        name : user?.name,
                    })
                }
                user.id = existuser._id as string
            }
            return true
        },



        async jwt({token, user}) {
            if(user) {
                token.id = user.id
                token.name = user.name
                token.email = user.email
                token.image = user.image
            }
            return token
        },
        session({session,token}) {
            if(session.user) {
                session.user.id = token.id as string
                session.user.name = token.name
                session.user.email = token.email
                session.user.image = token.image as string
            }
            return session
        }
    },
    session : {
        strategy : 'jwt',
        maxAge : 30*24*60*60*1000

    },
    pages : {
        signIn : '/login',
        error: '/login'
    },
    secret : process.env.NEXT_AUTH_SECRET
}

export default authOptions
