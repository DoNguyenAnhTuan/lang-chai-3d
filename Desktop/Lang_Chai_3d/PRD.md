# PRD — Game web 3D "Làng chài 3D"

## 1. Mục đích

Tạo game web 3D dành cho học sinh cấp 2–3 bằng Vite, Three.js và JavaScript thuần. Game giúp người chơi:

- Quản lý một đàn cá dùng chung của cả làng.
- So sánh cần câu và lựa chọn địa điểm để câu.
- Nhận biết sự khác nhau giữa cá thường, hiếm và huyền thoại.
- Thu thập 9 loài, bán cá và quản lý xu.
- Hiểu tác động của câu quá nhiều đến tài nguyên bền vững.

Giao diện, hướng dẫn, thông báo và kết quả đều bằng tiếng Việt.

## 2. Người chơi mục tiêu

- Học sinh cấp 2–3.
- Người chơi dùng chuột, bàn phím hoặc cảm ứng.
- Giáo viên cần có chế độ tự chạy các phép thử luật chơi.
- Không cần hiểu thuật ngữ kinh tế phức tạp.

## 3. Tổng quan lối chơi

- Trò chơi kéo dài 10 ngày.
- Cả làng dùng chung một đàn **100 con cá**.
- Người chơi chọn cần câu và địa điểm, sau đó thực hiện thao tác câu.
- Mỗi ngày được thả cần tối đa **6 lần**.
- Cá câu được vào giỏ theo từng mẻ; người chơi có thể bán mẻ ở nhà chài để nhận xu.
- Khi bấm **"Kết thúc ngày"**, đàn cá còn lại tăng 20%, làm tròn xuống và tối đa 100.
- Hết cá thì thua; còn cá sau ngày 10 thì thắng.

## 4. Cửa hàng cần câu

| Cần câu | Giá | Tỉ lệ thường / hiếm / huyền thoại |
|---|---:|---|
| Cần tre | Miễn phí | 80% / 18% / 2% |
| Cần carbon | 150 xu | 65% / 30% / 5% |
| Cần vàng | 400 xu | 50% / 38% / 12% |

Quy tắc:

- Cần tre luôn có sẵn.
- Cần carbon và cần vàng chỉ dùng được sau khi mua.
- Mua cần phải trừ đúng số xu.
- Không được mua nếu không đủ xu hoặc đã sở hữu cần đó.
- Cần đang chọn quyết định tỉ lệ loại cá được câu.

## 5. Bản đồ và địa điểm

Người chơi bấm trên bản đồ để di chuyển tới một trong ba địa điểm:

1. Bãi biển.
2. Hồ.
3. Sông.

Mỗi địa điểm có 3 loài riêng:

- 1 loài thường.
- 1 loài hiếm.
- 1 loài huyền thoại.

Tổng cộng có **9 loài** trong bộ sưu tập. Địa điểm chỉ quyết định loài nào thuộc nhóm độ hiếm đã được chọn; nó không tạo thêm đàn cá riêng.

### 5.1. Đàn cá dùng chung

- Ba địa điểm dùng chung đàn **100 con cá**.
- Câu ở địa điểm nào cũng làm giảm cùng một đàn cá.
- Khi kết thúc ngày, toàn bộ đàn cá chung tăng 20%, làm tròn xuống và tối đa 100.
- Số cá hiển thị ở bản đồ và cảnh 3D phải là số cá còn trong đàn chung.

## 6. Luật câu cá

### 6.1. Một lần thả cần

1. Người chơi chọn cần câu và địa điểm.
2. Người chơi bấm **"Thả cần"**.
3. Hệ thống chờ ngẫu nhiên từ **2–5 giây**.
4. Phao chìm; người chơi có **1,5 giây** để bấm **"Kéo"**.
5. Nếu kéo kịp:
   - Câu được 1 mẻ 5 con nếu đàn còn ít nhất 5.
   - Nếu đàn còn dưới 5, câu được đúng số cá còn lại.
   - Mẻ được chia theo độ hiếm và loài của địa điểm.
   - Cá vào giỏ.
6. Nếu không bấm kéo trong 1,5 giây:
   - Cá thoát.
   - Không lấy cá khỏi đàn.
   - Không nhận xu.
7. Mỗi ngày tối đa **6 lần thả cần**.

### 6.2. Tính độ hiếm

- Tỉ lệ được lấy từ cần câu đang chọn.
- Cần tre: 80% thường, 18% hiếm, 2% huyền thoại.
- Cần carbon: 65% thường, 30% hiếm, 5% huyền thoại.
- Cần vàng: 50% thường, 38% hiếm, 12% huyền thoại.
- Sau khi chọn độ hiếm, hệ thống lấy loài tương ứng của địa điểm hiện tại.

### 6.3. Mẻ cá

- Mẻ chuẩn là **5 con**.
- Nếu đàn còn dưới 5, mẻ chỉ có số cá còn lại.
- Một mẻ không thể làm đàn cá âm.
- Mỗi con trong mẻ thuộc cùng một độ hiếm và loài do lần câu quyết định.

## 7. Giỏ cá và bán cá

- Cá câu được vào giỏ theo từng mẻ.
- Giỏ lưu số mẻ theo từng loài hoặc độ hiếm.
- Người chơi có thể bán cá ở nhà chài.
- Giá bán mỗi mẻ:
  - Cá thường: **25 xu**.
  - Cá hiếm: **60 xu**.
  - Cá huyền thoại: **200 xu**.
- Bán mẻ phải trừ đúng số mẻ trong giỏ và cộng đúng số xu.
- Bán không làm thay đổi đàn cá chung.
- Khi giỏ trống, không có gì để bán.

