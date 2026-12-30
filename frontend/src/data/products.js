const productData = [
    { name: "Pastel Notebook", category: "Notebooks" },
    { name: "Classic Gel Pen", category: "Pens" },
    { name: "Wooden Pencils", category: "Pencils" },
    { name: "Soft Tip Markers", category: "Markers" },
    { name: "Everyday File Folder", category: "Files" },
    { name: "School Adventure Bag", category: "School Accessories" },
    { name: "Daily Diary", category: "Notebooks" },
    { name: "Desk Pen Set", category: "Pens" },
    { name: "Blue Ball Pen", category: "Pens" },
    { name: "Black Ball Pen", category: "Pens" },
    { name: "Red Ball Pen", category: "Pens" },
    { name: "Green Ball Pen", category: "Pens" },
    { name: "Fine Tip Pen", category: "Pens" },
    { name: "Retractable Gel Pen", category: "Pens" },
    { name: "Rollerball Pen", category: "Pens" },
    { name: "Extra Fine Pen", category: "Pens" },
    { name: "Click Pen", category: "Pens" },
    { name: "Grip Pen", category: "Pens" },
    { name: "Economy Pen Pack", category: "Pens" },
    { name: "HB Wooden Pencil", category: "Pencils" },
    { name: "2B Drawing Pencil", category: "Pencils" },
    { name: "Triangular Pencil", category: "Pencils" },
    { name: "Graphite Pencil Set", category: "Pencils" },
    { name: "Colour Pencil Pack", category: "Pencils" },
    { name: "Mechanical Pencil", category: "Pencils" },
    { name: "0.5 mm Pencil Leads", category: "Pencils" },
    { name: "0.7 mm Pencil Leads", category: "Pencils" },
    { name: "Exam Pencil", category: "Pencils" },
    { name: "Jumbo Pencil", category: "Pencils" },
    { name: "Eco Pencil", category: "Pencils" },
    { name: "Classmate Pencil", category: "Pencils" },
    { name: "A4 Spiral Notebook", category: "Notebooks" },
    { name: "Small Exercise Book", category: "Notebooks" },
    { name: "Square Line Notebook", category: "Notebooks" },
    { name: "College Notebook", category: "Notebooks" },
    { name: "Drawing Notebook", category: "Notebooks" },
    { name: "Maths Notebook", category: "Notebooks" },
    { name: "Science Notebook", category: "Notebooks" },
    { name: "Pocket Notebook", category: "Notebooks" },
    { name: "Hardbound Diary", category: "Notebooks" },
    { name: "Ruled Writing Pad", category: "Notebooks" },
    { name: "Small Sketchbook", category: "Notebooks" },
    { name: "Class Notebook", category: "Notebooks" },
    { name: "White Eraser", category: "Erasers" },
    { name: "Soft Eraser", category: "Erasers" },
    { name: "Pencil Eraser", category: "Erasers" },
    { name: "Kneaded Eraser", category: "Erasers" },
    { name: "Ink Eraser", category: "Erasers" },
    { name: "Block Eraser", category: "Erasers" },
    { name: "Colour Eraser Set", category: "Erasers" },
    { name: "Mini Eraser Pack", category: "Erasers" },
    { name: "Plastic Sharpener", category: "Sharpeners" },
    { name: "Metal Sharpener", category: "Sharpeners" },
    { name: "Double Hole Sharpener", category: "Sharpeners" },
    { name: "Table Sharpener", category: "Sharpeners" },
    { name: "Cartoon Sharpener", category: "Sharpeners" },
    { name: "Large Pencil Sharpener", category: "Sharpeners" },
    { name: "Colour Sharpener", category: "Sharpeners" },
    { name: "Mini Sharpener", category: "Sharpeners" },
    { name: "Permanent Marker", category: "Markers" },
    { name: "Whiteboard Marker", category: "Markers" },
    { name: "Black Marker Pen", category: "Markers" },
    { name: "Blue Marker Pen", category: "Markers" },
    { name: "Red Marker Pen", category: "Markers" },
    { name: "Highlighter Set", category: "Highlighters" },
    { name: "Yellow Highlighter", category: "Highlighters" },
    { name: "Pastel Marker Set", category: "Markers" },
    { name: "Fine Marker", category: "Markers" },
    { name: "Art Marker Set", category: "Markers" },
    { name: "Plastic File Folder", category: "Folders" },
    { name: "Document Folder", category: "Folders" },
    { name: "Ring File", category: "Files" },
    { name: "Button File", category: "Files" },
    { name: "Spring File", category: "Files" },
    { name: "Expanding File", category: "Files" },
    { name: "Office Display File", category: "Files" },
    { name: "Transparent Sheet File", category: "Files" },
    { name: "Project File", category: "Files" },
    { name: "Paper File Cover", category: "Files" },
    { name: "Watercolour Box", category: "Art Supplies" },
    { name: "Poster Colour Set", category: "Art Supplies" },
    { name: "Acrylic Paint Tubes", category: "Art Supplies" },
    { name: "Paint Brush Set", category: "Art Supplies" },
    { name: "Flat Paint Brush", category: "Art Supplies" },
    { name: "Round Paint Brush", category: "Art Supplies" },
    { name: "Drawing Palette", category: "Art Supplies" },
    { name: "Oil Pastel Set", category: "Art Supplies" },
    { name: "Wax Crayon Set", category: "Art Supplies" },
    { name: "Sketching Pencil Set", category: "Art Supplies" },
    { name: "Canvas Pad", category: "Art Supplies" },
    { name: "Craft Glue", category: "Art Supplies" },
    { name: "Glitter Glue", category: "Art Supplies" },
    { name: "Colour Paper Pack", category: "Art Supplies" },
    { name: "Geometry Box", category: "School Accessories" },
    { name: "Student Compass", category: "School Accessories" },
    { name: "15 cm Scale", category: "School Accessories" },
    { name: "30 cm Scale", category: "School Accessories" },
    { name: "Set Square", category: "School Accessories" },
    { name: "Protractor", category: "School Accessories" },
    { name: "School Pencil Box", category: "School Accessories" },
    { name: "Plastic Ruler Set", category: "School Accessories" },
    { name: "Lunch Box", category: "School Accessories" },
    { name: "Water Bottle", category: "School Accessories" },
    { name: "School ID Holder", category: "School Accessories" },
    { name: "Name Label Set", category: "School Accessories" },
    { name: "Student Calculator", category: "School Accessories" },
    { name: "Reading Book Stand", category: "School Accessories" }
];

