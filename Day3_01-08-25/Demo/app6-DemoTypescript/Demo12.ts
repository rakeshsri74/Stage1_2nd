
//TypeScript interface and inheritance
interface Shape{
    getArea:()=>number;
}
class Rectangle implements Shape{
        public getArea():number{
            return 200;
        }
}
const myRec = new Rectangle();
console.log(myRec.getArea());