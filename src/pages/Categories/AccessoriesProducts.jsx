const accessoriesProducts = [
     {
        id: 1,
        name: "Vintage Signet Ring",
        fabric: "Gold-Plated Stainless Steel",
        price: "$26.00",
        description: "A modern take on a vintage signet silhouette with a softly polished finish and timeless character.",
        image: "https://plus.unsplash.com/premium_photo-1723488392269-7c647bfe929c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8d2hpdGUlMjBib3d8ZW58MHx8MHx8fDA%3D"
    },
    {
        id: 2,
        name: "Luna Crescent Necklace",
        fabric: "Gold-Plated Brass",
        price: "$34.00",
        description: "A fine crescent pendant suspended from a delicate chain for a quiet celestial touch.",
        image: "https://images.unsplash.com/photo-1751603136938-b80e08ac47d7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHdoaXRlJTIwYm93fGVufDB8fDB8fHww"
    },
     {
        id: 3,
        name: "Dewdrop Crystal Earrings",
        fabric: "Gold-Plated Brass & Crystal",
        price: "$29.00",
        description: "Tiny crystal drops that reflect light with every movement while keeping the look delicate.",
        image: "https://images.unsplash.com/photo-1538356023795-f21b3f3bda50?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aGFpciUyMHRpZXxlbnwwfHwwfHx8MA%3D%3D"
    },
    
    {
        id: 4,
        name: "Rose Satin Scrunchie",
        fabric: "Silk-Feel Satin",
        price: "$16.00",
        description: "A softly gathered satin scrunchie that brings an elegant finish to loose ponytails and relaxed updos.",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        name: "Ivory Flower Hair Clip",
        fabric: "Acetate",
        price: "$20.00",
        description: "A sculptural ivory flower clip designed to turn a simple hairstyle into a graceful statement.",
        image: "https://plus.unsplash.com/premium_photo-1661657788827-4f4984bb5f7b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8d29tZW4lMjBhY2Nlc3Nvcmllc3xlbnwwfHwwfHx8MA%3D%3D"
    },
    {
        id: 6,
        name: "Celeste Crystal Hair Comb",
        fabric: "Gold-Tone Metal & Crystal",
        price: "$32.00",
        description: "A fine crystal comb with celestial-inspired detailing, made for elegant buns and special occasions.",
        image: "https://images.unsplash.com/photo-1581674210501-c760093514e8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8d29tZW4lMjBhY2Nlc3NvcmllcyUyMGhhaXJ8ZW58MHx8MHx8fDA%3D"
    },
    {
        id: 7,
        name: "Dainty Pearl Ring",
        fabric: "Gold-Tone Metal & Faux Pearl",
        price: "$24.00",
        description: "A minimal ring centered with a luminous pearl for a timeless and feminine finish.",
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 8,
        name: "Twisted Gold Ring",
        fabric: "Gold-Plated Brass",
        price: "$21.00",
        description: "A softly twisted band that adds texture and warmth while remaining effortlessly minimal.",
        image: "https://images.unsplash.com/photo-1598560917807-1bae44bd2be8?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 9,
        name: "Petal Crystal Ring",
        fabric: "Gold-Tone Metal & Crystal",
        price: "$27.00",
        description: "A delicate floral-inspired ring scattered with tiny crystals that catch the light beautifully.",
        image: "https://media.istockphoto.com/id/2269168328/photo/woman-at-cherry-blossom-festival-tidal-basin-washington-dc-high-key-back-lit.webp?a=1&b=1&s=612x612&w=0&k=20&c=f-2769F_ql5RRnFPrjX2CYvvXaFoM7fHY1O6UOpwrdM="
    },
      {
        id: 10,
        name: "Pearl Ribbon Hair Bow",
        fabric: "Satin & Faux Pearl",
        price: "$28.00",
        description: "A soft satin bow finished with delicate pearls, designed to add a romantic touch to everyday hairstyles.",
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 11,
        name: "Moonlight Pearl Hair Clip",
        fabric: "Acetate & Faux Pearl",
        price: "$22.00",
        description: "An elegant pearl-accented clip inspired by moonlight, perfect for effortlessly swept-back hair.",
        image: "https://images.unsplash.com/photo-1559563458-527698bf5295?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8d29tZW4lMjBhY2Nlc3Nvcmllc3xlbnwwfHwwfHx8MA%3D%3D"
    },
   
    {
        id: 12,
        name: "Pearl Drop Necklace",
        fabric: "Gold-Tone Metal & Faux Pearl",
        price: "$36.00",
        description: "A graceful pendant necklace featuring a softly glowing pearl suspended from a fine chain.",
        image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 13,
        name: "Botanical Pendant",
        fabric: "Gold-Plated Brass",
        price: "$30.00",
        description: "A tiny botanical pendant inspired by pressed leaves, created for understated everyday styling.",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 14,
        name: "Rosé Layered Necklace",
        fabric: "Rose-Gold Plated Brass",
        price: "$39.00",
        description: "A softly layered necklace combining fine chains for an effortless editorial-inspired look.",
        image: "https://plus.unsplash.com/premium_photo-1670445045466-c3c7d3303dc0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8aGFpciUyMHRpZXxlbnwwfHwwfHx8MA%3D%3D"
    },
    {
        id: 15,
        name: "Golden Vine Hair Pin",
        fabric: "Gold-Tone Metal & Crystal",
        price: "$25.00",
        description: "A delicate botanical hair pin with tiny crystal details for a subtle enchanted-garden feel.",
        image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=600&q=80"
    },
   
    {
        id: 16,
        name: "Pearl Petal Earrings",
        fabric: "Gold-Tone Metal & Faux Pearl",
        price: "$31.00",
        description: "Petal-shaped earrings finished with petite pearls for a romantic and polished silhouette.",
        image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 17,
        name: "Golden Meadow Bracelet",
        fabric: "Gold-Plated Brass",
        price: "$27.00",
        description: "A slim botanical-inspired bracelet designed to sit delicately against the wrist.",
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 18,
        name: "Pearl Chain Bracelet",
        fabric: "Faux Pearl & Gold-Tone Chain",
        price: "$33.00",
        description: "A refined combination of petite pearls and a fine chain for an elegant layered look.",
        image: "https://images.unsplash.com/photo-1488893441583-0054a3aca255?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGhhaXIlMjB0aWV8ZW58MHx8MHx8fDA%3D"
    },
    {
        id: 19,
        name: "Velvet Butterfly Clip",
        fabric: "Velvet & Metal",
        price: "$19.00",
        description: "A soft velvet butterfly clip that adds a playful yet sophisticated detail to your hairstyle.",
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 20,
        name: "Antique Bloom Brooch",
        fabric: "Gold-Tone Metal & Crystal",
        price: "$35.00",
        description: "A vintage-inspired floral brooch with subtle crystal accents, perfect for scarves, bags, and jackets.",
        image: "https://media.istockphoto.com/id/2269168328/photo/woman-at-cherry-blossom-festival-tidal-basin-washington-dc-high-key-back-lit.webp?a=1&b=1&s=612x612&w=0&k=20&c=f-2769F_ql5RRnFPrjX2CYvvXaFoM7fHY1O6UOpwrdM="
    }
];

export default accessoriesProducts;