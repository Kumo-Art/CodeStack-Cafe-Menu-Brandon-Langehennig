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

const bitesImage = document.getElementById("bites-image");
const bitesName = document.getElementById("bites-name");
const bitesPrice = document.getElementById("bites-price");
const bitesDetails = document.getElementById("bites-details");
const bitesTag = document.getElementById("bites-tag");


const nachosImage = document.getElementById("nachos-image");
const nachosName = document.getElementById("nachos-name");
const nachosPrice = document.getElementById("nachos-price");
const nachosDetails = document.getElementById("nachos-details");
const nachosTag = document.getElementById("nachos-tag");


const burgerImage = document.getElementById("burger-image");
const burgerName = document.getElementById("burger-name");
const burgerPrice = document.getElementById("burger-price");
const burgerDetails = document.getElementById("burger-details");
const burgerTag = document.getElementById("burger-tag");


const ramenImage = document.getElementById("ramen-image");
const ramenName = document.getElementById("ramen-name");
const ramenPrice = document.getElementById("ramen-price");
const ramenDetails = document.getElementById("ramen-details");
const ramenTag = document.getElementById("ramen-tag");


const bowlImage = document.getElementById("bowl-image");
const bowlName = document.getElementById("bowl-name");
const bowlPrice = document.getElementById("bowl-price");
const bowlDetails = document.getElementById("bowl-details");
const bowlTag = document.getElementById("bowl-tag");


const pizzaImage = document.getElementById("pizza-image");
const pizzaName = document.getElementById("pizza-name");
const pizzaPrice = document.getElementById("pizza-price");
const pizzaDetails = document.getElementById("pizza-details");
const pizzaTag = document.getElementById("pizza-tag");


const cookieImage = document.getElementById("cookie-image");
const cookieName = document.getElementById("cookie-name");
const cookiePrice = document.getElementById("cookie-price");
const cookieDetails = document.getElementById("cookie-details");
const cookieTag = document.getElementById("cookie-tag");


const cakeImage = document.getElementById("cake-image");
const cakeName = document.getElementById("cake-name");
const cakePrice = document.getElementById("cake-price");
const cakeDetails = document.getElementById("cake-details");
const cakeTag = document.getElementById("cake-tag");


const loopsImage = document.getElementById("loops-image");
const loopsName = document.getElementById("loops-name");
const loopsPrice = document.getElementById("loops-price");
const loopsDetails = document.getElementById("loops-details");
const loopsTag = document.getElementById("loops-tag");


const javaImage = document.getElementById("java-image");
const javaName = document.getElementById("java-name");
const javaPrice = document.getElementById("java-price");
const javaDetails = document.getElementById("java-details");
const javaTag = document.getElementById("java-tag");


const bobaImage = document.getElementById("boba-image");
const bobaName = document.getElementById("boba-name");
const bobaPrice = document.getElementById("boba-price");
const bobaDetails = document.getElementById("boba-details");
const bobaTag = document.getElementById("boba-tag");




//----------------category elements------------------------------------------//

const categoryBoot = document.getElementById("category-one");
const categoryMain = document.getElementById("category-two");
const categorySweet = document.getElementById("category-three");
const categoryFuel = document.getElementById("category-four");


//----------------------footer elements---------------------------------------//

const footName = document.getElementById("footer-name");
const footInfo = document.getElementById("footer-info");
const footHours = document.getElementById("footer-hours");
const footPhone = document.getElementById("footer-phone");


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



const categoryOne = async (id) => {
    const cat = await categoriesFetch(id);
    bootUp.textContent = cat.name
    console.log(cat);

}
categoryOne(1);

const categoryTwo = async (id) => {
    const cat = await categoriesFetch(id);
     main.textContent = cat.name;
    console.log(cat);

}

categoryTwo(2);

const categoryThree = async (id) => {
    const cat = await categoriesFetch(id);
    sweet.textContent = cat.name;
    
    console.log(cat);

}

categoryThree(3);

const categoryFour = async (id) => {
    const cat = await categoriesFetch(id);
  
    fuel.textContent = cat.name;
    console.log(cat);

}

categoryFour(4);


const itemOne = async (id) => {
    const item = await itemsFetch(id);
    itemImage.src = item.image;
    itemHead.textContent = item.name;
    itemPrice.textContent = `$${item.price}.00`;
    itemDetails.textContent = item.description;
    itemTag.textContent = item.tag;
    console.log(item);
}

