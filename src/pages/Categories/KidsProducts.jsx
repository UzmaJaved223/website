const kidsProducts = [
    {
        id: 1,
        name: "Cloud Cotton Dress",
        fabric: "100% Cotton",
        price: "$42.00",
        description: "A soft cotton dress with a relaxed silhouette and delicate details, made for sunny days and little adventures.",
        image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        name: "Petal Party Dress",
        fabric: "Cotton & Linen Blend",
        price: "$48.00",
        description: "A charming floral dress with a lightweight feel, perfect for celebrations, family gatherings, and special days.",
        image: "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        name: "Little Meadow Set",
        fabric: "Organic Cotton",
        price: "$39.00",
        description: "A coordinated top and trouser set inspired by quiet afternoons in the meadow, designed for easy everyday comfort.",
        image: "https://images.unsplash.com/photo-1706307121034-81829ec35a0d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTh8fGtpZHN8ZW58MHx8MHx8fDA%3D"
    },
    {
        id: 4,
        name: "Rosy Knit Cardigan",
        fabric: "Soft Cotton Knit",
        price: "$45.00",
        description: "A cozy lightweight cardigan in a gentle rosy tone, perfect for layering over dresses and everyday outfits.",
        image: "https://plus.unsplash.com/premium_photo-1701984401514-a32a73eac549?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8a2lkc3xlbnwwfHwwfHx8MA%3D%3D"
    },
    {
        id: 5,
        name: "Sunny Day Romper",
        fabric: "100% Cotton",
        price: "$35.00",
        description: "A playful cotton romper with a relaxed fit, created for comfortable days filled with movement and fun.",
        image: "https://images.unsplash.com/photo-1529672425113-d3035c7f4837?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjh8fGtpZHN8ZW58MHx8MHx8fDA%3D"
    },
    {
        id: 6,
        name: "Little Explorer Shirt",
        fabric: "Linen Cotton Blend",
        price: "$32.00",
        description: "A lightweight button shirt with a relaxed silhouette for little explorers who never seem to sit still.",
        image: "https://plus.unsplash.com/premium_photo-1701984401543-4b635f3a03b5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzd8fGtpZHN8ZW58MHx8MHx8fDA%3D"
    },
    {
        id: 7,
        name: "Garden Bloom Skirt",
        fabric: "Cotton",
        price: "$36.00",
        description: "A softly gathered skirt with a delicate floral mood, designed to move beautifully with every little step.",
        image: "https://plus.unsplash.com/premium_photo-1663090623376-7a393707d783?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDF8fGtpZHN8ZW58MHx8MHx8fDA%3D"
    },
    {
        id: 8,
        name: "Buttercup Tulle Skirt",
        fabric: "Tulle & Cotton Lining",
        price: "$44.00",
        description: "A dreamy layered skirt with a soft tulle finish for birthdays, celebrations, and magical little moments.",
        image: "https://images.unsplash.com/photo-1508083460982-28b3207400d2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDd8fGtpZHN8ZW58MHx8MHx8fDA%3D"
    },
    {
        id: 9,
        name: "Tiny Bloom Blouse",
        fabric: "Cotton Voile",
        price: "$34.00",
        description: "A lightweight floral blouse with gentle gathers and a comfortable fit for everyday dressing.",
        image: "https://plus.unsplash.com/premium_photo-1681842331029-2e262fb2aa22?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTd8fGtpZHN8ZW58MHx8MHx8fDA%3D"
    },
    {
        id: 10,
        name: "Little Star Pajama Set",
        fabric: "100% Cotton",
        price: "$38.00",
        description: "A soft two-piece pajama set sprinkled with tiny stars, made for peaceful evenings and cozy mornings.",
        image: "https://images.unsplash.com/photo-1531325082793-ca7c9db6a4c1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzB8fGtpZHN8ZW58MHx8MHx8fDA%3D"
    },
    {
        id: 11,
        name: "Mini Classic Polo",
        fabric: "Cotton Piqué",
        price: "$30.00",
        description: "A timeless polo with a clean silhouette and breathable cotton feel for polished everyday looks.",
        image: "https://plus.unsplash.com/premium_photo-1663126735125-5b2358492ab8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzN8fGtpZHN8ZW58MHx8MHx8fDA%3D"
    },
    {
        id: 12,
        name: "Little Linen Shorts",
        fabric: "Linen Cotton Blend",
        price: "$28.00",
        description: "Lightweight tailored shorts with an easy fit, perfect for warm afternoons and playful adventures.",
        image: "https://images.unsplash.com/photo-1458239920096-bffee8aba36f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODR8fGtpZHN8ZW58MHx8MHx8fDA%3D"
    },
    {
        id: 13,
        name: "Daisy Day Dress",
        fabric: "Cotton Muslin",
        price: "$46.00",
        description: "A breezy muslin dress decorated with delicate floral details for a fresh and carefree summer look.",
        image: "https://plus.unsplash.com/premium_photo-1691872437686-541ff54828d3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTd8fGtpZHN8ZW58MHx8MHx8fDA%3D"
    },
    {
        id: 14,
        name: "Cozy Teddy Vest",
        fabric: "Soft Fleece",
        price: "$41.00",
        description: "A cuddly textured vest designed for layering on cooler days while keeping little outfits effortlessly cute.",
        image: "https://images.unsplash.com/photo-1498674202614-ac0172c6c61a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTh8fGtpZHN8ZW58MHx8MHx8fDA%3D"
    },
    {
        id: 15,
        name: "Little Rose Jumpsuit",
        fabric: "Organic Cotton",
        price: "$43.00",
        description: "A relaxed jumpsuit with a soft rose-inspired palette, combining comfort and charming everyday style.",
        image: "https://images.unsplash.com/photo-1555009393-f20bdb245c4d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTE0fHxraWRzfGVufDB8fDB8fHww"
    },
    {
        id: 16,
        name: "Cloudy Day Hoodie",
        fabric: "Cotton Fleece",
        price: "$40.00",
        description: "A cozy everyday hoodie with a soft brushed interior, perfect for chilly mornings and relaxed weekends.",
        image: "https://plus.unsplash.com/premium_photo-1664102191724-97e85d71a61a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTEzfHxraWRzfGVufDB8fDB8fHww"
    },
    {
        id: 17,
        name: "Tiny Garden Overalls",
        fabric: "Cotton Denim",
        price: "$39.00",
        description: "Classic overalls with a soft denim feel and relaxed proportions made for curious little explorers.",
        image: "https://images.unsplash.com/photo-1681700649130-17f9a2b59813?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTE4fHxraWRzfGVufDB8fDB8fHww"
    },
    {
        id: 18,
        name: "Moonbeam Knit Set",
        fabric: "Cotton Knit",
        price: "$47.00",
        description: "A gentle knit co-ord with a cozy texture, designed for comfortable days at home or little outings.",
        image: "https://images.unsplash.com/photo-1567822781105-a80d1b601697?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTIyfHxraWRzfGVufDB8fDB8fHww"
    },
    {
        id: 19,
        name: "Petite Party Romper",
        fabric: "Cotton & Linen",
        price: "$45.00",
        description: "A charming romper with subtle tailoring and delicate details for birthdays and special celebrations.",
        image: "https://plus.unsplash.com/premium_photo-1672243483821-5d3855a21809?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTMzfHxraWRzfGVufDB8fDB8fHww"
    },
    {
        id: 20,
        name: "Little Wildflower Set",
        fabric: "Organic Cotton",
        price: "$44.00",
        description: "A cheerful coordinated set inspired by tiny wildflowers, designed for comfort, movement, and everyday play.",
        image: "https://images.unsplash.com/photo-1600880291319-1a7499c191e8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTMyfHxraWRzfGVufDB8fDB8fHww"
    }
];

export default kidsProducts;