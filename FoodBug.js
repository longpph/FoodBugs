/**
 * HỆ THỐNG XỬ LÝ ĐƠN HÀNG - FOODBUG (LEGACY CODE)
 * Lỗi thiết kế: "God Function" - Hàm ôm đồm quá nhiều trách nhiệm.
 */

function validateOrder(order){
    if (!order.items || order.items.length === 0) {
        return { status: "FAILED", message: "Đơn hàng rỗng!" };
    }
    if (!order.email || !order.email.includes("@")) {
        return { status: "FAILED", message: "Email không hợp lệ!" };
    }
    return { status: "TRUE"};
}

function calculateTotal(order){
    let totalAmount = 0;
    for (let item of order.items) {
        totalAmount += item.price * item.quantity;
    }
    return totalAmount + (totalAmount * 0.1); 
}

function saveToDatabase(order, totalAmount){
    let dbRecord = {
        orderId: Math.floor(Math.random() * 1000),
        amount: totalAmount,
        status: "PAID"
    };
    console.log(`[DB] Đã lưu đơn hàng ${dbRecord.orderId} vào CSDL.`);
    return dbRecord.orderId;
}

function sendEmail(order, totalAmount, orderID){
    console.log(`[EMAIL] Đang gửi biên lai tới ${order.email}...`);
    console.log(`[EMAIL] Nội dung: Tổng tiền của bạn là ${totalAmount} VND.`);
    return { status: "SUCCESS", orderID: orderID, total: totalAmount };
}

// --- KHU VỰC THỬ NGHIỆM CỦA HỌC VIÊN ---
const mockOrder = {
    email: "khachhang@gmail.com",
    items: [
        { name: "Pizza", price: 150000, quantity: 2 },
        { name: "Coca", price: 20000, quantity: 3 }
    ]
};
if (validateOrder(mockOrder).status !== "FAILED") {
    console.log(validateOrder(mockOrder));
    console.log(calculateTotal(mockOrder));
    let totalAmount = calculateTotal(mockOrder);
    console.log(saveToDatabase(mockOrder, totalAmount));
    let orderID = saveToDatabase(mockOrder, totalAmount);
    console.log(sendEmail(mockOrder, totalAmount, orderID));
}else{
    console.log(validateOrder(mockOrder).message);
}