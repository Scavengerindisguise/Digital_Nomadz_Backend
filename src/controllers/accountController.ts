import type { Request, Response } from "express";
import { prisma } from "../config/db.js";

export const getUserDetailsController = async (req: Request, res: Response) => {
  // Grab this from middleware token
  const userId = req?.user?.id?.toString();

  // Check if user exists

  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user) {
    return res.status(404).json({ error: "User does not exist anymore" });
  }

  res.json({
    status: "success",
    message: "User details fetched successfully",
    data: {
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        homeCountry: user.homeCountry,
        homeCity: user.homeCity,
        currentCountry: user.currentCountry,
        currentCity: user.currentCity,
        dateOfBirth: user.dateOfBirth,
        gender: user.gender,
        passportNumber: user.passportNumber,
      },
    },
  });
};