function makeProductImage(category, name) {
    let icon = "";

    if (category === "Pens" || category === "Markers" || category === "Highlighters") {
        icon =
            '<rect x="270" y="70" width="60" height="260" rx="12" ' +
            'fill="#d76870" transform="rotate(35 300 200)"/>' +
            '<rect x="282" y="82" width="36" height="210" rx="8" ' +
            'fill="#ffffff" opacity="0.75" transform="rotate(35 300 200)"/>';
    } else if (category === "Pencils") {
        icon =
            '<polygon points="180,330 240,330 210,390" fill="#f4b860"/>' +
            '<polygon points="180,330 240,330 210,300" fill="#f9d8a6"/>' +
            '<rect x="210" y="80" width="180" height="38" rx="8" ' +
            'fill="#e6a84f" transform="rotate(-35 300 100)"/>';
    } else if (category === "Notebooks") {
        icon =
            '<rect x="170" y="70" width="260" height="330" rx="18" ' +
            'fill="#c5aee8"/>' +
            '<rect x="195" y="95" width="210" height="280" rx="10" ' +
            'fill="#ffffff"/>' +
            '<line x1="220" y1="145" x2="380" y2="145" ' +
            'stroke="#a7c7db" stroke-width="8"/>' +
            '<line x1="220" y1="190" x2="380" y2="190" ' +
            'stroke="#a7c7db" stroke-width="8"/>';
    } else if (category === "Erasers") {
        icon =
            '<rect x="190" y="130" width="220" height="170" rx="25" ' +
            'fill="#f4a7b8"/>' +
            '<rect x="300" y="130" width="110" height="170" rx="25" ' +
            'fill="#ffffff" opacity="0.8"/>';
    } else if (category === "Sharpeners") {
        icon =
            '<rect x="210" y="110" width="180" height="230" rx="24" ' +
            'fill="#91b8c9"/>' +
            '<circle cx="300" cy="225" r="55" fill="#ffffff"/>' +
            '<circle cx="300" cy="225" r="18" fill="#777777"/>';
    } else if (category === "Files" || category === "Folders") {
        icon =
            '<path d="M170 150 L270 150 L300 110 L430 110 ' +
            'L430 380 L170 380 Z" fill="#dce6ef"/>' +
            '<rect x="170" y="180" width="260" height="200" rx="12" ' +
            'fill="#a9c5d8"/>';
    } else if (category === "Art Supplies") {
        icon =
            '<circle cx="300" cy="220" r="150" fill="#f7d6df"/>' +
            '<circle cx="250" cy="195" r="45" fill="#d76870"/>' +
            '<circle cx="335" cy="170" r="45" fill="#6fb6d6"/>' +
            '<circle cx="330" cy="275" r="45" fill="#f4c95d"/>';
    } else {
        icon =
            '<rect x="170" y="100" width="260" height="260" rx="35" ' +
            'fill="#bdd9c3"/>' +
            '<rect x="220" y="150" width="160" height="160" rx="20" ' +
            'fill="#ffffff"/>' +
            '<circle cx="300" cy="230" r="45" fill="#d76870"/>';
    }

    const svg =
        '<svg xmlns="http://www.w3.org/2000/svg" ' +
        'width="600" height="500" viewBox="0 0 600 500">' +
        '<rect width="600" height="500" fill="#fffaf2"/>' +
        icon +
        '<rect x="70" y="420" width="460" height="55" rx="12" ' +
        'fill="#ffffff" stroke="#eee3df" stroke-width="4"/>' +
        '<text x="300" y="455" text-anchor="middle" ' +
        'font-family="Arial" font-size="24" fill="#333333">' +
        name +
        '</text></svg>';

    return (
        "data:image/svg+xml;charset=UTF-8," +
        encodeURIComponent(svg)
    );
}

function getPrice(category, index) {
    let price = 10;

    if (category === "Pens") {
        price = 5 + (index % 11);
    } else if (category === "Pencils") {
        price = 3 + (index % 8);
    } else if (category === "Notebooks") {
        price = 20 + (index % 41);
    } else if (category === "Erasers") {
        price = 3 + (index % 6);
    } else if (category === "Sharpeners") {
        price = 5 + (index % 6);
    } else if (
        category === "Markers" ||
        category === "Highlighters"
    ) {
        price = 10 + (index % 21);
    } else if (
        category === "Files" ||
        category === "Folders"
    ) {
        price = 10 + (index % 31);
    } else if (category === "Art Supplies") {
        price = 10 + (index % 71);
    } else if (category === "School Accessories") {
        price = 15 + (index % 86);
    }

    return price;
}

const products = [];

for (let i = 0; i < productData.length; i++) {
    const item = productData[i];
    const price = getPrice(item.category, i);

    const product = {
        id: i + 1,
        name: item.name,
        category: item.category,
        price: price,
        image: makeProductImage(item.category, item.name),
        description:
            "Affordable and useful " +
            item.name.toLowerCase() +
            " for daily study and work."
    };

    products.push(product);
}

export default products;
