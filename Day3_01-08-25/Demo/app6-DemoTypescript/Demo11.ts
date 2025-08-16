
//TypeScript class
class Student{
    private name : string;

    public constructor(name:string){
        this.name = name;
    }
    public getName():string{
        return this.name;
    }
}
const student = new Student("Rakesh");
console.log(student.getName());