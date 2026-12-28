/**
 * @param {number} x
 * @return {boolean}
 */
var isPalindrome = function(x) {
    let sum=0;
    let num=x;
    while(x>0){
        let rem=x%10;
        sum=sum*10+rem;
        x=Math.floor(x/10);
    }
    return num===sum;
};