## 8. Bộ sưu tập

- Bộ sưu tập có **9 ô**.
- Mỗi ô tương ứng với một loài riêng của ba địa điểm.
- Loài chưa câu hiện bóng đen.
- Khi câu được loài lần đầu, ô của loài đó hiện hình và tên.
- Câu lại loài đã có không tạo thêm ô mới.
- Khi thu thập đủ cả 9 loài, người chơi nhận thưởng **200 xu**.
- Phần thưởng chỉ nhận một lần cho mỗi lượt chơi.

## 9. Bền vững và kết thúc ngày

### 9.1. Kết thúc ngày

Khi người chơi bấm **"Kết thúc ngày"**:

1. Không còn thao tác câu trong ngày đó.
2. Tính tăng trưởng: `floor(số cá còn × 20%)`.
3. Số cá sau ngày = `min(100, số cá còn + tăng trưởng)`.
4. Ngày tăng 1.
5. Reset số lần thả cần của ngày mới về 0.

### 9.2. Thắng/thua

- **Thua:** đàn cá bằng 0 trước hoặc trong ngày 10.
- **Thắng:** hoàn thành 10 ngày và đàn cá vẫn còn ít nhất 1 con.
- Khi thắng, màn hình hiện tổng xu.
- Khi thua, màn hình nêu rõ đàn cá đã cạn.
- Có nút **"Chơi lại"** để reset toàn bộ dữ liệu.

## 10. Chế độ giáo viên

Chế độ giáo viên cho phép tự chạy 3 phép thử:

| Phép thử | Số mẻ mỗi ngày | Kết quả mong đợi |
|---|---:|---|
| A | 3 | Thắng |
| B | 4 | Cạn cá ở ngày 10 |
| C | 6 | Cạn cá ở ngày 5 |

Quy tắc chế độ giáo viên:

- Mọi lần kéo cần đều thành công.
- Không chờ ngẫu nhiên 2–5 giây.
- Không cần thao tác 1,5 giây.
- Câu theo số mẻ của phép thử và tự kết thúc ngày.
- Giữ nguyên luật 5 con/mẻ, tăng trưởng 20%, cap 100 và 10 ngày.
- Hiển thị rõ số ngày, đàn cá, số mẻ và kết quả từng phép thử.
- Có thể chạy riêng từng phép thử hoặc chạy cả 3 theo thứ tự.
- Chế độ giáo viên không thay đổi luật chơi thường.

## 11. Cảnh 3D

Cảnh phải có:

- Đảo.
- Mặt nước.
- Bầu trời.
- Cầu gỗ.
- Thuyền.
- Nhà chài.
- Nhân vật.
- Dấu hiệu 3 địa điểm trên bản đồ.

Tương tác:

- Camera xoay bằng kéo chuột hoặc chạm.
- Camera zoom bằng cuộn chuột hoặc hai ngón.
- Bấm trên bản đồ để di chuyển đến địa điểm.
- Có hoạt ảnh thả cần, phao chìm và kéo cần.
- Số model cá trong hồ giảm hoặc tăng theo đàn cá chung.
- Một model cá đại diện cho 5 con trong dữ liệu.

## 12. Giao diện bắt buộc

- Ngày hiện tại / 10.
- Số cá còn trong đàn chung.
- Số lần thả còn lại trong ngày.
- Tổng xu.
- Cần câu đang chọn.
- Địa điểm đang chọn.
- Giỏ cá theo độ hiếm hoặc loài.
- Bộ sưu tập 9 ô.
- Đồ thị cá theo ngày.
- Nút **"Thả cần"**, **"Kéo"**, **"Kết thúc ngày"**, **"Bán cá"** và **"Chơi lại"**.

## 13. Tiêu chí hoàn thành

Sản phẩm hoàn thành khi:

1. Chạy được bằng `npm run dev` và build được bằng `npm run build`.
2. Cửa hàng mua đúng 3 loại cần và áp dụng đúng tỉ lệ.
3. Ba địa điểm có 9 loài riêng, dùng chung một đàn 100 cá.
4. Thả cần chờ ngẫu nhiên 2–5 giây, phao chìm và có cửa sổ kéo 1,5 giây.
5. Kéo kịp tạo mẻ 5 con; nếu dưới 5 thì lấy đúng số cá còn.
6. Trễ khiến cá thoát và không làm giảm đàn.
7. Mỗi ngày chỉ cho phép tối đa 6 lần thả.
8. Giỏ và bán mẻ cộng/trừ đúng xu theo độ hiếm.
9. Bộ sưu tập 9 ô, loài chưa câu hiện bóng đen và đủ 9 loài thưởng 200 xu một lần.
10. Kết thúc ngày tăng đàn 20%, làm tròn xuống, tối đa 100.
11. Chế độ giáo viên chạy được 3 phép thử A/B/C và cho kết quả đúng.
12. Chơi 10 ngày với 3 mẻ/ngày thắng.
13. Chơi 4 mẻ/ngày cạn cá ở ngày 10.
14. Chơi 6 mẻ/ngày cạn cá ở ngày 5.
15. Không có lỗi JavaScript ở console trong luồng thường.
16. Giao diện và thông báo đều bằng tiếng Việt.

## 14. Ngoài phạm vi ban đầu

- Không có backend, tài khoản hoặc bảng xếp hạng.
- Không có lưu dữ liệu trên máy chủ.
- Không có nhiều cấp độ hoặc nhiều đàn cá riêng.
- Không cần âm thanh hoặc nhạc nền.
- Không cần hỗ trợ Internet Explorer hoặc trình duyệt rất cũ.
