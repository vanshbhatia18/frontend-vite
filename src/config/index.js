export const registerFormControls = [
  {
    name: "username",
    label: "username",
    placeholder: "Enter your user name",
    componentType: "input",
    type: "text",
  },
  {
    name: "email",
    label: "Email",
    placeholder: "Enter your email",
    componentType: "input",
    type: "email",
  },
  {
    name: "password",
    label: "Password",
    placeholder: "Enter your password",
    componentType: "input",
    type: "password",
  },
];

export const loginFormControls = [
  {
    name: "email",
    label: "Email",
    placeholder: "Enter your email",
    componentType: "input",
    type: "email",
  },
  {
    name: "password",
    label: "Password",
    placeholder: "Enter your password",
    componentType: "input",
    type: "password",
  },
];

export const addProductFormElements = [
  {
    label: "Title",
    name: "title",
    componentType: "input",
    type: "text",
    placeholder: "Enter product title",
  },
  {
    label: "Description",
    name: "description",
    componentType: "textarea",
    placeholder: "Enter product description",
  },
  {
    label: "Category",
    name: "category",
    componentType: "select",
    options: [
      { id: "men", label: "Men" },
      { id: "women", label: "Women" },
      { id: "kids", label: "Kids" },
      { id: "accessories", label: "Accessories" },
      { id: "footwear", label: "Footwear" },
    ],
  },
  {
    label: "Brand",
    name: "brand",
    componentType: "select",
    options: [
      { id: "nike", label: "Nike" },
      { id: "adidas", label: "Adidas" },
      { id: "puma", label: "Puma" },
      { id: "levi", label: "Levi's" },
      { id: "zara", label: "Zara" },
      { id: "h&m", label: "H&M" },
    ],
  },
  {
    label: "Price",
    name: "price",
    componentType: "input",
    type: "number",
    placeholder: "Enter product price",
  },
  {
    label: "Sale Price",
    name: "salePrice",
    componentType: "input",
    type: "number",
    placeholder: "Enter sale price (optional)",
  },
  {
    label: "Total Stock",
    name: "totalStock",
    componentType: "input",
    type: "number",
    placeholder: "Enter total stock",
  },
];

export const shoppingViewHeaderMenuItems = [
  {
    id: "home",
    label: "Home",
    path: "/shop/home",
  },
  {
    id: "products",
    label: "Products",
    path: "/shop/listing",
  },
  {
    id: "men",
    label: "Men",
    path: "/shop/listing",
  },
  {
    id: "women",
    label: "Women",
    path: "/shop/listing",
  },
  {
    id: "kids",
    label: "Kids",
    path: "/shop/listing",
  },
  {
    id: "footwear",
    label: "Footwear",
    path: "/shop/listing",
  },
  {
    id: "accessories",
    label: "Accessories",
    path: "/shop/listing",
  },
  {
    id: "search",
    label: "Search",
    path: "/shop/search",
  },
];

const shopCategoryFilters = {
  men: { category: ["men"] },
  women: { category: ["women"] },
  kids: { category: ["kids"] },
  footwear: { category: ["footwear"] },
  accessories: { category: ["accessories"] },
};

