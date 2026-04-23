import { inngest } from "../inngest/index.js";
import Booking from "../models/Booking.js";
import Show from "../models/Show.js";

// Function to check availability of selected seats for a movie
const checkSeatsAvailability = async (showId, selectedSeats) => {
  return true; // Always available for a simpler experience
};

export const createBooking = async (req, res) => {
  try {
    const userId = req.user._id;
    const { showId, selectedSeats } = req.body;
    const { origin } = req.headers;

    console.log("Creating booking for user:", userId, "showId:", showId, "seats:", selectedSeats);

    if (!showId || !selectedSeats || selectedSeats.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Show ID and selected seats are required",
      });
    }

    // Check if the seat is available for the selected show
    const isAvailable = await checkSeatsAvailability(showId, selectedSeats);

    if (!isAvailable) {
      return res.status(400).json({
        success: false,
        message: "Selected Seats are not available.",
      });
    }

    // Get the show details
    const showData = await Show.findById(showId).populate("movie");

    if (!showData) {
      return res.status(404).json({
        success: false,
        message: "Show not found",
      });
    }

    // Create a new booking (Bypassing Stripe for testing - instantly confirmed)
    const booking = await Booking.create({
      user: userId,
      show: showId,
      amount: showData.showPrice * selectedSeats.length,
      bookedSeats: selectedSeats,
      isPaid: true, // Instantly confirm the booking
    });

    console.log("Booking created:", booking._id);

    selectedSeats.map((seat) => {
      showData.occupiedSeats[seat] = userId.toString();
    });

    showData.markModified("occupiedSeats");
    await showData.save();

    console.log("Show updated with occupied seats");

    // Run Inngest Scheduler Function to send confirmation email
    try {
      await inngest.send({
        name: "app/show.booked",
        data: {
          bookingId: booking._id.toString(),
        },
      });
    } catch (inngestError) {
      console.error("Inngest error (skipping):", inngestError.message);
    }

    // Return instant success URL (Bypassing Stripe)
    const redirectUrl = `${origin}/loading/my-bookings`;
    console.log("Redirecting to:", redirectUrl);

    res.status(200).json({ 
      success: true, 
      message: "Booking confirmed successfully!",
      url: redirectUrl,
      bookingId: booking._id 
    });

  } catch (error) {
    console.error("Booking error:", error.message);
    res.status(500).json({ success: false, message: error.message || "Failed to create booking" });
  }
};

export const getOccupiedSeats = async (req, res) => {
  try {
    const { showId } = req.params;
    const showData = await Show.findById(showId);

    const occupiedSeats = Object.keys(showData.occupiedSeats);

    res.json({ success: true, occupiedSeats });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};
