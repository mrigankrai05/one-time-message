import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/mongodb";
import Message from "../../../models/Message";

export async function POST(req) {
    try {
        await connectDB();

        const { code } = await req.json();

        const message = await Message.findOneAndDelete({ code });

        if (!message) {
            return NextResponse.json(
                { error: "Message not found or already read" },
                { status: 404 }
            );
        }

        return NextResponse.json({
            subject: message.subject,
            content: message.content,
        });
    } catch (error) {
        return NextResponse.json({ error: "Server Error" }, { status: 500 });
    }
}