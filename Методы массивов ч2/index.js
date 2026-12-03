let arr = ["апельсин", "киви" , "банан"]

console.log(arr.find((item)=> item == "апельсин"));



let cars =  ["mers", "audi","bmw"]
// find() - перебирает элемента массива и возращает элемент по условию
console.log(cars.find((item)=> item == "audi"));

let fruit = arr.find((item, index, array) =>{
    console.log(index);
    console.log(array);

    return item == "апельсин"
    
})
console.log('apc:' + fruit);


//filter() - ищет элемент из массива и возращает все что  совпадает с условием

let arr2 = ["апельсин", "киви" , "банан"]
//             0          1         2
let fruitFilter = arr2.filter((item)=>item == "банан" || item == "апельсин")

console.log(fruitFilter);


//map() - перебирает элмененты массива и возращает новый массив

let phones = ["apple", "samsung","ksiomy","nokio", "honnor"]

let phonesFilters = phones.filter((item)=> item == "apple" || item == "ksiomy" || item == "samsung")
console.log(phonesFilters);


//map() - перебирает элмененты массива и возращает новый массив


let arr3 = ["апельсин", "киви" , "банан"]
console.log(arr3);


let newArray = arr3.map((item)=>{
    return "фрукт : " + item 
})

console.log(newArray);

//reduce() - Методы arr.reduce и arr.reduceRight используются для вычисления какого-нибудь единого значения на основе всего массива.
//Функция применяется по очереди ко всем элементам массива и «переносит» свой результат на следующий вызов.

let number = [22, 1,2,6,2,8,3,5]
let result = number.reduce((sum, item) => sum + item, 0);
console.log(result);
