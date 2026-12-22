// The catalogue. Edit collections, variants, copy and photos here.
// Names, codes, materials and notes are placeholders.
import cognac from "../assets/chelsea-cognac.png";
import mahogany from "../assets/chelsea-mahogany.jpg";
import espresso from "../assets/chelsea-espresso.jpg";
import noir from "../assets/chelsea-noir.jpg";
import suede from "../assets/chelsea-suede.jpg";
import lugWalnut from "../assets/lug-walnut.jpg";
import lugNoir from "../assets/lug-noir.jpg";
import buckleWalnut from "../assets/buckle-walnut.jpg";
import buckleNoir from "../assets/buckle-noir.jpg";

export { cognac as HERO_IMG };

// pos = which part of the photo stays visible when it is cropped
export const COLLECTIONS = [
  {
    id: "chelsea",
    name: "Chelsea",
    tagline: "The everyday classic.",
    desc: "Pull-on ankle boots with elastic side gussets and a clean, quiet profile. Dress them up, dress them down, wear them every week.",
    specs: [["Leather", "Full-grain calf"], ["Build", "Goodyear welt"], ["Sole", "Leather or rubber"]],
    variants: [
      { code: "CU-101", name: "Mahogany", note: "High-shine burnished calf", color: "#6b2e1e", img: mahogany, pos: "50% 55%" },
      { code: "CU-102", name: "Cognac", note: "Hand-patinated in warm tones", color: "#a8552a", img: cognac, pos: "50% 50%" },
      { code: "CU-103", name: "Espresso", note: "Deep matte brown", color: "#3a251b", img: espresso, pos: "50% 55%" },
      { code: "CU-104", name: "Noir", note: "Black calf, black welt", color: "#14110f", img: noir, pos: "50% 60%" },
      { code: "CU-105", name: "Tobacco Suede", note: "Soft, napped suede", color: "#8a5a35", img: suede, pos: "50% 0%" },
    ],
  },
  {
    id: "lug",
    name: "Lug",
    tagline: "Built for the long walk.",
    desc: "The same easy Chelsea shape on a chunky lugged sole. More grip, more height, more attitude.",
    specs: [["Leather", "Smooth full-grain"], ["Build", "Cemented, stitched"], ["Sole", "Rubber lug"]],
    variants: [
      { code: "CU-201", name: "Walnut", note: "Rich brown, burnished toe", color: "#5a3a28", img: lugWalnut, pos: "50% 50%" },
      { code: "CU-202", name: "Noir", note: "Black on black", color: "#14110f", img: lugNoir, pos: "50% 55%" },
    ],
  },
  {
    id: "buckle",
    name: "Buckle",
    tagline: "A small detail that says a lot.",
    desc: "Smooth, slim boots with a cross strap and metal buckle. Sharp enough for work, easy enough for the weekend.",
    specs: [["Leather", "Smooth calf"], ["Build", "Blake stitch"], ["Hardware", "Polished metal"]],
    variants: [
      { code: "CU-301", name: "Walnut", note: "Brown calf, brass buckle", color: "#5b3524", img: buckleWalnut, pos: "50% 50%" },
      { code: "CU-302", name: "Noir", note: "Black calf, gunmetal buckle", color: "#14110f", img: buckleNoir, pos: "50% 45%" },
    ],
  },
];

export const TICKER = ["Full-grain leather", "Goodyear welted", "Hand-burnished", "Built to resole", "Made to be lived in"];

export const CRAFT = [
  ["Select", "Full-grain hides chosen for an even, living grain."],
  ["Cut", "Each panel cut by hand to follow the leather, not fight it."],
  ["Weld", "Stitched to the sole with a welt, so the boot can be resoled for years."],
  ["Burnish", "Finished by hand until the leather glows from within."],
];