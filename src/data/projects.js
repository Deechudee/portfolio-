// Restaurant Images
import restaurantHome from "../assets/images/projects/restaurant/home.png";
import restaurantDetails from "../assets/images/projects/restaurant/details.png";
import restaurantBooking from "../assets/images/projects/restaurant/booking.png";
import restaurantDashboard from "../assets/images/projects/restaurant/dashboard.png";

// Hotel Images
import hotelHome from "../assets/images/projects/hotel/main.png";
import hotelBooking from "../assets/images/projects/hotel/customer.png";
import hotelRoom from "../assets/images/projects/hotel/room2.png";
import hotelStaff from "../assets/images/projects/hotel/staff1.png";

// GI Images
import gastroPrediction from "../assets/images/projects/gastro/upload.png";
import gastroAdmin from "../assets/images/projects/gastro/admin.jpeg";
import gastroDashboard from "../assets/images/projects/gastro/dashboard.png";
import gastroChatbot from "../assets/images/projects/gastro/chatbot.png";


const projects = [
  {
    id: 1,
    title: "Restaurant Booking System",
    description:
      "A MERN Stack application that allows users to reserve restaurant tables with secure JWT authentication and role-based access.",
    tech: ["React", "Node.js", "Express", "MongoDB"],

    features: [
      "JWT Authentication",
      "Role-based Login",
      "Restaurant Management",
      "Booking System",
      "Reviews",
    ],

    images: [
      restaurantHome,
      restaurantDetails,
      restaurantBooking,
      restaurantDashboard,
    ],

    github: "https://github.com/Deechudee/Restaurant-Table-Booking-System",
  },

  {
    id: 2,
    title: "Hotel Management System",
    description:
      "Python and MySQL based hotel booking system with CRUD operations and customer management.",

    tech: ["Python", "MySQL"],

    features: [
      "Room Booking",
      "Customer Management",
      "Billing",
      "CRUD Operations",
    ],

    images: [hotelHome, hotelBooking,hotelRoom,hotelStaff],

    github: "https://github.com/Deechudee/Hotel-management-system",
    live: "#",
  },

  {
    id: 3,
    title: "GI Abnormality Detection",
    description:
      "Deep learning model using CNN and Grad-CAM for gastrointestinal abnormality detection.",

    tech: ["Python", "TensorFlow", "OpenCV"],

    features: [
      "CNN Model",
      "92% Accuracy",
      "Grad-CAM",
      "Medical Image Classification",
    ],

    images: [gastroPrediction,gastroAdmin,gastroDashboard,gastroChatbot ],

    github: "https://github.com/ancita269/Gastrointestinal-abnormality-Detection-using-CNN-and-EWT-along-with-Grad-CAM",
    live: "#",
  },
];

export default projects;