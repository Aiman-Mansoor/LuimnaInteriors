import { FaLightbulb, FaMedal, FaUsers } from "react-icons/fa";
import { assets } from "./assets";

export const homePageData = {
  hero: {
    badge: "Award-Winning Design Studio",
    title: {
      normal: "Where",
      highlight: "Inspired Spaces",
      end: "Come to Life",
    },
    description:
      "We craft interiors that blend elegance with function — transforming every room into a space that feels uniquely, beautifully yours.",

    stats: [
      { value: "400+", label: "Projects Completed" },
      { value: "15+", label: "Years Experience" },
      { value: "98%", label: "Client Satisfaction" },
    ],
    image: {
      src: assets.heroImg,
      alt: "Luxury Interior Design by Lumina Interiors",
    },
  },

  features: {
    title: "Premium Design Solutions",
    subtitle:
      "We blend creativity with functionality to deliver exceptional interior experiences tailored to your lifestyle.",
    items: [
      {
        icon: FaLightbulb,
        title: "Innovative Design",
        description:
          "Cutting-edge concepts tailored to your specific needs, taste, and personality.",
      },
      {
        icon: FaUsers,
        title: "Client-Centric Approach",
        description:
          "Your vision drives every decision we make, from first sketch to final reveal.",
      },
      {
        icon: FaMedal,
        title: "Award-Winning Quality",
        description:
          "Internationally recognised for excellence in design and craftsmanship.",
      },
    ],
  },

  testimonials: {
    title: "What Our Clients Say",
    subtitle:
      "Hear from homeowners who transformed their living spaces with Lumina Interiors.",
    items: [
      {
        name: "Sarah Johnson",
        role: "Homeowner, Malibu",
        image: assets.user1Img,
        rating: 5,
        quote:
          "Lumina Interiors transformed our vision into a stunning, timeless reality.",
      },
      {
        name: "Michael Chen",
        role: "Real Estate Developer",
        image: assets.user2Img,
        rating: 5,
        quote:
          "Their 3D models helped us secure investors and far exceeded our expectations.",
      },
      {
        name: "Priya Sharma",
        role: "Interior Design Client",
        image: assets.user3Img,
        rating: 4.5,
        quote:
          "Beautiful, sustainable design that also reduced our energy bills. Incredible team.",
      },
    ],
  },
};