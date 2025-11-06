let a = +(prompt("Nhập số thứ nhất"));
let b = +(prompt("Nhập số thứ hai"));
let allowable = prompt("Nhập phép tính (+ - * /).");

let result ;
 
switch(allowable){
    case "+":
        result = a + b;
        break;
    case "-":
        result = a - b;
        break;
    case "*":
        result = a * b;
        break;
    // đối với phép chia thì tận dụng Toán tử 3 ngôi 8(ternary operator)
    // cấu tạo chung của Toán tử 3 ngôi là : ĐIỀU KIỆN  ?  a/b : giá trị nếu sai ;

    case "/":
        result = b !== 0 ? a/b : "Không thể chia cho 0!";
        break;
    default:
        result = "Không thực hiện được phép tính"
}
alert(`${a} ${allowable} ${b} = `+result);