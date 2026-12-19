import { QdrantClient } from "@qdrant/js-client-rest";
import "dotenv/config";

const client = new QdrantClient({
    url: process.env.QDRANT_HOST,
    apiKey: process.env.QDRANT_API_KEY,
});


// await client.createCollection("quotes", {
//     vectors: { size: 384, distance: "Cosine" },
// });

const menuItems = [
    ["Pad Thai with Tofu", "Stir-fried rice noodles with tofu bean sprouts scallions and crushed peanuts in traditional tamarind sauce", "$13.95", "Noodles"],
    ["Grilled Salmon Fillet", "Wild-caught Atlantic salmon grilled with lemon butter and fresh herbs served with seasonal vegetables", "$24.50", "Seafood Entrees"],
    ["Mushroom Risotto", "Creamy arborio rice with mixed mushrooms parmesan truffle oil and fresh thyme", "$16.75", "Vegetarian"],
    ["Bibimbap Bowl", "Korean rice bowl with seasoned vegetables fried egg gochujang sauce and choice of protein", "$14.50", "Korean Bowls"],
    ["Falafel Wrap", "Crispy chickpea fritters with hummus tahini cucumber tomato and pickled vegetables in warm pita", "$11.25", "Mediterranean"],
    ["Shrimp Tacos", "Three soft tacos with grilled shrimp cabbage slaw chipotle aioli and fresh lime", "$13.00", "Tacos"],
    ["Vegetable Curry", "Mixed vegetables in aromatic coconut curry sauce with jasmine rice and naan bread", "$12.95", "Indian Curries"],
    ["Tuna Poke Bowl", "Fresh ahi tuna with avocado edamame cucumber seaweed salad over sushi rice with spicy mayo", "$16.50", "Poke Bowls"],
    ["Margherita Pizza", "Fresh mozzarella san marzano tomatoes basil and extra virgin olive oil on wood-fired crust", "$14.00", "Pizza"],
    ["Chicken Tikka Masala", "Tandoori chicken in creamy tomato sauce with aromatic spices served with basmati rice", "$15.95", "Indian Entrees"],
    ["Greek Salad", "Romaine lettuce tomatoes cucumbers kalamata olives feta cheese red onion with lemon oregano dressing", "$10.50", "Salads"],
    ["Lobster Roll", "Fresh Maine lobster meat with light mayo on toasted buttery roll served with chips", "$22.00", "Seafood Sandwiches"],
    ["Quinoa Buddha Bowl", "Organic quinoa with roasted chickpeas kale sweet potato tahini dressing and hemp seeds", "$13.50", "Healthy Bowls"],
    ["Beef Pho", "Traditional Vietnamese beef noodle soup with rice noodles fresh herbs bean sprouts and lime", "$12.75", "Noodle Soups"],
    ["Eggplant Parmesan", "Breaded eggplant layered with marinara mozzarella and parmesan served with pasta", "$15.25", "Italian Entrees"],
    ["Crab Cakes", "Maryland-style lump crab cakes with remoulade sauce and mixed greens", "$18.50", "Seafood Appetizers"],
    ["Tofu Stir Fry", "Crispy tofu with broccoli bell peppers snap peas in garlic ginger sauce over steamed rice", "$12.50", "Vegetarian Entrees"],
    ["Salmon Sushi Platter", "12 pieces of fresh salmon nigiri and sashimi with wasabi pickled ginger and soy sauce", "$19.95", "Sushi"],
    ["Caprese Sandwich", "Fresh mozzarella tomatoes basil pesto balsamic glaze on ciabatta bread", "$11.75", "Sandwiches"],
    ["Tom Yum Soup", "Spicy and sour Thai soup with shrimp lemongrass galangal mushrooms and kaffir lime leaves", "$11.50", "Soups"],
    ["Lentil Dal", "Red lentils simmered with turmeric cumin coriander served with rice and naan", "$11.95", "Vegan Entrees"],
    ["Fish and Chips", "Beer-battered cod with crispy fries malt vinegar and tartar sauce", "$16.00", "British Classics"],
    ["Veggie Burger", "House-made black bean and quinoa patty with avocado sprouts tomato on brioche bun", "$13.25", "Burgers"],
    ["Miso Ramen", "Rich miso broth with ramen noodles soft-boiled egg bamboo shoots nori and scallions", "$14.50", "Ramen"],
    ["Stuffed Bell Peppers", "Roasted bell peppers filled with rice vegetables herbs and melted cheese", "$13.75", "Vegetarian Entrees"],
    ["Scallop Risotto", "Pan-seared sea scallops over creamy parmesan risotto with white wine and lemon", "$26.50", "Seafood Specials"],
    ["Spring Rolls", "Fresh rice paper rolls with vegetables tofu rice noodles herbs and peanut dipping sauce", "$8.95", "Appetizers"],
    ["Oyster Po Boy", "Fried oysters with lettuce tomato pickles and remoulade on french bread", "$15.50", "Sandwiches"],
    ["Portobello Mushroom Steak", "Grilled portobello cap marinated in balsamic with roasted vegetables and quinoa", "$14.95", "Vegan Entrees"],
    ["Coconut Shrimp", "Jumbo shrimp breaded in shredded coconut served with sweet chili sauce", "$14.25", "Seafood Appetizers"],
];

