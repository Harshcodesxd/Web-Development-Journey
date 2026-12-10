const PRODUCTS_API = "https://dummyjson.com/products";// ?limit=0
const CATEGORY_API = "https://dummyjson.com/products/categories";

const productContainer = document.querySelector("#products-container");
const categoryFilters = document.querySelector("#category-filters");
const searchInput = document.querySelector("#search-input");

// let allProducts = [] // we are not using this method coz we don't need to store all products in our device when we have apis for all. agr api nhi hoti to we have to store the products in our device for search bar and other too
let allCategories = []

function formatCategory(category) {
    return category.replaceAll("-", " "); // replace ek string ka function hota h jo replace krne k liye koi chiz
}

async function fetchProducts(url) {
    //for fetching products api
    const response = await fetch(url);
    const data = await response.json();
    // console.log(data.products);
    renderProducts(data.products);
}

function renderProducts(products) {
    productContainer.innerHTML = "";
    products.forEach((p) => {
        // p for easy way of selecting products

        let article = document.createElement("article");
        article.className = "bg-white border border-slate-200 rounded-lg p-4 flex flex-col justify-between hover:border-slate-300 hover:shadow-sm transition";

        let card = ` 
          <div class="h-48 w-full flex items-center justify-center p-3 mb-4 bg-white">
            <img src="${p.thumbnail}"
              alt="${p.title}" class="max-h-full max-w-full object-contain" loading="lazy">
          </div>
          <div class="flex-grow flex flex-col">
            <span class="text-xs font-semibold text-teal-700 uppercase tracking-wider mb-1">
              ${formatCategory(p.category)}
            </span>
            <h2 class="font-semibold text-slate-900 text-sm mb-2 line-clamp-2" title="${p.title}">
              ${p.title}
            </h2>
            <div class="mt-auto pt-2">
              <span class="text-lg font-bold text-slate-900">
                ₹${(p.price * 95).toFixed(2)}
              </span>
            </div>
            <a href="product-details.html"
              class="mt-4 block w-full text-center bg-teal-700 hover:bg-teal-800 text-white text-sm font-medium py-2 px-4 rounded transition">
              View Details
            </a>
          </div> `;

        article.innerHTML = card;
        productContainer.append(article);
    });
}

async function fetchCategories() {
    // for fetching categories api
    const response = await fetch(CATEGORY_API);
    const data = await response.json();
    // console.log(data.products);
    allCategories = [{ name: "all", slug: "all", url: PRODUCTS_API }, ...data]
    renderCategories();
}

function renderCategories(currentCategoryslug = "all") {
    categoryFilters.innerHTML = ""; // semicolam is a good practise yha nhi lgaya tha to error aya next line m

    allCategories.forEach(({ name, slug, url }) => { // before "c" was repeating 3 times below but now we did object destructuring. || edited api response {name:"all , slug : "all", url : PRODUCTS_API }
        let button = document.createElement("button");
        if (currentCategoryslug === slug) {
            button.className = "px-4 py-2 rounded-md text-sm font-medium bg-teal-700 text-white capitalize transition";
        } else {
            button.className = "px-4 py-2 rounded-md text-sm font-medium bg-white text-slate-700 border border-slate-300 hover:bg-slate-100 capitalize transition"
        }

        button.type = "button";
        button.textContent = name;
        button.dataset.category = slug; // item ka original text nikalne k liye we used that in categoryFilters.
        button.dataset.url = url;
        categoryFilters.append(button);
    });
}



categoryFilters.addEventListener("click", (e) => {
    e.stopPropagation();

    const element = e.target.closest("button"); // find out kiya kya click kiya gya h 

      if (!element) return; // check lgaya h pura div ki jagah sirf element p kam krwane k liye 
        const categoryslug = element.dataset.category //item ka text content nikala isse 
        const url = element.dataset.url
      
        renderCategories(categoryslug)
        fetchProducts(url);

    
})




searchInput.addEventListener("input", (e) => {
  e.stopPropagation();

  let value = searchInput.value;// extracted value frm search input
   
  fetchProducts(`https://dummyjson.com/products/search?q=${value}`) // search api fetch kr rhe h 

})




fetchProducts(PRODUCTS_API);
fetchCategories();

function init() { }
