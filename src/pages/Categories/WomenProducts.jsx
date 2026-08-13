const womenProducts = [
    {
        id: 1,
        name: "Silk Button Down",
        fabric: "100% Silk",
        price: "$120.00",
        description: "A refined silk button-down with a relaxed silhouette, perfect for effortless everyday elegance.",
        image: "https://images.unsplash.com/photo-1605763240000-7e93b172d754?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        name: "Satin Midi Dress",
        fabric: "Satin",
        price: "$145.00",
        description: "A graceful satin midi dress with a fluid silhouette designed for sophisticated occasions.",
        image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        name: "Ribbed Knit Cardigan",
        fabric: "Cotton Knit",
        price: "$89.00",
        description: "A soft ribbed cardigan with a timeless shape that layers beautifully throughout the season.",
        image: "https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        name: "Pleated Midi Skirt",
        fabric: "Polyester Blend",
        price: "$78.00",
        description: "A flowing pleated midi skirt that brings graceful movement and a polished finish to any outfit.",
        image: "https://plus.unsplash.com/premium_photo-1667520043080-53dcca77e2aa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8a29yZWFuJTIwZmFzaGlvbnxlbnwwfHwwfHx8MA%3D%3D"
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
        name: "Linen Wrap Dress",
        fabric: "Linen Blend",
        price: "$110.00",
        description: "A lightweight wrap dress with a flattering silhouette and relaxed feel for warm-weather days.",
        image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 7,
        name: "Cashmere Turtleneck",
        fabric: "Cashmere Blend",
        price: "$135.00",
        description: "A luxurious turtleneck sweater with a clean silhouette and exceptionally soft feel.",
        image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 8,
        name: "Floral Maxi Dress",
        fabric: "Viscose",
        price: "$125.00",
        description: "A romantic floral maxi dress featuring a flowing silhouette designed for an effortlessly feminine look.",
        image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 9,
        name: "Wide Leg Trousers",
        fabric: "Crepe Blend",
        price: "$95.00",
        description: "Elegant wide-leg trousers with a fluid drape that transitions easily from workwear to evening style.",
        image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 10,
        name: "Tailored Vest",
        fabric: "Suiting Fabric",
        price: "$82.00",
        description: "A modern tailored vest with a structured finish that creates a polished contemporary look.",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 11,
        name: "Soft Knit Sweater",
        fabric: "Wool Blend",
        price: "$92.00",
        description: "A cozy minimalist sweater with a relaxed fit, ideal for understated everyday styling.",
        image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 12,
        name: "Pleated Blouse",
        fabric: "Chiffon",
        price: "$74.00",
        description: "An airy pleated blouse with delicate detailing that adds elegance to both casual and formal outfits.",
        image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 13,
        name: "Denim Midi Skirt",
        fabric: "Cotton Denim",
        price: "$68.00",
        description: "A contemporary denim midi skirt combining classic utility with a feminine silhouette.",
        image: "https://plus.unsplash.com/premium_photo-1682095763838-0ca2593193bd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGtvcmVhbiUyMGZhc2hpb258ZW58MHx8MHx8fDA%3D"
    },
    {
        id: 14,
        name: "Satin Slip Dress",
        fabric: "Silk Satin",
        price: "$118.00",
        description: "A sleek satin slip dress with delicate straps and an elegant fluid silhouette.",
        image: "https://images.unsplash.com/photo-1750273450611-2915c5dd79f4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjN8fGtvcmVhbiUyMGZhc2hpb258ZW58MHx8MHx8fDA%3D"
    },
    {
        id: 15,
        name: "Cropped Tweed Jacket",
        fabric: "Tweed",
        price: "$142.00",
        description: "A sophisticated cropped tweed jacket that brings timeless texture to contemporary outfits.",
        image: "https://images.unsplash.com/photo-1553073258-70edc90900bf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzh8fGtvcmVhbiUyMGZhc2hpb258ZW58MHx8MHx8fDA%3D"
    },
    {
        id: 16,
        name: "Flowy Chiffon Dress",
        fabric: "Chiffon",
        price: "$132.00",
        description: "A lightweight chiffon dress with an elegant flowing shape designed for graceful movement.",
        image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 17,
        name: "Relaxed Linen Pants",
        fabric: "100% Linen",
        price: "$86.00",
        description: "Breathable linen trousers with a relaxed fit that keeps warm-weather dressing effortless.",
        image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 18,
        name: "Elegant Knit Dress",
        fabric: "Viscose Knit",
        price: "$105.00",
        description: "A refined knit dress with a clean silhouette that balances comfort with modern elegance.",
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 19,
        name: "Classic Trench Coat",
        fabric: "Cotton Gabardine",
        price: "$178.00",
        description: "A timeless trench coat with a sophisticated structure and versatile neutral styling.",
        image: "https://images.unsplash.com/photo-1544957992-20514f595d6f?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 20,
        name: "Ruffle Sleeve Top",
        fabric: "Cotton Blend",
        price: "$69.00",
        description: "A feminine top featuring subtle ruffle sleeves and a relaxed silhouette for effortless everyday style.",
        image: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=600&q=80"
    }
];

export default womenProducts