// const points = menuItems.map((menuItem, idx) => ({
//     id: idx,
//     vector: {
//         text: `${menuItem[0]} ${menuItem[1]}`,
//         model: "sentence-transformers/all-MiniLM-L6-v2",
//     },
//     payload: {
//         item_name: menuItem[0],
//         description: menuItem[1],
//         price: menuItem[2],
//         category: menuItem[3],
//     },
// }));

// await client.upsert("items", { points });



export const quotes = [
    // Motivation
    {
        quote: "Every small step forward brings you closer to a bigger achievement.",
        author: "Anonymous",
        category: "Motivation",
    },
    {
        quote: "Your future is shaped by the actions you take today.",
        author: "Anonymous",
        category: "Motivation",
    },
    {
        quote: "Do not wait for the perfect moment; create the moment yourself.",
        author: "Anonymous",
        category: "Motivation",
    },
    {
        quote: "The journey becomes easier when you remember why you started.",
        author: "Anonymous",
        category: "Motivation",
    },
    {
        quote: "Believe in your ability to overcome what seems impossible.",
        author: "Anonymous",
        category: "Motivation",
    },
    {
        quote: "A positive mindset can turn obstacles into opportunities.",
        author: "Anonymous",
        category: "Motivation",
    },
    {
        quote: "You are capable of achieving more than your doubts allow you to imagine.",
        author: "Anonymous",
        category: "Motivation",
    },
    {
        quote: "Start where you are, use what you have, and do what you can.",
        author: "Arthur Ashe",
        category: "Motivation",
    },
    {
        quote: "Great things begin when you decide to take the first step.",
        author: "Anonymous",
        category: "Motivation",
    },
    {
        quote: "Never underestimate the power of showing up every day.",
        author: "Anonymous",
        category: "Motivation",
    },

    // Success
    {
        quote: "Success is built through consistent effort and meaningful decisions.",
        author: "Anonymous",
        category: "Success",
    },
    {
        quote: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
        author: "Winston Churchill",
        category: "Success",
    },
    {
        quote: "The secret of success is to do the common thing uncommonly well.",
        author: "John D. Rockefeller Jr.",
        category: "Success",
    },
    {
        quote: "Achievement comes from patience, preparation, and persistent action.",
        author: "Anonymous",
        category: "Success",
    },
    {
        quote: "Success means becoming better than you were yesterday.",
        author: "Anonymous",
        category: "Success",
    },
    {
        quote: "Do not measure success by money alone; measure it by the impact you create.",
        author: "Anonymous",
        category: "Success",
    },
    {
        quote: "Opportunities often appear disguised as difficult challenges.",
        author: "Anonymous",
        category: "Success",
    },
    {
        quote: "The road to achievement is paved with lessons learned along the way.",
        author: "Anonymous",
        category: "Success",
    },
    {
        quote: "Success requires the willingness to begin before you feel completely ready.",
        author: "Anonymous",
        category: "Success",
    },
    {
        quote: "Dreams become goals when you attach action and deadlines to them.",
        author: "Anonymous",
        category: "Success",
    },

    // Discipline
    {
        quote: "Discipline is choosing what you want most over what you want now.",
        author: "Anonymous",
        category: "Discipline",
    },
    {
        quote: "Small daily improvements eventually create remarkable results.",
        author: "Anonymous",
        category: "Discipline",
    },
    {
        quote: "Motivation gets you started, but discipline keeps you moving.",
        author: "Anonymous",
        category: "Discipline",
    },
    {
        quote: "Your habits determine the direction of your life.",
        author: "Anonymous",
        category: "Discipline",
    },
    {
        quote: "Consistency is more powerful than occasional perfection.",
        author: "Anonymous",
        category: "Discipline",
    },
    {
        quote: "A focused hour can be more valuable than an entire distracted day.",
        author: "Anonymous",
        category: "Discipline",
    },
    {
        quote: "Control your routine before your routine controls you.",
        author: "Anonymous",
        category: "Discipline",
    },
    {
        quote: "The hardest part of any journey is maintaining the commitment.",
        author: "Anonymous",
        category: "Discipline",
    },
    {
        quote: "You do not need to feel motivated to keep your promises to yourself.",
        author: "Anonymous",
        category: "Discipline",
    },
    {
        quote: "Discipline creates freedom by removing unnecessary decisions.",
        author: "Anonymous",
        category: "Discipline",
    },

    // Failure
    {
        quote: "Failure is not the opposite of success; it is part of the journey.",
        author: "Anonymous",
        category: "Failure",
    },
    {
        quote: "Every mistake gives you an opportunity to understand something better.",
        author: "Anonymous",
        category: "Failure",
    },
    {
        quote: "It is better to try and fail than to live wondering what could have happened.",
        author: "Anonymous",
        category: "Failure",
    },
    {
        quote: "A setback is temporary unless you allow it to become permanent.",
        author: "Anonymous",
        category: "Failure",
    },
    {
        quote: "Failure teaches lessons that success sometimes cannot.",
        author: "Anonymous",
        category: "Failure",
    },
    {
        quote: "Do not let one unsuccessful attempt define your entire journey.",
        author: "Anonymous",
        category: "Failure",
    },
    {
        quote: "The greatest mistake is being too afraid to make one.",
        author: "Anonymous",
        category: "Failure",
    },
    {
        quote: "Growth begins when you stop hiding from your mistakes.",
        author: "Anonymous",
        category: "Failure",
    },
    {
        quote: "Every rejection can redirect you toward a better opportunity.",
        author: "Anonymous",
        category: "Failure",
    },
    {
        quote: "Falling down is an event; refusing to rise is a decision.",
        author: "Anonymous",
        category: "Failure",
    },

    // Happiness
    {
        quote: "Happiness grows when you appreciate what you already have.",
        author: "Anonymous",
        category: "Happiness",
    },
    {
        quote: "The happiest moments are often found in the simplest experiences.",
        author: "Anonymous",
        category: "Happiness",
    },
    {
        quote: "Do not postpone your happiness until everything becomes perfect.",
        author: "Anonymous",
        category: "Happiness",
    },
    {
        quote: "Gratitude turns ordinary days into meaningful experiences.",
        author: "Anonymous",
        category: "Happiness",
    },
    {
        quote: "Peace of mind is worth more than constant approval from others.",
        author: "Anonymous",
        category: "Happiness",
    },
    {
        quote: "Happiness is not having everything; it is appreciating enough.",
        author: "Anonymous",
        category: "Happiness",
    },
    {
        quote: "Spend time with people who make your heart feel lighter.",
        author: "Anonymous",
        category: "Happiness",
    },
    {
        quote: "A grateful heart finds reasons to smile even on difficult days.",
        author: "Anonymous",
        category: "Happiness",
    },
    {
        quote: "You cannot control every situation, but you can choose your response.",
        author: "Anonymous",
        category: "Happiness",
    },
    {
        quote: "Sometimes happiness is simply being comfortable with who you are.",
        author: "Anonymous",
        category: "Happiness",
    },

    // Life
    {
        quote: "Life becomes meaningful when you give meaning to your experiences.",
        author: "Anonymous",
        category: "Life",
    },
    {
        quote: "Do not spend your entire life preparing to actually live it.",
        author: "Anonymous",
        category: "Life",
    },
    {
        quote: "Every day gives you another opportunity to make a different choice.",
        author: "Anonymous",
        category: "Life",
    },
    {
        quote: "Life is too short to spend it constantly comparing yourself with others.",
        author: "Anonymous",
        category: "Life",
    },
    {
        quote: "Sometimes the longest journeys teach you the most valuable lessons.",
        author: "Anonymous",
        category: "Life",
    },
    {
        quote: "Accept what you cannot change and improve what you can.",
        author: "Anonymous",
        category: "Life",
    },
    {
        quote: "The quality of your life depends greatly on the quality of your choices.",
        author: "Anonymous",
        category: "Life",
    },
    {
        quote: "Do not let yesterday's regrets steal today's opportunities.",
        author: "Anonymous",
        category: "Life",
    },
    {
        quote: "Life is a collection of moments, so learn to appreciate the present.",
        author: "Anonymous",
        category: "Life",
    },
    {
        quote: "Sometimes changing your perspective changes your entire experience.",
        author: "Anonymous",
        category: "Life",
    },

    // Learning
    {
        quote: "The more you learn, the more you realize how much remains unknown.",
        author: "Anonymous",
        category: "Learning",
    },
    {
        quote: "Knowledge becomes valuable when you put it into practice.",
        author: "Anonymous",
        category: "Learning",
    },
    {
        quote: "Never stop asking questions because curiosity creates understanding.",
        author: "Anonymous",
        category: "Learning",
    },
    {
        quote: "Every expert was once a beginner who refused to give up.",
        author: "Anonymous",
        category: "Learning",
    },
    {
        quote: "Learning from experience is often more powerful than memorizing information.",
        author: "Anonymous",
        category: "Learning",
    },
    {
        quote: "A curious mind discovers opportunities where others see limitations.",
        author: "Anonymous",
        category: "Learning",
    },
    {
        quote: "The ability to learn continuously is one of life's greatest advantages.",
        author: "Anonymous",
        category: "Learning",
    },
    {
        quote: "Mistakes are evidence that you are attempting something beyond your comfort zone.",
        author: "Anonymous",
        category: "Learning",
    },
    {
        quote: "Reading expands your understanding beyond your personal experiences.",
        author: "Anonymous",
        category: "Learning",
    },
    {
        quote: "Real learning happens when understanding changes the way you think.",
        author: "Anonymous",
        category: "Learning",
    },

    // Leadership
    {
        quote: "A good leader creates opportunities for others to become successful.",
        author: "Anonymous",
        category: "Leadership",
    },
    {
        quote: "Leadership is demonstrated through actions rather than titles.",
        author: "Anonymous",
        category: "Leadership",
    },
    {
        quote: "Great leaders listen carefully before making important decisions.",
        author: "Anonymous",
        category: "Leadership",
    },
    {
        quote: "A leader takes responsibility instead of searching for someone to blame.",
        author: "Anonymous",
        category: "Leadership",
    },
    {
        quote: "The strongest teams are built on trust, communication, and respect.",
        author: "Anonymous",
        category: "Leadership",
    },
    {
        quote: "Leadership means helping people discover what they are capable of achieving.",
        author: "Anonymous",
        category: "Leadership",
    },
    {
        quote: "Influence comes from consistency between your words and actions.",
        author: "Anonymous",
        category: "Leadership",
    },
    {
        quote: "A successful leader makes the people around them stronger.",
        author: "Anonymous",
        category: "Leadership",
    },
    {
        quote: "Great leadership begins with the ability to lead yourself.",
        author: "Anonymous",
        category: "Leadership",
    },
    {
        quote: "Respect is earned through integrity, fairness, and accountability.",
        author: "Anonymous",
        category: "Leadership",
    },

    // Perseverance
    {
        quote: "Keep moving forward even when progress feels painfully slow.",
        author: "Anonymous",
        category: "Perseverance",
    },
    {
        quote: "Persistence turns difficult beginnings into meaningful achievements.",
        author: "Anonymous",
        category: "Perseverance",
    },
    {
        quote: "The strongest people are often those who keep going through uncertainty.",
        author: "Anonymous",
        category: "Perseverance",
    },
    {
        quote: "Do not quit during a difficult chapter when you have not reached the ending.",
        author: "Anonymous",
        category: "Perseverance",
    },
    {
        quote: "Patience allows your efforts to develop into lasting results.",
        author: "Anonymous",
        category: "Perseverance",
    },
    {
        quote: "Even the smallest progress matters when you refuse to stop.",
        author: "Anonymous",
        category: "Perseverance",
    },
    {
        quote: "Difficult roads often develop strengths that easy paths never reveal.",
        author: "Anonymous",
        category: "Perseverance",
    },
    {
        quote: "Keep believing in your destination even when the path becomes unclear.",
        author: "Anonymous",
        category: "Perseverance",
    },
    {
        quote: "Determination is continuing despite the absence of immediate results.",
        author: "Anonymous",
        category: "Perseverance",
    },
    {
        quote: "Your willingness to try again can become your greatest strength.",
        author: "Anonymous",
        category: "Perseverance",
    },

    // Friendship
    {
        quote: "True friendship makes difficult days easier and good days brighter.",
        author: "Anonymous",
        category: "Friendship",
    },
    {
        quote: "A real friend supports your growth even when your paths are different.",
        author: "Anonymous",
        category: "Friendship",
    },
    {
        quote: "Meaningful friendships are built through trust, honesty, and shared experiences.",
        author: "Anonymous",
        category: "Friendship",
    },
    {
        quote: "Good friends celebrate your success without feeling threatened by it.",
        author: "Anonymous",
        category: "Friendship",
    },
    {
        quote: "The best friendships allow you to be yourself without fear of judgment.",
        author: "Anonymous",
        category: "Friendship",
    },

    // Time Management
    {
        quote: "Time is limited, so spend it on things that truly matter.",
        author: "Anonymous",
        category: "Time Management",
    },
    {
        quote: "Prioritizing important tasks is more effective than staying constantly busy.",
        author: "Anonymous",
        category: "Time Management",
    },
    {
        quote: "A clear plan turns scattered effort into purposeful progress.",
        author: "Anonymous",
        category: "Time Management",
    },
    {
        quote: "Protect your attention because distractions quietly consume your potential.",
        author: "Anonymous",
        category: "Time Management",
    },
    {
        quote: "The best time to begin meaningful work is before excuses take over.",
        author: "Anonymous",
        category: "Time Management",
    },
];
const points = quotes.map((quotes, idx) => ({
    id: idx+1,
    vector: {
        text: quotes.quote,
        model: "sentence-transformers/all-MiniLM-L6-v2",
    },
    payload: {
        quote: quotes.quote,
        author: quotes.author,
        category: quotes.category,
    },
}));

await client.upsert("quotes", { points, wait: true });

console.log(`Successfully indexed ${points.length} quotes!`);