import mongoose from "mongoose";
import Movie from "./models/Movie.js";
import Show from "./models/Show.js";
import dotenv from "dotenv";

dotenv.config();

const castSetA = [
  { name: "Milla Jovovich", profile_path: "/usWnHCzbADijULREZYSJ0qfM00y.jpg" },
  { name: "Dave Bautista", profile_path: "/snk6JiXOOoRjPtHU5VMoy6qbd32.jpg" },
  { name: "Arly Jover", profile_path: "/zmznPrQ9GSZwcOIUT0c3GyETwrP.jpg" },
  { name: "Amara Okereke", profile_path: "/nTSPtzWu6deZTJtWXHUpACVznY4.jpg" },
  { name: "Fraser James", profile_path: "/mGAPQG2OKTgdKFkp9YpvCSqcbgY.jpg" },
  { name: "Deirdre Mullins", profile_path: "/lJm89neuiVlYISEqNpGZA5kTAnP.jpg" },
];

const castSetB = [
  { name: "Ryan Reynolds", profile_path: "/2Lza7FhonEhtMNlSuSxgFQsMSLh.jpg" },
  { name: "Hugh Jackman", profile_path: "/oX6lFtnkbTISKoGRqHIcPLZASwj.jpg" },
  { name: "Emma Corrin", profile_path: "/zbI0MuFjBaTpFaVrSLeXlMy1scx.jpg" },
  { name: "Morena Baccarin", profile_path: "/usWnHCzbADijULREZYSJ0qfM00y.jpg" },
  { name: "Rob Delaney", profile_path: "/lJm89neuiVlYISEqNpGZA5kTAnP.jpg" },
  { name: "Leslie Uggams", profile_path: "/hLN0Ca09KwQOFLZLPIEzgTIbqqg.jpg" },
];

