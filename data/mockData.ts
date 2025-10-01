
import { Product } from '../types';

// The product descriptions are crafted to resemble creative outputs from a generative AI model like Gemini.
export const products: Product[] = [
  {
    id: 1,
    name: "Gojo Satoru 1/7 Scale Figure",
    series: "Jujutsu Kaisen",
    category: "Figures",
    price: 189.99,
    description: "Capture the overwhelming presence of the strongest sorcerer, Gojo Satoru. This 1/7 scale figure perfectly renders his confident smirk and iconic blindfold, with translucent parts used for his hair to create a realistic texture. The 'Hollow Purple' technique is dynamically sculpted with brilliant effect parts, making it a centerpiece for any collection.",
    images: ["https://picsum.photos/seed/jujutsu1/800/800", "https://picsum.photos/seed/jujutsu2/800/800"],
    stock: 15,
    rating: 4.9,
    reviews: [
      { id: 1, author: "Kenji", rating: 5, comment: "The detail is insane! Worth every penny.", date: "2023-10-15" }
    ]
  },
  {
    id: 2,
    name: "Eren Yeager: Attack Titan Ver.",
    series: "Attack on Titan",
    category: "Figures",
    price: 220.50,
    description: "Feel the earth tremble with this masterfully crafted figure of Eren Yeager in his Attack Titan form. The raw power and rage are palpable in the detailed muscle sculpt and ferocious expression. Standing at an imposing 30cm, this figure features a diorama base depicting a crumbling cityscape, immersing you in the world of Attack on Titan.",
    images: ["https://picsum.photos/seed/aot1/800/800", "https://picsum.photos/seed/aot2/800/800"],
    stock: 8,
    rating: 4.8,
    reviews: [
       { id: 2, author: "MikasaFan", rating: 5, comment: "Absolutely breathtaking. A must-have for any AOT fan.", date: "2023-11-01" }
    ]
  },
  {
    id: 3,
    name: "Wano Country Luffy Poster",
    series: "One Piece",
    category: "Posters",
    price: 24.99,
    description: "A high-quality, vibrant wall scroll featuring Monkey D. Luffy in his Wano Country samurai attire. Printed on durable, fade-resistant fabric, this poster captures the dynamic art style of the Wano arc, bringing the adventure of the high seas right into your room.",
    images: ["https://picsum.photos/seed/onepiece1/800/800"],
    stock: 50,
    rating: 4.7,
    reviews: []
  },
  {
    id: 4,
    name: "Nezuko Kamado Nendoroid",
    series: "Demon Slayer",
    category: "Figures",
    price: 65.00,
    description: "The adorable demon-turned-heroine, Nezuko Kamado, joins the Nendoroid series! She comes with two face plates—a gentle standard expression and a fierce demon expression. Her signature box is included as an optional part, which can be carried by Nendoroid Tanjiro (sold separately).",
    images: ["https://picsum.photos/seed/demon1/800/800", "https://picsum.photos/seed/demon2/800/800"],
    stock: 25,
    rating: 4.9,
    reviews: []
  },
   {
    id: 5,
    name: "Akatsuki Cloud Beanie",
    series: "Naruto Shippuden",
    category: "Merchandise",
    price: 19.99,
    description: "Stay warm and stylish while representing the most infamous organization in the shinobi world. This soft, comfortable beanie is embroidered with the iconic red Akatsuki cloud, making it a subtle yet powerful statement piece for any Naruto fan.",
    images: ["https://picsum.photos/seed/naruto1/800/800"],
    stock: 100,
    rating: 4.6,
    reviews: []
  },
  {
    id: 6,
    name: "Fullmetal Alchemist Pocket Watch",
    series: "Fullmetal Alchemist",
    category: "Merchandise",
    price: 35.00,
    description: "A stunning, fully functional replica of Edward Elric's State Alchemist pocket watch. Engraved with 'Don't forget 3.Oct.11', this steel watch is a timeless piece of memorabilia for any fan of the epic tale of brotherhood and alchemy.",
    images: ["https://picsum.photos/seed/fma1/800/800", "https://picsum.photos/seed/fma2/800/800"],
    stock: 40,
    rating: 4.8,
    reviews: []
  },
  {
    id: 7,
    name: "Spirited Away Soot Sprite Plush",
    series: "Studio Ghibli",
    category: "Merchandise",
    price: 18.00,
    description: "Bring home the magic of Studio Ghibli with this incredibly soft and cute Soot Sprite plushie. Complete with tiny arms and legs and holding a piece of star candy, it's the perfect companion for any Ghibli enthusiast.",
    images: ["https://picsum.photos/seed/ghibli1/800/800"],
    stock: 75,
    rating: 5.0,
    reviews: []
  },
  {
    id: 8,
    name: "Berserk Guts 'Dragon Slayer' Poster",
    series: "Berserk",
    category: "Posters",
    price: 29.99,
    description: "A dark and atmospheric poster depicting the Black Swordsman, Guts, wielding his colossal Dragon Slayer sword. This high-resolution print captures the grim determination and raw intensity of Kentaro Miura's masterpiece. A must for any seinen manga aficionado.",
    images: ["https://picsum.photos/seed/berserk1/800/800"],
    stock: 30,
    rating: 4.9,
    reviews: []
  }
];

export const categories = ['Figures', 'Posters', 'Merchandise'];
export const series = ["Jujutsu Kaisen", "Attack on Titan", "One Piece", "Demon Slayer", "Naruto Shippuden", "Fullmetal Alchemist", "Studio Ghibli", "Berserk"];
