let bookName = prompt("Nhập tên cuốn sách:");
let authorBook = prompt("Tên tác giả");
let bookYear =prompt("Năm xuất bản");
bookYear= Number(bookYear);
let year = new Date().getFullYear();

console.log("Tên sách:",bookName);
console.log("Tên tác giả:",authorBook);


if (bookYear==year) {
    console.log("Đây là sách mới!");
    
} else if ((year-bookYear)<=5){
    console.log("Sách khá mới");
    
}else{
    console.log("Sách đã cũ");
    
}