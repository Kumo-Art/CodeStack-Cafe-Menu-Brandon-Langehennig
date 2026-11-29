// Write your JavaScript here.
//--------------------Fetch------------------------------
import { categoriesFetch, itemsFetch, restaurantFetch } from "./dataservices.js";  


//-------------------------grab elements----------------------------------------//

//------------------------restaurant info elements-------------------------//
const restName1 = document.getElementById("restaurant-name");
const tagLine = document.getElementById("tagline");
const loc = document.getElementById("location");
const openHours = document.getElementById("hours");
const number = document.getElementById("phone");

//------------------Categories nav bar elements-----------------------------------//

const bootUp = document.getElementById("boot-up");
const main = document.getElementById("main-function");
const sweet = document.getElementById("sweet-syntax");
const fuel = document.getElementById("fuel");

//--------------------items elements-----------------------------------------//

const itemImage = document.getElementById("item-image");
const itemHead = document.getElementById("item-head");
const itemPrice = document.getElementById("item-price");
const itemDetails = document.getElementById("item-details");
const itemTag = document.getElementById("item-tagline");

const articleOne = document.getElementById("article-one");
const articleTwo = document.getElementById("article-two");


//-------------------------Functions----------------------------------------//

const restaurantInfo = async (id) => {
    
    const rest = await restaurantFetch(id);
    restName1.textContent = rest.name;
    tagLine.textContent = rest.tagLine;
    loc.textContent = rest.adrress;
    openHours.textContent = rest.hours;
    number.textContent = rest.phone;

    console.log(rest);
}

restaurantInfo(1);



const categoryText = async (id) => {
    const cat = await categoriesFetch(id);
    bootUp.textContent = cat.name
    main.textContent = cat.name;
    sweet.textContent = cat.name;
    fuel.textContent = cat.name;
    console.log(cat);

}

categoryText(2,3,4)


const itemsInfo = async (id) => {
    const item = await itemsFetch(id);
    itemImage.src = item.image;
    itemHead.textContent = item.name;
    itemPrice.textContent = `$${item.price}.00`;
    itemDetails.textContent = item.description;
    itemTag.textContent = item.tag;
    console.log(item);
}

itemsInfo(1);

