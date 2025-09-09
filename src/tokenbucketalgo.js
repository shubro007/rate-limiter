

const size = 10; //Bucket size
const bucket = new Array(size);  //bucket

const refill_rate = 5;

function  start(){

    setTimeout(() => {
    let count = 0;
    while (bucket.length<5 && count<refill_rate){
        bucket.push(0);
        count++;
    } 
    start();
   }, 1000);
}

function consumeToken() {
    if (bucket.length > 0) {
        bucket.pop();
        return true;
    }
    return false;
}

function getTokenCount() {
    return bucket.length;
}

start();

module.exports = {
    consumeToken,
    getTokenCount
};

