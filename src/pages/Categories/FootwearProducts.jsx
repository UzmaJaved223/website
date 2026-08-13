const girlsFootwearProducts = [
    {
        id: 1,
        name: "Rosebud Mary Janes",
        fabric: "Soft Faux Leather",
        price: "$38.00",
        description: "Delicate Mary Jane shoes with a rounded silhouette and tiny rose-inspired details for a charming finish.",
        image: "https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        name: "Pearl Ballet Flats",
        fabric: "Satin & Faux Pearl",
        price: "$35.00",
        description: "Elegant ballet flats finished with petite pearl accents, designed for special occasions and little celebrations.",
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        name: "Blossom Bow Flats",
        fabric: "Soft Faux Leather",
        price: "$32.00",
        description: "Sweet everyday flats featuring a delicate bow detail and a comfortable rounded toe.",
        image: "https://plus.unsplash.com/premium_photo-1711051513016-72baa1035293?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8aGVlbHN8ZW58MHx8MHx8fDA%3D"
    },
    {
        id: 4,
        name: "Little Rose Sandals",
        fabric: "Soft Faux Leather",
        price: "$34.00",
        description: "Pretty open sandals decorated with subtle floral details for warm afternoons and summer celebrations.",
        image: "https://images.unsplash.com/photo-1621996659490-3275b4d0d951?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        id: 5,
        name: "Velvet Party Mary Janes",
        fabric: "Velvet & Faux Leather",
        price: "$42.00",
        description: "Rich velvet Mary Janes with a classic strap silhouette, perfect for birthdays and festive occasions.",
        image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        name: "Tiny Pearl Heels",
        fabric: "Satin & Faux Pearl",
        price: "$39.00",
        description: "Low dress shoes with a petite decorative heel and pearl detailing, created for comfortable special-occasion styling.",
        image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 7,
        name: "Cloud Bow Sneakers",
        fabric: "Canvas & Cotton",
        price: "$36.00",
        description: "Lightweight sneakers with a playful bow detail, combining everyday comfort with a soft feminine touch.",
        image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 8,
        name: "Daisy Strap Sandals",
        fabric: "Faux Leather",
        price: "$30.00",
        description: "Light summer sandals with delicate daisy-inspired accents and an easy adjustable strap.",
        image: "https://images.unsplash.com/photo-1519225145634-74cad8193788?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTB8fGhlZWxzfGVufDB8fDB8fHww"
    },
    {
        id: 9,
        name: "Satin Garden Flats",
        fabric: "Satin & Textile",
        price: "$37.00",
        description: "Soft satin flats inspired by a quiet garden, finished with a graceful rounded silhouette.",
        image: "https://images.unsplash.com/photo-1562273138-f46be4ebdf33?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 10,
        name: "Butterfly Ballet Shoes",
        fabric: "Soft Faux Leather",
        price: "$33.00",
        description: "Delicate ballet flats featuring a subtle butterfly-inspired ornament for a playful finishing touch.",
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 11,
        name: "Mini Pearl Pumps",
        fabric: "Satin & Faux Pearl",
        price: "$41.00",
        description: "Elegant low pumps with tiny pearl embellishments and a softly rounded shape for special occasions.",
        image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 12,
        name: "Blush Ribbon Flats",
        fabric: "Satin",
        price: "$34.00",
        description: "Blush-toned flats finished with delicate ribbon detailing for an effortlessly romantic look.",
        image: "https://images.unsplash.com/photo-1562273138-f46be4ebdf33?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 13,
        name: "Little Star Sandals",
        fabric: "Faux Leather & Metallic Detail",
        price: "$31.00",
        description: "Comfortable sandals decorated with tiny star-inspired accents for bright summer adventures.",
        image: "https://images.unsplash.com/photo-1698265026614-a49b250850bf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTJ8fGhlZWxzfGVufDB8fDB8fHww"
    },
    {
        id: 14,
        name: "Garden Party Shoes",
        fabric: "Textile & Faux Leather",
        price: "$40.00",
        description: "Charming dress shoes with delicate botanical-inspired details, made for parties and family gatherings.",
        image: "https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 15,
        name: "Moonbeam Ballet Flats",
        fabric: "Soft Satin",
        price: "$36.00",
        description: "Dreamy satin ballet flats with a subtle shimmer that catches the light beautifully.",
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 16,
        name: "Petal Strap Heels",
        fabric: "Faux Leather & Textile",
        price: "$43.00",
        description: "Low dress shoes with petal-inspired detailing and a secure ankle strap for special occasions.",
        image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 17,
        name: "Ivory Bow Sandals",
        fabric: "Faux Leather & Satin",
        price: "$35.00",
        description: "Elegant ivory sandals featuring a soft bow detail for weddings, parties, and summer celebrations.",
        image: "https://images.unsplash.com/photo-1596702876489-9d11e5806161?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjJ8fGhlZWxzfGVufDB8fDB8fHww"
    },
    {
        id: 18,
        name: "Rosy Velvet Flats",
        fabric: "Velvet",
        price: "$39.00",
        description: "Soft velvet flats in a romantic rosy tone, bringing a cozy yet polished finish to little outfits.",
        image: "https://images.unsplash.com/photo-1562273138-f46be4ebdf33?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 19,
        name: "Crystal Garden Shoes",
        fabric: "Satin & Crystal Detail",
        price: "$45.00",
        description: "Special-occasion shoes decorated with tiny crystal accents for a subtle sparkling effect.",
        image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 20,
        name: "Little Swan Flats",
        fabric: "Soft Faux Leather & Satin",
        price: "$37.00",
        description: "Graceful flats inspired by the elegance of a swan, finished with a delicate satin accent.",
        image: "https://images.unsplash.com/photo-1775202192060-b16d3fe9d260?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODR8fGhlZWxzfGVufDB8fDB8fHww"
    }
];

export default girlsFootwearProducts;