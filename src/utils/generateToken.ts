import type { Response } from "express";
import jwt, { type SignOptions } from "jsonwebtoken";

const DURATION_MS = {
  s: 1000,
  m: 1000 * 60,
  h: 1000 * 60 * 60,
  d: 1000 * 60 * 60 * 24,
} as const;

const parseExpiresInToMs = (value: string): number => {
  const match = /^(\d+)(s|m|h|d)$/i.exec(value);
  if (!match) {
    throw new Error("JWT_EXPIRES_IN must use a duration such as 15m, 1h, or 1d");
  }
  const amount = Number(match[1]);
  if (amount <= 0) {
    throw new Error("JWT_EXPIRES_IN must be greater than 0");
  }
  const unit = match[2].toLowerCase() as keyof typeof DURATION_MS;
  return amount * DURATION_MS[unit];
};

export const generateToken = (userId: string, res: Response) => {
  const secret = process.env.JWT_SECRET;
  const expiresIn = process.env.JWT_EXPIRES_IN;

  if (!secret) {
    throw new Error("JWT_SECRET is not configured");
  }
  if (!expiresIn) {
    throw new Error("JWT_EXPIRES_IN is not configured");
  }

  const maxAge = parseExpiresInToMs(expiresIn);

  const payload = { id: userId };
  const token = jwt.sign(payload, secret, {
    expiresIn: expiresIn as NonNullable<SignOptions["expiresIn"]>,
  });

  res.cookie("jwt", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge,
  });

  return token;
};
