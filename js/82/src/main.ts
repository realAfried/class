import './style.css'


document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<div>Hello World</div>
`;

interface item {
  name: string,
  price: number,
  color: string,
}


function printItem(item: item){
  console.log(`${item.name} cost ${item.price} the color is ${item.color}`)
}

function lowPrice(item : item) : boolean{
  return item.price < 5
}

const soda :item = {
  name: "coke",
  price :3,
  color: "red"
}

console.log(lowPrice(soda))


printItem(soda)

class Food {
  name: string;
  taste: string;
  calories: number;

  constructor(name: string , taste: string, calories: number){
    this.name = name,
    this.taste = taste,
    this.calories = calories
  }

  cookFood() {
    console.log(`we are making ${this.taste} tasting ${this.name} which has ${this.calories} calories`)
  }
}

const bananaPudding = new Food("banana pudding", "yummy", 150);

bananaPudding.cookFood()

