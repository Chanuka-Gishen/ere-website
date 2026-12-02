import { business } from "@/constants/business";
import { services } from "@/data/services";

export const aboutData = {
  story: {
    label: "Our Story",

    title: "Engineering better cooling",

    highlight: `since ${business.foundedYear}.`,

    paragraphs: [
      `Established in ${business.foundedYear}, EREngineers brings more than two decades of industry experience to air conditioning services in Sri Lanka.`,

      "Based in Moratuwa, we provide air conditioner installation, servicing, preventive maintenance, repairs, relocation and rental solutions for residential and commercial customers.",

      "Our approach combines practical technical knowledge, careful assessment and a commitment to dependable workmanship. We understand that every property has different cooling requirements, which is why we focus on providing solutions suited to each customer's equipment, environment and budget.",

      "From maintaining a single residential air conditioner to supporting commercial cooling requirements and temporary event spaces, our objective remains the same — to help our customers enjoy reliable and comfortable indoor environments.",
    ],

    image: "/images/about/erengineers-about-story-hero-two-males.webp",

    imageAlt:
      "Air conditioning technician with professional servicing equipment",
  },

  statistics: [
    {
      value: String(business.foundedYear),

      label: "Year Established",

      description: "Our journey began",
    },
    {
      value: business.experienceLabel,

      label: "Years of Experience",

      description: "Air conditioning industry",
    },
    {
      value: String(services.length),

      label: "Core Service Categories",

      description: "Complete cooling solutions",
    },
  ],

  mission: {
    title: "Our Mission",

    description:
      "To provide dependable, efficient and professional air conditioning solutions through technical expertise, responsible workmanship and a commitment to customer satisfaction.",

    features: [
      "Deliver dependable air conditioning services",
      "Understand individual customer requirements",
      "Maintain responsible workmanship standards",
    ],
  },

  vision: {
    title: "Our Vision",

    description:
      "To become a trusted name in Sri Lanka's air conditioning industry by continuously improving our technical capabilities, service quality and customer experience.",

    features: [
      "Build lasting customer relationships",
      "Adapt to evolving cooling technologies",
      "Support efficient and reliable cooling solutions",
    ],
  },

  values: [
    {
      icon: "history",

      title: "Industry Experience",

      description: `Established in ${business.foundedYear}, our business brings years of practical experience to residential and commercial air conditioning requirements.`,
    },
    {
      icon: "wrench",

      title: "Technical Expertise",

      description:
        "We focus on understanding equipment requirements, identifying technical problems and delivering suitable installation and maintenance solutions.",
    },
    {
      icon: "shield",

      title: "Quality Workmanship",

      description:
        "We recognize the importance of careful installation, appropriate maintenance procedures and thorough system inspections.",
    },
    {
      icon: "handshake",

      title: "Customer Commitment",

      description:
        "We aim to understand each customer's requirements and communicate practical service recommendations clearly.",
    },
    {
      icon: "snowflake",

      title: "Complete Cooling Solutions",

      description:
        "From installation and repairs to preventive maintenance and temporary AC rentals, we provide a range of air conditioning services.",
    },
    {
      icon: "clipboard",

      title: "Professional Service",

      description:
        "Our service approach emphasizes planning, equipment assessment, responsible execution and operational testing.",
    },
  ],

  commitment: [
    {
      title: "Understanding Your Requirements",

      description:
        "Assessing your cooling needs, equipment condition and property requirements before recommending a solution.",
    },
    {
      title: "Transparent Communication",

      description:
        "Discussing the required work, estimated charges and available service arrangements before proceeding.",
    },
    {
      title: "Responsible Workmanship",

      description:
        "Considering equipment specifications, installation conditions and appropriate technical procedures.",
    },
    {
      title: "Long-Term Performance",

      description:
        "Encouraging suitable maintenance practices that support reliable cooling and equipment performance.",
    },
  ],
};
