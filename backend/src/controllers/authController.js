import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import OtpVerification from "../models/OtpVerification.js";
import User from "../models/User.js";
import { sendOtpEmail } from "../utils/emailService.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const signToken = (userId) =>
  jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: "7d"
  });

const serializeUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role
});

const generateOtp = () => String(Math.floor(100000 + Math.random() * 900000));

const normalizeEmail = (email) => email?.trim().toLowerCase();

export const sendSignupOtp = asyncHandler(async (req, res) => {
  const { name, email, password, role } = req.body;
  const normalizedEmail = normalizeEmail(email);

  if (!name || !normalizedEmail || !password) {
    res.status(400);
    throw new Error("Name, email, and password are required");
  }

  if (!/^\S+@\S+\.\S+$/.test(normalizedEmail)) {
    res.status(400);
    throw new Error("Enter a valid email address");
  }

  if (password.length < 6) {
    res.status(400);
    throw new Error("Password must be at least 6 characters");
  }

  const existingUser = await User.findOne({ email: normalizedEmail });
  if (existingUser) {
    res.status(409);
    throw new Error("Email is already registered");
  }

  const otp = generateOtp();
  const otpHash = await bcrypt.hash(otp, 10);

  await OtpVerification.findOneAndUpdate(
    { email: normalizedEmail },
    {
      email: normalizedEmail,
      otpHash,
      expiresAt: new Date(Date.now() + 10 * 60 * 1000),
      attempts: 0
    },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  const result = await sendOtpEmail({ email: normalizedEmail, name, otp });

  res.status(200).json({
    message: result.delivered
      ? "OTP sent to your email"
      : "OTP generated. Configure SMTP to send real email.",
    devOtp: result.delivered ? undefined : otp,
    email: normalizedEmail,
    role: role === "Admin" ? "Admin" : "Member"
  });
});

export const verifySignupOtp = asyncHandler(async (req, res) => {
  const { name, email, password, role, otp } = req.body;
  const normalizedEmail = normalizeEmail(email);

  if (!name || !normalizedEmail || !password || !otp) {
    res.status(400);
    throw new Error("Name, email, password, and OTP are required");
  }

  const existingUser = await User.findOne({ email: normalizedEmail });
  if (existingUser) {
    res.status(409);
    throw new Error("Email is already registered");
  }

  const verification = await OtpVerification.findOne({ email: normalizedEmail });

  if (!verification || verification.expiresAt < new Date()) {
    res.status(400);
    throw new Error("OTP expired. Please request a new code.");
  }

  if (verification.attempts >= 5) {
    res.status(429);
    throw new Error("Too many wrong attempts. Please request a new OTP.");
  }

  const isValidOtp = await bcrypt.compare(otp, verification.otpHash);

  if (!isValidOtp) {
    verification.attempts += 1;
    await verification.save();
    res.status(400);
    throw new Error("Invalid OTP");
  }

  const user = await User.create({
    name,
    email: normalizedEmail,
    password,
    role: role === "Admin" ? "Admin" : "Member"
  });

  await OtpVerification.deleteOne({ email: normalizedEmail });

  res.status(201).json({
    user: serializeUser(user),
    token: signToken(user._id)
  });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400);
    throw new Error("Email and password are required");
  }

  const user = await User.findOne({ email }).select("+password");
  const isMatch = user ? await user.comparePassword(password) : false;

  if (!isMatch) {
    res.status(401);
    throw new Error("Invalid email or password");
  }

  res.json({
    user: serializeUser(user),
    token: signToken(user._id)
  });
});

export const me = asyncHandler(async (req, res) => {
  res.json({ user: serializeUser(req.user) });
});
