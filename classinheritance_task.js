class Vehicle{
    constructor(name, model, color){
        this.name= name;
        this.model= model;
        this.color= color;
    }
    drive(){
        console.log(this.name+ " is moving")
    }
}

class Bike extends Vehicle{
    constructor(name, model, color){
        super(name, model, color);
    }
    drive(){
        console.log(this.name+ " is riding smoothly")
        console.log(this.model+ " is a pocket rocket")
    }
}
const myBike = new Bike("Yamaha", "MT15")
myBike.drive()


class Student{
    constructor(marks, rollno, address){
        this.marks = marks
        this.rollno = rollno
        this.address = address
    }

}
class Programmer extends Student{
    constructor(marks, rollno, address){
        super(marks, rollno, address)
    }
    call(){
        console.log(this.marks+ " is a good mark")
    }
}   
const myProgrammer = new Programmer(80)
myProgrammer.call()

class Rollno extends Student{
    constructor(rollno){
        super()              
        this.rollno = rollno;  
    }
    property(){
        console.log("His rollno. is:", this.rollno)
    }
}
const myStudent = new Rollno(30)
myStudent.property()


class Address extends Student{
    constructor(address){
        super()
        this.address = address
    }
    newaddress(){
        console.log("His address is: ",+this.address)
    }
}
const myAddress = new Address("Balkot")
myAddress.newaddress() 