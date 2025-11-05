import { comparePassword, hashPassword } from "../helpers/authHelper.js";
import userModel from "../models/userModels.js";
import JWT from "jsonwebtoken";
import admin from "firebase-admin";

// ================= REGISTER =================
export const registerController = async (req, res) => {
  try {
    const { name, email, password, phone, answer } = req.body;

    if (!name || !email || !password || !phone || !answer) {
      return res.status(400).send({ message: "All fields are required" });
    }

    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.status(409).send({
        success: false,
        message: "Already registered, please login",
      });
    }

    const hashedPassword = await hashPassword(password);
    const newUser = await new userModel({
      name,
      email,
      phone,
      password: hashedPassword,
      answer,
    }).save();

    res.status(201).send({
      success: true,
      message: "User registered successfully",
      user: {
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
      },
    });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .send({ success: false, message: "Error in registration", error });
  }
};

// ================= LOGIN =================
export const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .send({ success: false, message: "Email and password are required" });
    }

    const user = await userModel.findOne({ email });
    if (!user) {
      return res
        .status(404)
        .send({ success: false, message: "User not found" });
    }

    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) {
      return res
        .status(400)
        .send({ success: false, message: "Invalid email or password" });
    }

    const token = JWT.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "5d",
    });

    res.status(200).send({
      success: true,
      message: "Login successful",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        picture: user.picture,
      },
      token,
    });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .send({ success: false, message: "Error in login", error });
  }
};

// ================= GOOGLE SIGN-IN =================
export const googleSignInController = async (req, res) => {
  try {
    const { idToken } = req.body;
    const decodedToken = await admin.auth().verifyIdToken(idToken);

    const { uid, email, name, picture } = decodedToken;

    let user = await userModel.findOne({ email });

    if (user) {
      if (!user.picture && picture) user.picture = picture;
      if (!user.firebaseUid) user.firebaseUid = uid;
      await user.save();
    } else {
      const randomPassword = uid + process.env.JWT_SECRET;
      const hashedPassword = await hashPassword(randomPassword);

      user = await new userModel({
        name,
        email,
        firebaseUid: uid,
        picture,
        password: hashedPassword,
        phone: "0000000000",
        answer: "Google_Auth_User",
      }).save();
    }

    const token = JWT.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "5d",
    });

    res.status(200).send({
      success: true,
      message: "Login successful",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        picture: user.picture,
      },
      token,
    });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .send({ success: false, message: "Error in Google Sign-In", error });
  }
};

// ================= FORGOT PASSWORD =================
export const forgotPasswordController = async (req, res) => {
  try {
    const { email, answer, newPassword } = req.body;

    if (!email)
      return res.status(400).send({ message: "Email is required" });
    if (!answer)
      return res.status(400).send({ message: "Security answer is required" });
    if (!newPassword)
      return res.status(400).send({ message: "New password is required" });

    const user = await userModel.findOne({ email, answer });
    if (!user) {
      return res.status(404).send({
        success: false,
        message: "Wrong email or answer",
      });
    }

    const hashed = await hashPassword(newPassword);
    await userModel.findByIdAndUpdate(user._id, { password: hashed });

    res.status(200).send({
      success: true,
      message: "Password reset successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in forgot password",
      error,
    });
  }
};

// ================= ADD FAVORITE BOOK =================
export const addFavoriteBook = async (req, res) => {
  try {
    const { book_id } = req.body;
    const userId = req.user.userId; 

    if (!book_id) {
      return res.status(400).send({ message: "Book ID is required." });
    }

    const updatedUser = await userModel.findByIdAndUpdate(
      userId,
      { $addToSet: { favorites: book_id } },
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).send({ message: "User not found." });
    }

    res.status(200).send({
      success: true,
      message: "Book added to favorites.",
      favorites: updatedUser.favorites,
    });
  } catch (error) {
    console.error("Error adding favorite:", error);
    res
      .status(500)
      .send({ success: false, message: "Error adding favorite" });
  }
};

// ================= REMOVE FAVORITE BOOK =================
export const removeFavoriteBook = async (req, res) => {
  try {
    const { bookId } = req.params;
    const userId = req.user.userId;

    if (!bookId) {
      return res.status(400).send({ message: "Book ID is required." });
    }

    const updatedUser = await userModel.findByIdAndUpdate(
      userId,
      { $pull: { favorites: bookId } },
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).send({ message: "User not found." });
    }

    res.status(200).send({
      success: true,
      message: "Book removed from favorites.",
      favorites: updatedUser.favorites,
    });
  } catch (error) {
    console.error("Error removing favorite:", error);
    res
      .status(500)
      .send({ success: false, message: "Error removing favorite" });
  }
};

// ================= GET ALL FAVORITE BOOKS =================
export const getFavoriteBooks = async (req, res) => {
  try {
    const userId = req.user.userId; 
    const user = await userModel.findById(userId);

    if (!user) {
      return res.status(404).send({ message: "User not found." });
    }

    res.status(200).send({
      success: true,
      favorites: user.favorites,
    });
  } catch (error) {
    console.error("Error fetching favorites:", error);
    res
      .status(500)
      .send({ success: false, message: "Error fetching favorites" });
  }
};
