export const business = {
  name: "EREngineers",

  tagline: "Professional Air Conditioning Solutions",

  description:
    "Professional air conditioner servicing, installation, repairs and rentals for homes and businesses in Sri Lanka.",

  phone: "+94773878080",
  phoneDisplay: "+94 77 387 8080",

  secondaryPhone: "+94729729723",
  secondaryPhoneDisplay: "+94 72 972 9723",

  whatsapp: "94773878080",

  email: "erengineersere@gmail.com",

  address: "Koralawella, Moratuwa, Sri Lanka",

  locality: "Moratuwa",
  region: "Western Province",
  country: "Sri Lanka",

  openingHours: "Mon - Sat: 8:00 AM - 6:00 PM",

  foundedYear: 2004,

  experienceLabel: "20+",

  historyLabel: "Established in 2004",

  logo: "/images/main-logo.jpg",

  googleMapsPlaceId: "",

  googleMapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d446.75576497693214!2d79.8908630308249!3d6.758191667607711!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2slk!4v1796223634885!5m2!1sen!2slk",
};

export const serviceAreas = [
  "Moratuwa",
  "Colombo",
  "Dehiwala",
  "Mount Lavinia",
  "Gampaha",
  "Kalutara",
  "Negombo",
];

export const serviceAreaDescription =
  "We currently provide air conditioning services in the following areas. If your location is not listed, please contact our team to discuss service availability.";

export const navigation = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Services",
    href: "/services",
  },
  {
    label: "AC Rentals",
    href: "/rental",
  },
  {
    label: "About Us",
    href: "/about",
  },
  {
    label: "Blog",
    href: "/blog",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

export const getWhatsAppUrl = (
  message = "Hello, I would like to inquire about your AC services.",
) => {
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(
    message,
  )}`;
};
