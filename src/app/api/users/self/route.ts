import { getTokenData } from "@/src/helpers/getTokenData";
import { NextRequest, NextResponse } from "next/server";
import User from "@/src/models/userModel";
import { connect } from "@/src/dbConfig/dbConfig";
connect();

export async function GET(request: NextRequest) {
  try {
    const userId = await getTokenData(request);
    const user = await User.findOne({ _id: userId.id }).select("-password");

    return NextResponse.json({ message: "User found", data: user });
  } catch (error) {
    return NextResponse.json({ error }, { status: 400 });
  }
}
