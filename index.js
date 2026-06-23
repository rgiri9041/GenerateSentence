 function generateSentence(desc, arr){

    let baseString = `The ${arr.length} ${desc} are `
    const lastIndex = arr.length - 1
    for (let i = 0; i< arr.length; i++){

        if(i === lastIndex){
            baseString += arr[i]
        }
        else{
            baseString+= arr[i] + ","
        }
    }
    return baseString
 }

 let sentence = generateSentence("highest mountains", ["Mount Everest", "K2"])
 let sentence1 = generateSentence("largest countries ", ["RUSIA", "USA", "CANADA"])
console.log(sentence1)
 console.log(sentence)