const movies = [
  {
    _id: "324544",
    title: "In the Lost Lands",
    overview: "A queen sends the powerful and feared sorceress Gray Alys to the ghostly wilderness of the Lost Lands in search of a magical power, where she and her guide, the drifter Boyce, must outwit and outfight both man and demon.",
    poster_path: "/dDlfjR7gllmr8HTeN6rfrYhTdwX.jpg",
    backdrop_path: "/op3qmNhvwEvyT7UFyPbIfQmKriB.jpg",
    release_date: "2025-02-27",
    original_language: "en",
    tagline: "She seeks the power to free her people.",
    genres: [{ id: 28, name: "Action" }, { id: 14, name: "Fantasy" }, { id: 12, name: "Adventure" }],
    casts: castSetA,
    vote_average: 6.4,
    runtime: 102,
  },
  {
    _id: "552524",
    title: "Lilo & Stitch",
    overview: "The wildly funny and touching story of a lonely Hawaiian girl and the fugitive alien who helps to mend her broken family.",
    poster_path: "/mKKqV23MQ0uakJS8OCE2TfV5jNS.jpg",
    backdrop_path: "/7Zx3wDG5bBtcfk8lcnCWDOLM4Y4.jpg",
    release_date: "2025-05-17",
    original_language: "en",
    tagline: "Hold on to your coconuts.",
    genres: [{ id: 10751, name: "Family" }, { id: 35, name: "Comedy" }, { id: 878, name: "Science Fiction" }],
    casts: castSetA,
    vote_average: 7.1,
    runtime: 108,
  },
  {
    _id: "668489",
    title: "Havoc",
    overview: "When a drug heist swerves lethally out of control, a jaded cop fights his way through a corrupt city's criminal underworld to save a politician's son.",
    poster_path: "/ubP2OsF3GlfqYPvXyLw9d78djGX.jpg",
    backdrop_path: "/65MVgDa6YjSdqzh7YOA04mYkioo.jpg",
    release_date: "2025-04-25",
    original_language: "en",
    tagline: "No law. Only disorder.",
    genres: [{ id: 28, name: "Action" }, { id: 80, name: "Crime" }, { id: 53, name: "Thriller" }],
    casts: castSetB,
    vote_average: 6.5,
    runtime: 107,
  },
  {
    _id: "950387",
    title: "A Minecraft Movie",
    overview: "Four misfits find themselves struggling with ordinary problems when they are suddenly pulled through a mysterious portal into the Overworld: a bizarre, cubic wonderland that thrives on imagination.",
    poster_path: "/yFHHfHcUgGAxziP1C3lLt0q2T4s.jpg",
    backdrop_path: "/2Nti3gYAX513wvhp8IiLL6ZDyOm.jpg",
    release_date: "2025-03-31",
    original_language: "en",
    tagline: "Be there and be square.",
    genres: [{ id: 10751, name: "Family" }, { id: 35, name: "Comedy" }, { id: 12, name: "Adventure" }, { id: 14, name: "Fantasy" }],
    casts: castSetA,
    vote_average: 6.5,
    runtime: 101,
  },
  {
    _id: "986056",
    title: "Thunderbolts*",
    overview: "After finding themselves ensnared in a death trap, seven disillusioned castoffs must embark on a dangerous mission that will force them to confront the darkest corners of their pasts.",
    poster_path: "/m9EtP1Yrzv6v7dMaC9mRaGhd1um.jpg",
    backdrop_path: "/rthMuZfFv4fqEU4JVbgSW9wQ8rs.jpg",
    release_date: "2025-04-30",
    original_language: "en",
    tagline: "Everyone deserves a second shot.",
    genres: [{ id: 28, name: "Action" }, { id: 878, name: "Science Fiction" }, { id: 12, name: "Adventure" }],
    casts: castSetB,
    vote_average: 7.4,
    runtime: 127,
  },
  {
    _id: "575265",
    title: "Mission: Impossible - The Final Reckoning",
    overview: "Ethan Hunt and team continue their search for the terrifying AI known as the Entity — which has infiltrated intelligence networks all over the globe.",
    poster_path: "/z53D72EAOxGRqdr7KXXWp9dJiDe.jpg",
    backdrop_path: "/1p5aI299YBnqrEEvVGJERk2MXXb.jpg",
    release_date: "2025-05-17",
    original_language: "en",
    tagline: "Our lives are the sum of our choices.",
    genres: [{ id: 28, name: "Action" }, { id: 12, name: "Adventure" }, { id: 53, name: "Thriller" }],
    casts: castSetB,
    vote_average: 7.0,
    runtime: 170,
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(`${process.env.MONGODB_URI}/quickshow`);
    console.log("Connected to DB for seeding...");

    // Clear existing data
    await Movie.deleteMany({});
    await Show.deleteMany({});
    console.log("Cleared existing movies and shows.");

    // Insert movies
    await Movie.insertMany(movies);
    console.log(`Inserted ${movies.length} movies.`);

    // Create shows for the next 5 days with multiple time slots and INR prices
    const shows = [];
    const prices = [200, 250, 300, 350, 250, 300]; // INR prices per movie

    for (let dayOffset = 0; dayOffset < 5; dayOffset++) {
      const showDate = new Date();
      showDate.setDate(showDate.getDate() + dayOffset);

      const timeSlots = [
        { hours: 10, minutes: 0 },
        { hours: 14, minutes: 30 },
        { hours: 18, minutes: 0 },
        { hours: 21, minutes: 30 },
      ];

      movies.forEach((movie, movieIndex) => {
        timeSlots.forEach((slot) => {
          const showDateTime = new Date(showDate);
          showDateTime.setHours(slot.hours, slot.minutes, 0, 0);

          // Only add future shows
          if (showDateTime > new Date()) {
            shows.push({
              movie: movie._id,
              showDateTime,
              showPrice: prices[movieIndex],
              occupiedSeats: {},
            });
          }
        });
      });
    }

    await Show.insertMany(shows);
    console.log(`Inserted ${shows.length} shows with INR pricing (₹200-₹350).`);

    console.log("\n✅ Seeding complete! Movies and shows are ready.");
    process.exit();
  } catch (error) {
    console.error("Error seeding DB:", error);
    process.exit(1);
  }
};

seedDB();
