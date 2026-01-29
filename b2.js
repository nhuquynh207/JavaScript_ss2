let quatityBook = Number(prompt("Số lượng sách trong thư viện"));
console.log("Số lượng sách trong thư viện:",quatityBook);

if (quatityBook<10) {
    console.log("Thư viện có ít sách");
} else if (quatityBook>=10 && quatityBook<=20){
    console.log("Thư viện có số lượng sách vừa đủ");
    
}else{
    console.log("Thư viện có nhiều sách");
    
}
