let fullName= prompt("Nhập Họ và tên:");
let role = prompt("Nhập vai trò");
let balance = prompt("Số dư tào khoản thẻ:");
let status_library = prompt("Trạng thái thư viện thẻ:");
let out_of_date = prompt("Số nagyf trả sách qua hạn:");
let fine=0;
let massageRole;
let result;

role=role.toLowerCase();

switch (role) {
    case "admin":
        console.log("Chào Admin, bạn có toàn quyền hệ thống");
        massageRole = "Chào Admin, bạn có toàn quyền hệ thống";
        
        break;
        case "student":
            console.log("Chào sinh viên, bạn có thể mượn sách");
            massageRole = "Chào sinh viên, bạn có thể mượn sách";
            if (fullName && balance>0 && status_library==="true") {
                console.log("ĐƯỢC PHÉP MƯỢN SÁCH");
                result = "ĐƯỢC PHÉP MƯỢN SÁCH";
                if (out_of_date<=0) {
                    console.log("Cảm ơn bạn đã trả đúng hạn");
                    
                }else if (out_of_date>=1 && out_of_date<=5){
                    fine = 5000*out_of_date;
                    console.log("Số tiền phạt:",fine,"đ");
                    
                }else if (out_of_date<=10) {
                    fine = 10000 * out_of_date;
                    console.log("Số tiền phạt:",fine,"đ");
                    
                }else{
                    console.log("số tiền phạt",fine=200000,"đ");
                    console.log("CẢNH BÁO TÀI KHOẢN BỊ KHÓA"); 
                }
                
            } else {
                console.log("YÊU CẦU BỊ TỪ CHỐI.Lý do:");
                result = "YÊU CẦU BỊ TỪ CHỐI";
                if (!fullName) {
                    console.log("Tên người dùng đang để trống");
                    
                }else if (role!=="student" && role!=="admin"){
                    console.log("Vai trò không hợp lệ");
                    
                }else if (balance<=0){
                    console.log("Số dư tài khoản phải lớn hơn 0");
                    
                }else if (!status_library){
                    console.log("Thẻ đã bị khóa");
                }else{
                    console.log("Không rõ lý do");
                    
                }
            }
            break;
    case "guest":
        console.log("Chào khách, bạn chỉ có thể đọc tại chỗ");
        massageRole = "Chào khách, bạn chỉ có thể đọc tại chỗ";
        break;
    default:
        console.log("Lỗi:Vai trò không hợp lệ!");
        break;
}        

console.log(`
    	--- HỆ THỐNG MƯỢN TRẢ ---

            Người dùng: ${fullName};
            
            Quyền hạn: ${massageRole};
            
            Kết quả mượn: ${result};
            
            Tình trạng trả sách: ${out_of_date>0 ? `Đã quá ${out_of_date} ngày`: `Đã trả sách đúng hạn`}
            
            Tiền phạt: ${fine};
    `);


