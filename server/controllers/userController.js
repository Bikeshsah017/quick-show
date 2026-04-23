import User from "../models/User.js";
import Booking from "../models/Booking.js";
import Movie from "../models/Movie.js";

// API Controller Function to Get User Bookings
export const getUserBookings = async (req, res) => {
  try {
    const userId = req.user._id;

    const bookings = await Booking.find({ user: userId })
      .populate({
        path: "show",
        populate: { path: "movie" },
      })
      .sort({ createdAt: -1 });

    res.json({ success: true, bookings });
  } catch (error) {
    console.error(error.message);
    res.json({ success: false, message: error.message });
  }
};

// API Controller Function to Update Favorite Movie in User Document
export const updateFavorite = async (req, res) => {
  try {
    const { movieId } = req.body;
    const userId = req.user._id;

    const user = await User.findById(userId);

    if (!user.favorites) {
      user.favorites = [];
    }

    if (!user.favorites.includes(movieId)) {
      user.favorites.push(movieId);
    } else {
      user.favorites = user.favorites.filter((item) => item !== movieId);
    }

    await user.save();

    res.json({ success: true, message: "Favorite movies updated" });
  } catch (error) {
    console.error(error.message);
    res.json({ success: false, message: error.message });
  }
};

// API Controller Function to Get Favorite Movies from User Document
export const getFavorites = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const favorites = user.favorites || [];

    // Getting movies from database
    const movies = await Movie.find({ _id: { $in: favorites } });

    res.json({ success: true, movies });
  } catch (error) {
    console.error(error.message);
    res.json({ success: false, message: error.message });
  }
};
