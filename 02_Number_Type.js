function numberType(num) {
    let result
    if (num>0) {
        result = "Positive Number"
    } else if (num<0) {
        result = "Negative Number"
    } else {
        result ="Zero"
    }
      return result
}

//let num = 0
//console.log(numberType(num))

//let num = 88
//console.log(numberType(num))

let num = -55
console.log(numberType(num))