const products = [
  {
    id: 1,
    name: "Silk Button Down",
    fabric: "100% Silk",
    price: "$120.00",
    description: "A refined silk button-down with a smooth finish, perfect for effortless everyday elegance.",
    image: "https://images.unsplash.com/photo-1606996476023-2c60524a0f4d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGtvcmVhbiUyMHdvbWVuJTIwZHJlc3Nlc3xlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 2,
    name: "Classic Linen Shirt",
    fabric: "100% Linen",
    price: "$95.00",
    description: "A lightweight linen shirt designed for a relaxed, breathable, and timeless look.",
    image: "https://plus.unsplash.com/premium_photo-1664476946415-19cdad721c53?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGtvcmVhbiUyMHdvbWVuJTIwZHJlc3Nlc3xlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 3,
    name: "Soft Knit Sweater",
    fabric: "Cotton Knit",
    price: "$85.00",
    description: "A cozy cotton-knit sweater offering soft comfort with a clean and versatile silhouette.",
    image: "https://images.unsplash.com/photo-1651047582263-71fe3ee629f6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8a29yZWFuJTIwd29tZW4lMjBkcmVzc2VzfGVufDB8fDB8fHww"
  },
  {
    id: 4,
    name: "Satin Midi Dress",
    fabric: "Premium Satin",
    price: "$145.00",
    description: "A graceful satin midi dress with a fluid finish, ideal for polished occasions and evenings.",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    name: "Oversized Blazer",
    fabric: "Wool Blend",
    price: "$165.00",
    description: "A structured oversized blazer that adds a sophisticated layer to both casual and formal outfits.",
    image: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    name: "Ribbed Cardigan",
    fabric: "Cotton Blend",
    price: "$78.00",
    description: "A soft ribbed cardigan with a comfortable fit that works beautifully for everyday layering.",
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 7,
    name: "Pleated Maxi Skirt",
    fabric: "Polyester Crepe",
    price: "$110.00",
    description: "A flowing pleated maxi skirt with elegant movement and a flattering, feminine silhouette.",
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 8,
    name: "Relaxed Cotton Tee",
    fabric: "100% Cotton",
    price: "$55.00",
    description: "A classic relaxed-fit cotton tee made for comfortable, effortless everyday styling.",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 9,
    name: "Tailored Wide-Leg Pants",
    fabric: "Wool Blend",
    price: "$115.00",
    description: "Elegant wide-leg pants with a tailored finish that brings structure and ease to your wardrobe.",
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 10,
    name: "Floral Wrap Dress",
    fabric: "Viscose",
    price: "$130.00",
    description: "A charming floral wrap dress with a lightweight feel and an effortlessly flattering shape.",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 11,
    name: "Minimalist Trench Coat",
    fabric: "Cotton Twill",
    price: "$185.00",
    description: "A clean-lined trench coat with a minimalist design that adds timeless sophistication to any outfit.",
    image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 12,
    name: "Textured Knit Top",
    fabric: "Cotton & Wool",
    price: "$72.00",
    description: "A beautifully textured knit top combining soft fibers with a cozy and polished appearance.",
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 13,
    name: "Elegant Evening Dress",
    fabric: "Silk Blend",
    price: "$195.00",
    description: "An elegant silk-blend evening dress designed with a refined finish for special occasions.",
    image: "https://images.unsplash.com/photo-1568251188392-ae32f898cb3b?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 14,
    name: "Classic Denim Jacket",
    fabric: "100% Denim",
    price: "$105.00",
    description: "A timeless denim jacket with a versatile design that complements casual looks year-round.",
    image: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 15,
    name: "Flowy Chiffon Blouse",
    fabric: "Chiffon",
    price: "$88.00",
    description: "A lightweight chiffon blouse with a graceful flow, perfect for adding a delicate touch to your look.",
    image: "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 16,
    name: "Soft Lounge Set",
    fabric: "Modal Blend",
    price: "$125.00",
    description: "A soft modal-blend lounge set designed for relaxed comfort without compromising on style.",
    image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 17,
    name: "Structured Cotton Dress",
    fabric: "Cotton Poplin",
    price: "$135.00",
    description: "A polished cotton poplin dress featuring a structured shape and crisp, sophisticated finish.",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 18,
    name: "Classic Wool Coat",
    fabric: "100% Wool",
    price: "$220.00",
    description: "A warm and timeless wool coat with a classic silhouette designed for elegant cold-weather styling.",
    image: "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 19,
    name: "Satin Cowl Top",
    fabric: "Silky Satin",
    price: "$82.00",
    description: "A silky satin cowl top with a soft drape that creates an elegant and effortless finish.",
    image: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 20,
    name: "Relaxed Linen Trousers",
    fabric: "100% Linen",
    price: "$108.00",
    description: "Relaxed linen trousers offering breathable comfort with a clean, sophisticated everyday silhouette.",
    image: "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?auto=format&fit=crop&w=600&q=80"
  }
];

export default products;