const menProducts = [
    {
        id: 1,
        name: "Classic Oxford Shirt",
        fabric: "100% Cotton",
        price: "$85.00",
        description: "A timeless Oxford shirt with a clean tailored fit, perfect for both polished and casual looks.",
        image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        name: "Relaxed Linen Shirt",
        fabric: "100% Linen",
        price: "$95.00",
        description: "A lightweight linen shirt with a relaxed silhouette designed for effortless warm-weather style.",
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        name: "Tailored Wool Blazer",
        fabric: "Wool Blend",
        price: "$175.00",
        description: "A refined tailored blazer with a structured silhouette that brings sophistication to any outfit.",
        image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        name: "Minimal Knit Polo",
        fabric: "Cotton Knit",
        price: "$88.00",
        description: "A modern knitted polo with a clean finish that works effortlessly for smart-casual occasions.",
        image: "https://images.unsplash.com/photo-1677126748891-e5f59cfc992d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDR8fGtvcmVhbiUyMGZhc2hpb258ZW58MHx8MHx8fDA%3D"
    },
    {
        id: 5,
        name: "Straight Leg Trousers",
        fabric: "Wool Blend",
        price: "$105.00",
        description: "Clean-cut straight-leg trousers designed with a comfortable fit and sophisticated drape.",
        image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        name: "Textured Overshirt",
        fabric: "Cotton Twill",
        price: "$110.00",
        description: "A versatile textured overshirt that adds depth and structure to relaxed everyday outfits.",
        image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 7,
        name: "Premium Crewneck",
        fabric: "Organic Cotton",
        price: "$78.00",
        description: "A minimalist crewneck sweater with a soft finish and relaxed fit for everyday comfort.",
        image: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 8,
        name: "Classic Denim Jacket",
        fabric: "Cotton Denim",
        price: "$115.00",
        description: "A timeless denim jacket with a structured yet comfortable silhouette for effortless layering.",
        image: "https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 9,
        name: "Merino Wool Sweater",
        fabric: "Merino Wool",
        price: "$125.00",
        description: "A refined merino wool sweater offering lightweight warmth with a sophisticated minimalist look.",
        image: "https://images.unsplash.com/photo-1610652492500-ded49ceeb378?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 10,
        name: "Relaxed Chinos",
        fabric: "Cotton Stretch",
        price: "$82.00",
        description: "Comfortable relaxed chinos with a contemporary silhouette that transitions from casual to smart.",
        image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 11,
        name: "Suede Bomber Jacket",
        fabric: "Suede",
        price: "$195.00",
        description: "A luxurious suede bomber jacket featuring a clean silhouette and timeless character.",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 12,
        name: "Striped Resort Shirt",
        fabric: "Linen Blend",
        price: "$92.00",
        description: "A relaxed striped shirt with an airy construction inspired by effortless resort dressing.",
        image: "https://images.unsplash.com/photo-1610652492500-ded49ceeb378?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 13,
        name: "Structured Overcoat",
        fabric: "Wool Blend",
        price: "$210.00",
        description: "A sophisticated long overcoat with a structured silhouette designed for elevated cold-weather dressing.",
        image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 14,
        name: "Heavyweight Hoodie",
        fabric: "French Terry Cotton",
        price: "$89.00",
        description: "A premium heavyweight hoodie with a relaxed fit and understated minimalist design.",
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 15,
        name: "Pleated Dress Trousers",
        fabric: "Wool Blend",
        price: "$112.00",
        description: "Elegant pleated trousers featuring a relaxed leg and refined tailoring for modern formal looks.",
        image: "https://images.unsplash.com/photo-1692048098453-109979b87e10?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzB8fGtvcmVhbiUyMGZhc2hpb258ZW58MHx8MHx8fDA%3D"
    },
    {
        id: 16,
        name: "Corduroy Overshirt",
        fabric: "Cotton Corduroy",
        price: "$108.00",
        description: "A richly textured corduroy overshirt that adds warmth and character to layered outfits.",
        image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 17,
        name: "Minimalist Polo Shirt",
        fabric: "Pima Cotton",
        price: "$72.00",
        description: "A premium polo shirt with a streamlined silhouette and exceptionally soft everyday feel.",
        image: "https://images.unsplash.com/photo-1627225924765-552d49cf47ad?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 18,
        name: "Utility Cargo Trousers",
        fabric: "Cotton Ripstop",
        price: "$98.00",
        description: "Contemporary cargo trousers combining practical details with a clean modern silhouette.",
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 19,
        name: "Leather Biker Jacket",
        fabric: "Genuine Leather",
        price: "$225.00",
        description: "A sleek leather jacket with a classic silhouette and understated detailing for a confident look.",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 20,
        name: "Relaxed Cotton Henley",
        fabric: "100% Cotton",
        price: "$65.00",
        description: "A comfortable cotton Henley with subtle detailing and a relaxed silhouette for everyday wear.",
        image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=600&q=80"
    }
];

export default menProducts