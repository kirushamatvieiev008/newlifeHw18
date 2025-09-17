// task2
const body = document.body;
body.insertAdjacentHTML('afterbegin', `<ul class='ingredients'></ul>`)
const ulIngridients = document.querySelector(".ingredients");

const ingredients = [
  "Картопля",
  "Гриби",
  "Часник",
  "Помідори",
  "Зелень",
  "Приправи",
];

const liIngridient = ingredients.map((li) => {
    ulIngridients.insertAdjacentHTML('beforeend', `<li>${li}</li>`)
})

// task3

const gallery = document.querySelector(".gallery");
console.log(gallery);


const images = [
    {
        url:
        'https://images.pexels.com/photos/140134/pexels-photo-140134.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
        alt: 'White and Black Long Fur Cat',
    },
    {
        url:
        'https://images.pexels.com/photos/213399/pexels-photo-213399.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
        alt: 'Orange and White Koi Fish Near Yellow Koi Fish',
    },
    {
        url:
        'https://images.pexels.com/photos/219943/pexels-photo-219943.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
        alt: 'Group of Horses Running',
    },
];
const liPhotosImages = [];

const lis = images.map((liPhoto) => {
    const list = `<li><img src="${liPhoto.url}" alt="${liPhoto.alt}"></li>`;
    gallery.insertAdjacentHTML('afterbegin', `${list}`);
})

// task4
let counterValue = 0;

const decrementBtn = document.querySelector('[data-action="decrement"]');
const increament = document.querySelector('[data-action="increment"]');
const value = document.querySelector('.value');

decrementBtn.addEventListener('click', (event) => {
    
    counterValue = counterValue - 1;
    value.textContent = counterValue;
})

increament.addEventListener('click', (event) => {
    counterValue = counterValue + 1;
    value.textContent = counterValue;
})
