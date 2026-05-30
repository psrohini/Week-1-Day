function reverseString(a) {
    let reversed = ""
    for (let i = a.length - 1; i >= 0; i--) {
        reversed += a[i];
    }
    console.log("Reversed String:", reversed)
    return reversed;
}

function isPalindrome(a) {
    let reversed = reverseString(a);
    if (a === reversed) {
        return true;
    } else {
        return false;
    }
}

let input = "level";
console.log("Palindrome:", isPalindrome(input))