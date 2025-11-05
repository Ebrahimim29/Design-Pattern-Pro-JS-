const user1 = {
    name: "Abbas",
    age: 30
};

const user2 = {
    name: "Amir",
    age: 23
};

console.log(user1);
console.log(user2);

//-----1-Creational Patterns
//----------------------1-1-Constructor Pattern:
function User(name, age) {
    this.name = name;
    this.age = age;
}

const user3 = new User("Hassan", 29);
const user4 = new User("kami", 87);

console.log(user3);
console.log(user4);

//---------------------
//روش سنتی بدون پترن ==> اینجا هر سگ یه کپی از تابع (برک) داره، یعنی حافظه هدر می ره
function Dog(name) {
    this.name = name;
    this.bark = function () {
        console.log("Woof");
    };
}

//-----------------------1-2-Prototype Pattern:
function Dog1(name) {
    this.name = name;
}

//اضافه کردن متد برک به پروتوتایپ
Dog1.prototype.bark = function () {
    console.log("Woof!");
}

//ساخت نمونه از سگ
const myDog = new Dog1("Buddy");
myDog.bark();

//-----------------
//روش سنتی بدون پترن
const configA = {
    appName: "MyApp"
};
const configB = {
    appName: "MyApp"
};
//دو تا آبجکت جدا هستن و اگر یکی تغییر کنه، اون یکی خبردار نمی شه

//------------------------1-3-Singleton Pattern:
class Config {
    static instance;

    constructor(appName) {
        //اگر قبلا نمونه ساخته شده، همونو برگردون
        if (Config.instance) {
            console.log(`نمونه قبلی برگدونده شد: ${Config.instance.appName}`);
            return Config.instance;
        }

        //در غیر اینصورت مقدار جدید بساز
        this.appName = appName;
        Config.instance = this; //یه کپی از اولین نمونه ساخته شده در خود کلاس نگه می داره
        console.log(`نمونه جدید ساخته شد با نام: ${this.appName}`);
    }
}

const config1 = new Config("MyApp");
console.log(config1);

const config2 = new Config("NewApp");
console.log(config2.appName);

//---------------------1-4-Factory Pattern:
const myuser1 = {
    role: "admin",
    canEdit: true,
    canDelete: true
};
const myuser2 = {
    role: "guest",
    canEdit: false,
    canDelete: false
};

function userFactory(role) {
    if (role === "admin") {
        return {
            role,
            canEdit: true,
            canDelete: true
        };
    }
    if (role === "user"){
        return {
            role,
            canEdit:false,
            canDelete:false
        };
    }
}

//یعنی یه تابع داریم که خودش براساس نیاز ما، شی مناسب رو میسازه
const admin = userFactory("admin");
const guest = userFactory("user");

console.log(admin);
console.log(guest);

//------Example
function VehicleFactory() {}

VehicleFactory.prototype.createVehicle = function (type) {
    switch (type) {
        case "car": return{type:"car", wheels:4};     
        case "bike": return{type: "bike", wheels:2};    
        }
};

const factory = new VehicleFactory();
const car = factory.createVehicle("bike");

console.log(car);


//---2-Structural Patterns
//--------------2-1-Module Pattern: برای سازماندهی و مخفی سازی داده هاست
const CounterModule = (function () {
    let counter = 0;
    function increase() {
        counter ++;
    }
    function getCount() {
        return counter;
    }
    return {
        increase,
        getCount
    };
})();

CounterModule.increase();
CounterModule.increase();
CounterModule.increase();
CounterModule.increase();

console.log(CounterModule.getCount());

//---------------2-2-Decorator Pattern: برای افزودن قابلیت جدید بدون تغییر ساختار اصلی
function Car() {
    this.cost = function () {
        return 20000000 ;
    };
}

function addSunroof(car) {
    const oldCost = car.cost();
    //تابع اصلی با یک نسخه جدید و با استفاده از این پترن تزیین (Decorate) میشه.
    car.cost = function() {  
        return oldCost + 15000000;
    };
}

const myCar = new Car();
addSunroof(myCar);
console.log(myCar.cost());

//-------3-Behavioral Patterns
//---------------3-1-Observer Pattern: برای اطلاع رسانی خودکار بین بخش ها
class Subject {
    constructor(){
        this.observers = [];
    }

    subscribe(fn){
        this.observers.push(fn);
        console.log("لحظه اعمال تغییر");        
    }

    notify(data){
        this.observers.forEach(fn => fn(data));
    }
}

const subject = new Subject();

subject.subscribe(data => console.log("UI updated:" , data));
subject.subscribe(data => console.log("Logger:" , data));
console.log(subject);

subject.notify(50);
subject.notify(10);

//--------------------3-2-Strategy Pattern: برای جدا کردن رفتارها و حذف شرط های تو در تو
//Strategy: قلب آن مجموعه پیاده سازی های مستقل که می شود بین شان سوییچ کرد
const strategies = {
    gold: price => price * 0.8,
    silver: price => price * 0.9,
    normal: price => price
};

function calculate(price , type) {
    return strategies[type](price);
}

console.log(calculate(100, "silver"));