export const shoppingViewCategoryMenuItems = {
  men: {
    highlight: "Trending picks for him",
    sections: [
      {
        title: "Shop Men",
        links: [
          { label: "All Men", filters: shopCategoryFilters.men },
          { label: "Shirts & T-Shirts", filters: shopCategoryFilters.men },
          { label: "Jeans & Trousers", filters: shopCategoryFilters.men },
          { label: "Sportswear", filters: shopCategoryFilters.men },
        ],
      },
      {
        title: "Popular Brands",
        links: [
          { label: "Nike Men", filters: { ...shopCategoryFilters.men, brand: ["nike"] } },
          { label: "Adidas Men", filters: { ...shopCategoryFilters.men, brand: ["adidas"] } },
          { label: "Puma Men", filters: { ...shopCategoryFilters.men, brand: ["puma"] } },
          { label: "Levi's Men", filters: { ...shopCategoryFilters.men, brand: ["levi"] } },
        ],
      },
    ],
  },
  women: {
    highlight: "Fresh styles for her",
    sections: [
      {
        title: "Shop Women",
        links: [
          { label: "All Women", filters: shopCategoryFilters.women },
          { label: "Dresses", filters: shopCategoryFilters.women },
          { label: "Tops & Tees", filters: shopCategoryFilters.women },
          { label: "Ethnic Styles", filters: shopCategoryFilters.women },
        ],
      },
      {
        title: "Popular Brands",
        links: [
          { label: "Zara Women", filters: { ...shopCategoryFilters.women, brand: ["zara"] } },
          { label: "H&M Women", filters: { ...shopCategoryFilters.women, brand: ["h&m"] } },
          { label: "Nike Women", filters: { ...shopCategoryFilters.women, brand: ["nike"] } },
          { label: "Adidas Women", filters: { ...shopCategoryFilters.women, brand: ["adidas"] } },
        ],
      },
    ],
  },
  kids: {
    highlight: "Comfy outfits for kids",
    sections: [
      {
        title: "Shop Kids",
        links: [
          { label: "All Kids", filters: shopCategoryFilters.kids },
          { label: "Boys Clothing", filters: shopCategoryFilters.kids },
          { label: "Girls Clothing", filters: shopCategoryFilters.kids },
          { label: "School Essentials", filters: shopCategoryFilters.kids },
        ],
      },
      {
        title: "Popular Brands",
        links: [
          { label: "Nike Kids", filters: { ...shopCategoryFilters.kids, brand: ["nike"] } },
          { label: "Adidas Kids", filters: { ...shopCategoryFilters.kids, brand: ["adidas"] } },
          { label: "Puma Kids", filters: { ...shopCategoryFilters.kids, brand: ["puma"] } },
          { label: "H&M Kids", filters: { ...shopCategoryFilters.kids, brand: ["h&m"] } },
        ],
      },
    ],
  },
  footwear: {
    highlight: "Step into best sellers",
    sections: [
      {
        title: "Shop Footwear",
        links: [
          { label: "All Footwear", filters: shopCategoryFilters.footwear },
          { label: "Sneakers", filters: shopCategoryFilters.footwear },
          { label: "Sports Shoes", filters: shopCategoryFilters.footwear },
          { label: "Casual Shoes", filters: shopCategoryFilters.footwear },
        ],
      },
      {
        title: "Popular Brands",
        links: [
          { label: "Nike Footwear", filters: { ...shopCategoryFilters.footwear, brand: ["nike"] } },
          { label: "Adidas Footwear", filters: { ...shopCategoryFilters.footwear, brand: ["adidas"] } },
          { label: "Puma Footwear", filters: { ...shopCategoryFilters.footwear, brand: ["puma"] } },
          { label: "Zara Footwear", filters: { ...shopCategoryFilters.footwear, brand: ["zara"] } },
        ],
      },
    ],
  },
  accessories: {
    highlight: "Finish every look",
    align: "right",
    sections: [
      {
        title: "Shop Accessories",
        links: [
          { label: "All Accessories", filters: shopCategoryFilters.accessories },
          { label: "Bags & Wallets", filters: shopCategoryFilters.accessories },
          { label: "Watches", filters: shopCategoryFilters.accessories },
          { label: "Fashion Add-ons", filters: shopCategoryFilters.accessories },
        ],
      },
      {
        title: "Popular Brands",
        links: [
          { label: "Zara Accessories", filters: { ...shopCategoryFilters.accessories, brand: ["zara"] } },
          { label: "H&M Accessories", filters: { ...shopCategoryFilters.accessories, brand: ["h&m"] } },
          { label: "Levi's Accessories", filters: { ...shopCategoryFilters.accessories, brand: ["levi"] } },
          { label: "Puma Accessories", filters: { ...shopCategoryFilters.accessories, brand: ["puma"] } },
        ],
      },
    ],
  },
};

export const categoryOptionsMap = {
  men: "Men",
  women: "Women",
  kids: "Kids",
  accessories: "Accessories",
  footwear: "Footwear",
};

export const brandOptionsMap = {
  nike: "Nike",
  adidas: "Adidas",
  puma: "Puma",
  levi: "Levi",
  zara: "Zara",
  "h&m": "H&M",
};

export const filterOptions = {
  category: [
    { id: "men", label: "Men" },
    { id: "women", label: "Women" },
    { id: "kids", label: "Kids" },
    { id: "accessories", label: "Accessories" },
    { id: "footwear", label: "Footwear" },
  ],
  brand: [
    { id: "nike", label: "Nike" },
    { id: "adidas", label: "Adidas" },
    { id: "puma", label: "Puma" },
    { id: "levi", label: "Levi's" },
    { id: "zara", label: "Zara" },
    { id: "h&m", label: "H&M" },
  ],
};

export const sortOptions = [
  { id: "price-lowtohigh", label: "Price: Low to High" },
  { id: "price-hightolow", label: "Price: High to Low" },
  { id: "title-atoz", label: "Title: A to Z" },
  { id: "title-ztoa", label: "Title: Z to A" },
];

export const addressFormControls = [
  {
    label: "Address",
    name: "address",
    componentType: "input",
    type: "text",
    placeholder: "Enter your address",
  },
  {
    label: "City",
    name: "city",
    componentType: "input",
    type: "text",
    placeholder: "Enter your city",
  },
  {
    label: "Pincode",
    name: "pincode",
    componentType: "input",
    type: "text",
    placeholder: "Enter your pincode",
  },
  {
    label: "Phone",
    name: "phone",
    componentType: "input",
    type: "text",
    placeholder: "Enter your phone number",
  },
  {
    label: "Notes",
    name: "notes",
    componentType: "textarea",
    placeholder: "Enter any additional notes",
  },
];
