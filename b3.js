let bookName = prompt("Tên sách");
let type_of_book = prompt("Thể loại sách (Khoa học/Lịch sử/Văn học/Truyện)");
let statusBook = prompt("Tình trạng sách (có sẵn/đã mượn)");

type_of_book = type_of_book.toLowerCase();
if (type_of_book=="Khoa học" || type_of_book=="lịch sử") {
    if(statusBook=="có sẵn"){
        console.log("Sách này có sẵn trong thư viện");
        
    }else{
        console.log("Sách đã được mượn");
        
    }
} else if (type_of_book=="văn học" || type_of_book=="truyện"){
    console.log("Sachs này có thể đọc giải trí");
    
}
