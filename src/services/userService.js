import User from "../models/User.js";

// Get all users
export const getAllUsersService = async () => {
  return await User.find().select("-password");
};

// Get user by ID
export const getUserByIdService = async (id) => {
  return await User.findById(id).select("-password");
};

// Update user
export const updateUserService = async (id, data) => {
  const user = await User.findById(id);
  if (!user) throw new Error("User not found");

  user.name = data.name || user.name;
  user.email = data.email || user.email;
  if (data.password) user.password = data.password;

  return await user.save();
};

// Delete user
export const deleteUserService = async (id) => {
  const user = await User.findById(id);
  if (!user) throw new Error("User not found");

  await user.remove();
  return { message: "User removed" };
};
