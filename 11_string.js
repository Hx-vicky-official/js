//conactenation of string using plus equal operator

var ourstr="i will come.";

ourstr+="i will not come";

console.log(ourstr);

//Constructing String with Variables

var newStr="vikash"+ ourstr;
console.log(newStr);

//appending vriables to strings

var vname="akash";

newStr+= vname;

console.log(vname);

//length of a string

console.log(vname.length);

//bracket notation to find first character in string

var myName= "vikash";

console.log(myName[2]);// negative indexing not allowed


//strings are immutable

myName[0]="m";

console.log(myName);// fix me

// fix
myName="Mikash";
