const person ={
    myName : "Mina Ruth",
    myAge : 20,
    ProgrammingLanguage:"javascript and Python",

    introduction(){
        return `My name is ${this.myName}. I'm ${this.myAge} years oldand my favourite programming languages are ${this.ProgrammingLanguage}.`

    }
};

console.log(person.introduction());