// Import course images
import course1 from "../assets/course1.png";
import course2 from "../assets/course2.png";
import course3 from "../assets/course3.jpg";
import course4 from "../assets/course4.jpg";

// Import company logos
import logoAmazon from "../assets/logo-amazon.png";
import logoGoogle from "../assets/logo-google.png";
import logoMicrosoft from "../assets/logo-micosoft.png";
import logoSpotify from "../assets/logo-spotify.png";

// Tabs
export const categoriesTabs = [
  "Development",
  "Business",
  "Finance & Accounting",
  "IT & Software",
  "Office Productivity",
  "Personal Development",
];

// Courses
export const featuredCourses = [
  {
    id: 1,
    title: "Python for Beginners",
    author: "John Smith",
    rating: 4.7,
    people: "52,721",
    price: "$19.99",
    image: course1,
  },
  {
    id: 2,
    title: "Web Development Bootcamp",
    author: "Sarah Lee",
    rating: 4.8,
    people: "112,201",
    price: "$24.99",
    image: course2,
  },
  {
    id: 3,
    title: "Data Science from Zero",
    author: "Michael Yu",
    rating: 4.6,
    people: "88,010",
    price: "$29.99",
    image: course3,
  },
  {
    id: 4,
    title: "Excel Complete Course",
    author: "Emily Wong",
    rating: 4.5,
    people: "32,192",
    price: "$14.99",
    image: course4,
  },
];

// AI Section
export const aiSectionData = {
  title: "Learn with AI-powered tools",
  description: "Our AI tools help you find courses, get recommendations, and learn faster.",
  features: [
    { id: 1, text: "Personalized suggestions", checked: true },
    { id: 2, text: "Smart reminders", checked: true },
    { id: 3, text: "AI-powered exercises", checked: true },
  ],
  cta: "Try AI Features",
  price: "Free",
};

// Trusted companies
export const trustedCompanies = [
  { id: 1, name: "Amazon", logo: logoAmazon },
  { id: 2, name: "Google", logo: logoGoogle },
  { id: 3, name: "Microsoft", logo: logoMicrosoft },
  { id: 4, name: "Spotify", logo: logoSpotify },
];
