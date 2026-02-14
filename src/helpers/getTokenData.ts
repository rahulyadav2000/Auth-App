import { NextRequest } from "next/server";
import jwt, { JwtPayload } from "jsonwebtoken";

type tokenPayLoad = JwtPayload & { id: string };

export const getTokenData = (request: NextRequest) => {
  const token = request.cookies.get("token")?.value || "";

  const decodedToken = jwt.verify(
    token,
    process.env.TOKEN_SECRET!,
  ) as tokenPayLoad;
  return decodedToken; // might need to be changed to decodedToken.id with jwtPayload
};
