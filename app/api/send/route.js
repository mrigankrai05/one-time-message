import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/mongodb";
import Message from "../../../models/Message";
import crypto from "crypto";

function generateCode() {
    return crypto.randomBytes(4).toString("hex"); // 8 character code
}

export async function POST(req) {
    try {
        await connectDB();

        const { subject, content } = await req.json();

        const code = generateCode();

        await Message.create({
            subject,
            content,
            code,
        });

        return NextResponse.json({ code });
    } catch (error) {
        return NextResponse.json({ error: "Server Error" }, { status: 500 });
    }
}