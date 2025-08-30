## 1. Singleton Pattern
- Đảm bảo một **class chỉ có duy nhất một instance** trong toàn bộ ứng dụng.  
- Cung cấp **điểm truy cập toàn cục** đến instance đó.  

### Khi nào dùng?
- Quản lý trạng thái/tài nguyên chung: Logging, Config, Database connection.

## 2. Repository Pattern

- Gom các hàm **query Database** vào một class Repository riêng biệt.
- Ẩn đi chi tiết query, giúp dễ bảo trì, dễ thay đổi DB (MySQL, MongoDB, PostgreSQL...).

### Khi nào dùng?

- Khi muốn **tách biệt logic truy vấn DB** khỏi business logic.

## 3. Factory Pattern

- Tách biệt **logic khởi tạo object** khỏi code sử dụng.
- Thay vì gọi trực tiếp `new ClassA()` hay new `ClassB()` → dùng `Factory.create(type)`.

### Khi nào dùng?

- Khi có nhiều loại object khác nhau.
- Khi muốn giảm **phụ thuộc** vào class cụ thể.

## 4. Facade Pattern

- **Đơn giản hóa việc sử dụng nhiều module phức tạp** bằng một API thống nhất.
- Giúp code client dễ gọi, không cần biết chi tiết nội bộ.

### Khi nào dùng?

- Khi có nhiều subsystem phức tạp.
- Khi muốn cung cấp **API gọn gàng** cho bên ngoài.

## 5. Observer Pattern

- Kết nối **One-to-Many**: khi **Subject** thay đổi, các **Observer** sẽ được thông báo và cập nhật.
- Trong Node.js thường dùng **EventEmitter** thay vì viết tay.

### Khi nào dùng?

- Khi nhiều thành phần cần được **cập nhật đồng bộ** theo một sự kiện.

## 6. Strategy pattern
- Thay vì viết một hàm khổng lồ chứa nhiều `if/else` hoặc `switch-case`, ta tách riêng từng chiến lược (strategy) ra thành các class/hàm riêng.
- Sau đó, inject/áp dụng strategy nào thì hành vi sẽ thay đổi theo mà không cần sửa code cũ.
- Hữu ích khi muốn tách biệt logic thay đổi thường xuyên (như thuật toán, cách tính toán, cách xử lý) khỏi phần còn lại của ứng dụng.

### Khi nào dùng?

- Khi bạn có nhiều cách để thực hiện cùng một hành động.
- Muốn dễ thay đổi logic mà không sửa code chính.

## 📌 Tổng kết

* **Singleton**: 1 instance duy nhất (DB, Config, Logger).
* **Repository**: Tách biệt logic query DB.
* **Factory**: Khởi tạo object linh hoạt.
* **Facade**: API gọn gàng cho hệ thống phức tạp.
* **Observer**: Event-driven, dùng khi có nhiều bên lắng nghe.
* **Strategy**: Thay đổi thuật toán/hành vi khác nhau tại runtime mà không thay đổi client.