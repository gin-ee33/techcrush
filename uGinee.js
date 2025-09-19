  //  console.log("Matric number: BD/2025/TC3/167")

// for (let i = 0; i < 10; i++) {
//   let row = [];
//   for (let j = 0; j < 10; j++) {
//     row += (i + j) + "\t";
//   }
//   console.log(row);
// }

// for (let i = 1; i <= 50; i++) {
//   if (i % 3 === 0 && i % 5 === 0) {
//     console.log("FizzBuzz");
//   } else if (i % 3 === 0) {
//     console.log("Fizz");
//   } else if (i % 5 === 0) {
//     console.log("Buzz");
//   } else {
//     console.log(i);
//   }
// }

// let mul = function (x , y){
// return x * y;
// };
// console.log(mul(333, 333));
 

// function calculate_area(shape, value1, value2 = null){
//   if (shape === "circle"){
//     let radius = value1;
//      const area = Math.PI * (radius * radius);
//      console.log("Area:", area);
//   } else if (shape === "rectangle") {
//     let length = value1; 
//      let width  = value2;
//        const area = length * width;
//     console.log('Area:', area);
//   } else if (shape === "square") {
//         let side = value1;
//         const area = side * side;
//      console.log("Area", area);}
//     else {
//      console.log("Invalid shape. Please use circle, rectangle, or square.");
//   }
// } 



// console.log(calculate_area('circle', 88)) 
// console.log(calculate_area('rectangle', 55, 200))
// console.log(calculate_area('square', 55))







// class shape{
//   constructor (value1, value2){
//     this.value1 = value1
//     this.value2 = value2
//   }
//   Area() {
//   }
// }

// class circle extends shape {
//   constructor (radius){
//     super();
//     this.radius = radius
//   }
//   calculateArea(){
//       return Math.PI * (this.radius ** 2);
//   }
// }

// class rectangle extends shape {
//   constructor (length, width){
//     super();
//     this.width = width
//     this.length = length
//   }
//   calculateArea(){
//     return this.length * this.width
//   }
// }

// class square extends shape{
//   constructor(side){
//     super();
//      this.side = side
//   }
//   calculateArea(){
//     return this.side * this.side
//   }
// }
// let circle_calc = new circle(2727)
// let rectangle_calc = new rectangle(123, 339)
// let square_calc = new square (234, 456)

// console.log(circle_calc.area());
// console.log(rectangle_calc.area());


class Shape {
  constructor(value1, value2) {
    this.value1 = value1;
    this.value2 = value2;
  }
  area() {
    // throw new Error("area() must be implemented in subclass");
  }
}

class Circle extends Shape {
  constructor(radius) {
    super();
    this.radius = radius;
  }
  area() {
    return Math.PI * (this.radius ** 2);
  }
}

class Rectangle extends Shape {
  constructor(length, width) {
    super();
    this.length = length;
    this.width = width;
  }
  area() {
    return this.length * this.width;
  }
}

class Square extends Shape {
  constructor(side) {
    super();
    this.side = side;
  }
  area() {
    return this.side * this.side;
  }
}

let circle_calc = new Circle(2727);
let rectangle_calc = new Rectangle(123, 339);
let square_calc = new Square(234);

console.log("Circle area:", circle_calc.area());
console.log("Rectangle area:", rectangle_calc.area());
console.log("Square area:", square_calc.area());




// class Student {
//   constructor(name,)
// }