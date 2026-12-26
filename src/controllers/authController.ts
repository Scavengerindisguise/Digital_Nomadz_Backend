import type { Request, Response } from "express";
import { prisma } from "../config/db.js";
import { generateToken } from "../utils/generateToken.js";
import bcrypt from "bcrypt";

export const registerController = async (req: Request, res: Response) => {
  const { fullName, email, password } = req.body;

  //   Check if user already exists in the database
  const userExists = await prisma.user.findUnique({
    where: { email: email },
  });

  if (userExists) {
    return res
      .status(409)
      .json({ message: "User already exists with this email" });
  }
  //   Create a new user in the database

  // Hash Password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create User
  const user = await prisma.user.create({
    data: {
      fullName,
      email,
      passwordHash: hashedPassword,
    },
  });

  // Generate Token
  const token = generateToken(user.id, res);

  return res.status(201).json({
    status: "success",
    message: "User registered successfully",
    data: {
      user: {
        id: user.id,
      },
      token,
    },
  });
};

export const loginController = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  // Check if email  exists
  const user = await prisma.user.findUnique({
    where: { email: email },
  });

  if (!user) {
    return res.status(401).json({ message: "Invalid Username or Password" });
  }
  // Check if password is valid
  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
  if (!isPasswordValid) {
    return res.status(401).json({ message: "Invalid Username or Password" });
  }

  // Generate Token
  const token = generateToken(user.id, res);

  return res.json({
    status: "success",
    message: "Login successful",
    data: {
      user: {
        id: user.id,
        email: email,
      },
      token,
    },
  });
};

export const logoutController = (req: Request, res: Response) => {
  res.clearCookie("jwt", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
  });

  return res.json({
    status: "success",
    message: "Logged Out Successfully",
  });
};
