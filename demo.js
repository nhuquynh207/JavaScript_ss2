//SỰ khác nhau giữa toán tử so sánh : == và ===
const variable_1 = 10;//type:number
const variable_2 = "10";//type:string
console.log("Khi so sánh với ==:",variable_1==variable_2); 
//toán tử so sánh "==":Chỉ so sánh về mặt giá trị,không quan tâm dữ liệu
// toán tử so sánh "===":So sánh cả về mặt giá trị và kiểu dữ liệu

console.log("khi so sánh với ===:",variable_1===variable_2);

console.log("Khi kiểm tra với !=",variable_1 != variable_2);

console.log("Khi kiểm tra với !==",variable_1 !== variable_2);

//Câu lệnh điều kiện
//1.Nếu có 1 điều kiện
const myAge = 1;

if(myAge >=18 ){
    console.log("Đủ tuổi lái xe!");
}

//2.Nếu có 2 điều kiện
if(myAge >=18) {
    console.log("Đủ tuổi");
}else{
    console.log("Chưa đủ tuổi lái xe");
}

//Trên 2 điều kiện
// if() {

// }else if{

// }else{

// }

//Khi nào nên dùng if - else if - else: Khi điều kiện "nằm trong khoảng"

//Câu lệnh swith - case :DÙng toán tử so sánh ===
const day = 2;
// const day = "2"; -->Không hợp lệ

switch (day) {
    case 2:
        console.log("Thứ 2");
        break;
    case 3:
        console.log("Thứ 3");
        break;
    case 4:
        console.log("Thứ 4");
        break;
    case 5:
        console.log("Thứ 5");
        break;
    case 6:
        console.log("Thứ 6");
        break;
    case 7:
        console.log("Thứ 7");
        break;
    case 8:
        console.log("Chủ nhật");
        break;

    default:
        console.log("Không hợp lệ");
        break;
}