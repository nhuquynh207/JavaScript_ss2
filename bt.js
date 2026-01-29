//tạo mã ngẫu nhiên với format sau :
// lấy 3 lí tự cuối trọng họ và tên cảu bản thân mình + tháng hiện tại + ngayf sinh

let fullName = "Nguyễn Như Quỳnh";
let month = new Date().getMonth()+1;
let birth = 23;
console.log("3 kí tự cuối:",fullName.slice(-3));


let code = `${fullName.slice(-3)}-${month}-${birth}`;
console.log("MÃ:",code);
