function isPrime(num){
    if(num<2)return false;
    
    for(i=2;i<num;i++){
        if(num%i===0){
            return false;
        }
    }return true;
}

function print(limit){
    console.log(`prime no up ${limit}:`);
    
    for(let i=2; i<=limit; i++){
        if(isPrime(i)){
            console.log(i);
        }
        
    }
}

print(40);