import { createHash } from "node:crypto";
import { getSessionsCollection, getUsersCollection } from "../data/mongoClient.js";
import {
  clearSessionCookie,
  readSessionCookie,
} from "../utils/sessionCookies.js";

export async function requireAuth(req, res, next) {
  try {
    const token = readSessionCookie(req);
    if (!token) {
      return res.status(401).json({
        status: "fail",
        message: "Sign in to continue",
      });
    }

    const tokenHash = createHash("sha256").update(token).digest("hex");
    const session = await getSessionsCollection().findOne({
      tokenHash,
      expiresAt: { $gt: new Date() },
    });

    if (!session) {
      clearSessionCookie(res);
      return res.status(401).json({
        status: "fail",
        message: "Your session has expired. Sign in again.",
      });
    }

    const user = await getUsersCollection().findOne({ _id: session.userId });
    if (!user) {
      await getSessionsCollection().deleteOne({ _id: session._id });
      clearSessionCookie(res);
      return res.status(401).json({
        status: "fail",
        message: "Your account is no longer available. Sign in again.",
      });
    }

    req.authUser = user;
    req.authSession = session;
    next();
  } catch (error) {
    next(error);
  }
}
