class User{
    constructor(name,age){
        this.name = name;
        this.age = age;
    }
    viewData(){
      console.log(`name = ${this.name}`);
      console.log(`age = ${this.age}`);
      
   }
}
class Admin extends User{

    constructor(name,age){
        super(name,age);
    }
   editData(){
     super.viewData();
   }
}
let obj = new Admin("Abdul",12);
console.log(obj);
console.log(obj.editData());

