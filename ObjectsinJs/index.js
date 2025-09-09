let stuid = "StuedntID";
const Objects = {
    name: "Nikhil",
    age: 20,
    hobbies: ["coding", "reading", "gaming"],
    isStudent: true,
    [stuid]: "SR24BSIT093",
    address: {
        street: "123 Main St",
        city: "Surat",
        country: "India"
    },
    greet: function () {
        return "Hello, my name is " + this.name + " And My Student ID is " + this[stuid];
    }
};

console.log("Name", Objects.name);
console.log("All Hobbi", Objects.hobbies);
console.log("Selected Hobbis", Objects.hobbies[1]);
console.log("Address", Objects.address.city);


Objects.job = "React Native Developer";
console.log("Updated Object", Objects);

Objects.age = 19;
console.log("Updated Age", Objects.age);

console.log(Objects.greet());


let a = 10;
const modify = (x) => (x = 20);
console.log(modify(a));// 20
console.log(a);//10


const modifyObj = (obj) => (obj.name = "Nikhil Keshvala");
console.log(modifyObj(Objects.name));// Nikhil Keshvala


console.log(...Objects.name);


//Method
const A = { a: 1, b: 5 };
const B = { b: 3, c: 8 };

//assign
const AB = Object.assign(A, B);
console.log(AB);


const freeze = Object.freeze(B);
console.log(freeze);
B.b = 10;
console.log(B);



const Student = {
    name: "Nikhil",
    age: 20,
    greades: {
        Math: 90,
        Science: 85,
        English: 88
    },
};
console.log(Student);

const addStubject = (obj, key, value) => {
    obj[key] = value;
    return obj;
}

addStubject(Student.greades, "History", 92);
console.log(Student);


console.log(Objects.name);
console.log(Objects.addr.cit);
