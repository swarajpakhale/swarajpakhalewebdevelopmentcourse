// console.log("hello coders");

const newElement = document.createElement("h2");
newElement.textContent = "strike is coming";
newElement.id = "second";

// select element
const element = document.getElementById("first");
// element.after(newElement);
element.after(newElement);

const newElement2 = document.createElement("h3");
newElement2.textContent = "tommorrow is final of puneri paltan";
newElement2.id = "third";
// newElement2.className = "diwali";
// newElement2.className = "Holi";
newElement2.classList.add("diwali");
newElement2.classList.add("christmas");

newElement2.style.backgroundColor = "brown";
newElement2.style.fontsize = "20px";
newElement2.setAttribute("hello","ji");

element.before(newElement2);
console.log(newElement2.getAttribute("class"));

// const list = document.createElement("li");
// list.textContent = "Milk";

// const unorderElement = document.getElementById("listing");

// const list2 = document.createElement("li" );
// list2.textContent = "cake";

// const list3 = document.createElement("li");
// list3.textContent = "Halwa";

// unorderElement.append(list);

// unorderElement.append(list2);

// unorderElement.prepend(list3); // prepend matlab me use element ko pehle attach kar raha hu


// unorderElement.children[1].after(list3);

// const arr = ["Milk","Halwa","Mithai","gulab jamun","motichur ke laddu"];

// const unorderElement = document.getElementById("listing");
// const fragment = document.createDocumentFragment();

// for(let food of arr){
//     const list  = document.createElement("li");
//     list.textContent = food;
//     fragment.append(list);
// }

// unorderElement.append(fragment);


const month = document.getElementById("ten");
const lister = document.createElement("li");  
// lister.textContent = "<img src='https://i.pinimg.com/474x/51/51/cd/5151cd36e805777f86ec63d580c4c173.jpg'>";
lister.innerHTML = "<img src='https://i.pinimg.com/474x/51/51/cd/5151cd36e805777f86ec63d580c4c173.jpg'>";


month.prepend(lister);













































