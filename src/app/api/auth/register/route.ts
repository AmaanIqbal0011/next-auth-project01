import connectDb from "@/lib/db";
import User from "@/models/user.model";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";

export async function POST(req : NextRequest){
    try{
        const {name,email,password} = await req.json()
        await connectDb()
        let existUser = await User.findOne({email})

        if (existUser){
            return NextResponse.json(
                {message : "User already exist"},
                {status : 400})
        }
        if (password.length < 6) {
            return NextResponse.json(
                {message : "Password must be at least 6 characters"},
                {status : 400}
            )
        }

        const hashedPassword = await bcrypt.hash(password,10)
        const user = await User.create(
            {
                email,
                password:hashedPassword,
                name
            })
            return NextResponse.json(
                user,
                {status : 201}
            )


    } catch (error){
        return NextResponse.json(
            {message : `register error ${error}`},
            {status : 500}
        )
    }
}