itemOne(1);

const displayOne = async (id) => {
    const cat = await categoriesFetch(id);
   categoryBoot.textContent = cat.name;
}
displayOne(1);

const displayTwo = async (id) => {
    const cat = await categoriesFetch(id);
   categoryMain.textContent = cat.name;
}
displayTwo(2);

const displayThree = async (id) => {
    const cat = await categoriesFetch(id);
   categorySweet.textContent = cat.name;
}
displayThree(3);

const displayFour = async (id) => {
    const cat = await categoriesFetch(id);
   categoryFuel.textContent = cat.name;
}

displayFour(4);

const itemTwo = async (id) => {
    const item = await itemsFetch(id);
    bitesImage.src = item.image;
    bitesName.textContent = item.name;
    bitesPrice.textContent = `$${item.price}.00`;
    bitesDetails.textContent = item.description;
    bitesTag.textContent = item.tag;
}

itemTwo(2);

const itemThree = async (id) => {
    const item = await itemsFetch(id);
    nachosImage.src = item.image;
    nachosName.textContent = item.name;
    nachosPrice.textContent = `$${item.price}.00`;
    nachosDetails.textContent = item.description;
    nachosTag.textContent = item.tag;
}

itemThree(3);


const footerInfo = async (id) => {
    const foot = await restaurantFetch(id);

    footName.textContent = foot.name;
    footInfo.textContent = foot.adrress;
    footHours.textContent = foot.hours;
    footPhone.textContent = foot.phone;
    
}
footerInfo(1)


const itemFour = async (id) => {
    const item = await itemsFetch(id);
    burgerImage.src = item.image;
    burgerName.textContent = item.name;
    burgerPrice.textContent = `$${item.price}.00`;
    burgerDetails.textContent = item.description;
    burgerTag.textContent = item.tag;
}

itemFour(4);


const itemFive = async (id) => {
    const item = await itemsFetch(id);
    ramenImage.src = item.image;
    ramenName.textContent = item.name;
    ramenPrice.textContent = `$${item.price}.00`;
    ramenDetails.textContent = item.description;
    ramenTag.textContent = item.tag;
}

itemFive(5);



const itemSix = async (id) => {
    const item = await itemsFetch(id);
    bowlImage.src = item.image;
    bowlName.textContent = item.name;
    bowlPrice.textContent = `$${item.price}.00`;
    bowlDetails.textContent = item.description;
    bowlTag.textContent = item.tag;
}

itemSix(6);



const itemSeven = async (id) => {
    const item = await itemsFetch(id);
    pizzaImage.src = item.image;
    pizzaName.textContent = item.name;
    pizzaPrice.textContent = `$${item.price}.00`;
    pizzaDetails.textContent = item.description;
    pizzaTag.textContent = item.tag;
}

itemSeven(7);




const itemEight = async (id) => {
    const item = await itemsFetch(id);
    cookieImage.src = item.image;
    cookieName.textContent = item.name;
    cookiePrice.textContent = `$${item.price}.00`;
    cookieDetails.textContent = item.description;
    cookieTag.textContent = item.tag;
}

itemEight(8);




const itemNine = async (id) => {
    const item = await itemsFetch(id);
    cakeImage.src = item.image;
    cakeName.textContent = item.name;
    cakePrice.textContent = `$${item.price}.00`;
    cakeDetails.textContent = item.description;
    cakeTag.textContent = item.tag;
}

itemNine(9);



const itemTen = async (id) => {
    const item = await itemsFetch(id);
    loopsImage.src = item.image;
    loopsName.textContent = item.name;
    loopsPrice.textContent = `$${item.price}.00`;
    loopsDetails.textContent = item.description;
    loopsTag.textContent = item.tag;
}

itemTen(10);



const itemEleven = async (id) => {
    const item = await itemsFetch(id);
    javaImage.src = item.image;
    javaName.textContent = item.name;
    javaPrice.textContent = `$${item.price}.00`;
    javaDetails.textContent = item.description;
    javaTag.textContent = item.tag;
}

itemEleven(11);





const itemTwelve = async (id) => {
    const item = await itemsFetch(id);
    bobaImage.src = item.image;
    bobaName.textContent = item.name;
    bobaPrice.textContent = `$${item.price}.00`;
    bobaDetails.textContent = item.description;
    bobaTag.textContent = item.tag;
}

itemTwelve(12);