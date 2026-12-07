import { createHash, randomBytes } from "node:crypto";
import { getSessionsCollection, getUsersCollection } from "../data/mongoClient.js";
import { hashPassword, verifyPassword } from "../utils/passwords.js";
import {
  clearSessionCookie,
  readSessionCookie,
  SESSION_TTL_MS,
  setSessionCookie,
} from "../utils/sessionCookies.js";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DUMMY_SALT = Buffer.from("d1b54a32d192ed03a4c6f4e2b8c19f7a", "hex");

function normalizeEmail(value) {
  return typeof value === "string" ? value.trim().toLowerCase() : "";
}

function toPublicUser(user) {
  return {
    id: user._id.toString(),
    fullName: user.fullName,
    email: user.email,
    createdAt: user.createdAt,
  };
}

function validateEmail(email) {
  return email.length <= 254 && emailPattern.test(email);
}

function validatePassword(password) {
  return typeof password === "string" && password.length >= 8 && password.length <= 128;
}

async function startSession(userId, res) {
  const token = randomBytes(32).toString("base64url");
  const now = new Date();
  const expiresAt = new Date(now.getTime() + SESSION_TTL_MS);
  const tokenHash = createHash("sha256").update(token).digest("hex");

  await getSessionsCollection().insertOne({
    tokenHash,
    userId,
    createdAt: now,
    expiresAt,
  });

  setSessionCookie(res, token);
}

function invalidCredentials(res) {
  return res.status(401).json({
    status: "fail",
    message: "Email or password is incorrect",
  });
}

export async function register(req, res, next) {
  const fullName = typeof req.body?.fullName === "string" ? req.body.fullName.trim() : "";
  const email = normalizeEmail(req.body?.email);
  const password = req.body?.password;

  if (fullName.length < 2 || fullName.length > 100) {
    return res.status(400).json({
      status: "fail",
      message: "Name must contain between 2 and 100 characters",
    });
  }

  if (!validateEmail(email)) {
    return res.status(400).json({
      status: "fail",
      message: "Enter a valid email address",
    });
  }

  if (!validatePassword(password)) {
    return res.status(400).json({
      status: "fail",
      message: "Password must contain between 8 and 128 characters",
    });
  }

  try {
    const users = getUsersCollection();
    const existingUser = await users.findOne({ email }, { projection: { _id: 1 } });
    if (existingUser) {
      return res.status(409).json({
        status: "fail",
        message: "An account with this email already exists",
      });
    }

    const now = new Date();
    const user = {
      fullName,
      email,
      passwordHash: await hashPassword(password),
      createdAt: now,
      updatedAt: now,
    };
    const result = await users.insertOne(user);
    user._id = result.insertedId;

    await startSession(user._id, res);

    return res.status(201).json({
      status: "success",
      message: "Your account was created and you are signed in",
      data: { user: toPublicUser(user) },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        status: "fail",
        message: "An account with this email already exists",
      });
    }
    next(error);
  }
}

export async function signIn(req, res, next) {
  const email = normalizeEmail(req.body?.email);
  const password = req.body?.password;

  if (!validateEmail(email) || typeof password !== "string" || password.length === 0 || password.length > 128) {
    return res.status(400).json({
      status: "fail",
      message: "Enter a valid email address and password",
    });
  }

  try {
    const user = await getUsersCollection().findOne({ email });
    if (!user) {
      await verifyPassword(password, "scrypt$v1$" + DUMMY_SALT.toString("hex") + "$" + "0".repeat(128));
      return invalidCredentials(res);
    }

    const passwordIsValid = await verifyPassword(password, user.passwordHash);
    if (!passwordIsValid) {
      return invalidCredentials(res);
    }

    await startSession(user._id, res);

    return res.status(200).json({
      status: "success",
      message: "You are signed in",
      data: { user: toPublicUser(user) },
    });
  } catch (error) {
    next(error);
  }
}

export async function signOut(req, res, next) {
  try {
    const token = readSessionCookie(req);
    if (token) {
      const tokenHash = createHash("sha256").update(token).digest("hex");
      await getSessionsCollection().deleteOne({ tokenHash });
    }

    clearSessionCookie(res);
    return res.status(200).json({ status: "success", message: "You are signed out" });
  } catch (error) {
    next(error);
  }
}

export function getCurrentUser(req, res) {
  return res.status(200).json({
    status: "success",
    message: "Current account loaded",
    data: { user: toPublicUser(req.authUser) },
  });
}
