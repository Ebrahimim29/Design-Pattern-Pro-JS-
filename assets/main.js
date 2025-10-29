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

//--------1-Constructor Pattern:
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
    this.bark = function() {
        console.log("Woof");        
    };
}

//------------------------2-Prototype Pattern:
function Dog1(name) {
    this.name = name;
}

//اضافه کردن متد برک به پروتوتایپ
Dog1.prototype.bark = function() {
    console.log("Woof!");    
}

//ساخت نمونه از سگ
const myDog = new Dog1("Buddy");
myDog.bark();

//-----------------
//روش سنتی بدون پترن
const configA = {appName : "MyApp"};
const configB = {appName : "MyApp"};
//دو تا آبجکت جدا هستن و اگر یکی تغییر کنه، اون یکی خبردار نمی شه

//-------------------------3-Singleton Pattern:
class Config{
    static instance;

    constructor(appName){
        //اگر قبلا نمونه ساخته شده، همونو برگردون
        if(Config.instance){
            console.log(`نمونه قبلی برگدونده شد: ${Config.instance.appName}`);
            return Config.instance;
        }

        //در غیر اینصورت مقدار جدید بساز
        this.appName = appName;
        Config.instance = this; //یه کپی از اولین نمونه ساخته شده در خود کلاس نگه می داره
        console.log(`نمونه جدید ساخته شد با نام: ${this.appName}`);
        
    }
}
