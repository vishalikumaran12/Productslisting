import iphone from "../assets/images/iphone.jpg";
import samsung from "../assets/images/samsung.jpg";
import dell from "../assets/images/dell.jpg";
import hp from "../assets/images/hp.jpg";
import boat from "../assets/images/boat.jpg";
import jbl from "../assets/images/jbl.jpg";
import noise from "../assets/images/noise.jpg";
import sony from "../assets/images/sony.jpg";
const products = [
  {
    id: 1,
    name: "iPhone 15",
    price: 79999,
    category: "Mobile",
    description: "Apple smartphone with A16 Bionic chip.",
    image: iphone
  },
  {
    id: 2,
    name: "Samsung Galaxy S24",
    price: 69999,
    category: "Mobile",
    description: "Flagship Android smartphone with AMOLED display.",
    image: samsung
  },
  {
    id: 3,
    name: "Dell Inspiron 15",
    price: 58999,
    category: "Laptop",
    description: "15.6-inch laptop with Intel Core i5 processor.",
    image: dell
  },
  {
    id: 4,
    name: "HP Pavilion",
    price: 62999,
    category: "Laptop",
    description: "Powerful laptop for work and study.",
    image: hp
  },
  {
    id: 5,
    name: "Boat Airdopes 141",
    price: 1499,
    category: "Accessories",
    description: "Wireless earbuds with long battery life.",
    image: boat
  },
  {
    id: 6,
    name: "JBL Bluetooth Speaker",
    price: 3499,
    category: "Accessories",
    description: "Portable speaker with deep bass.",
    image: jbl
  },
  {
    id: 7,
    name: "Noise Smart Watch",
    price: 2999,
    category: "Wearables",
    description: "Fitness tracking smartwatch with heart-rate monitor.",
    image: noise
  },
  {
    id: 8,
    name: "Sony Headphones",
    price: 4999,
    category: "Accessories",
    description: "Noise-cancelling over-ear headphones.",
    image: sony
  }
];

export default products;