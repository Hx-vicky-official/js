function wordBlanks(myNoun,myAdjective,myVerb,myAdverb){
    //your code below this line
    var result="";
    result += "The "+ myAdjective +" " + myNoun +" " + myVerb + " to the store " + myAdverb;

    //your code above this line
    return result;

}

console.log(wordBlanks("dog","big","ran","quickly"));
console.log(wordBlanks("bike","slow","flew","slowly"));
