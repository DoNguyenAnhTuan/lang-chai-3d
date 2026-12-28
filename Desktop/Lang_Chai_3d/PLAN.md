# PLAN — Các bước xây dựng game "Làng chài 3D"

## Bước 1: Khởi tạo dự án

- Tạo Vite JavaScript thuần.
- Cài Three.js và Vitest.
- Tạo thư mục `src/game`, `src/scene`, `src/ui`, `tests`.
- Thêm script `dev`, `build` và `test`.

**Kiểm tra**

- `npm run dev` mở trang.
- `npm run build` hoàn tất.
- `npm test` chạy được.

## Bước 2: Tạo dữ liệu cấu hình

- Thêm 100 cá, cap 100, 10 ngày, 6 lượt thả/ngày.
- Thêm 3 cần và tỉ lệ độ hiếm.
- Thêm 3 địa điểm, mỗi nơi 3 loài.
- Thêm giá bán và giá mua cần.

**Kiểm tra**

- Cần tre: 80/18/2.
- Cần carbon: 65/30/5.
- Cần vàng: 50/38/12.
- Có đúng 9 loài.

## Bước 3: Tạo state game

- Tạo state ban đầu.
- Thêm `day`, `fish`, `coins`, `castsToday`.
- Thêm cần đang chọn, cần sở hữu và địa điểm.
- Thêm giỏ, bộ sưu tập và history.
- Đảm bảo action tạo state mới.

**Kiểm tra**

- State đầu: ngày 0, 100 cá, 0 xu, 0 lượt thả.
- Chỉ có cần tre.
- Bộ sưu tập rỗng.
- State cũ không bị sửa.

## Bước 4: Viết logic câu

- Chọn độ hiếm theo tỉ lệ cần.
- Chọn loài tương ứng của địa điểm.
- Tính mẻ `min(5, fish)`.
- Kiểm tra còn lượt thả.
- Không cho câu khi đàn cá bằng 0.

**Kiểm tra**

- Còn 10 cá → mẻ 5.
- Còn 3 cá → mẻ 3.
- Còn 0 cá → không câu.
- Sau 6 lượt → không còn lượt.

## Bước 5: Viết logic giỏ và bán cá

- Cộng mẻ vào giỏ theo loài.
- Bán mẻ theo độ hiếm.
- Tính 25 xu thường, 60 xu hiếm, 200 xu huyền thoại.
- Không cho số lượng âm.

**Kiểm tra**

- 1 mẻ thường + 1 mẻ hiếm + 1 mẻ huyền thoại → 285 xu.
- Bán hết giỏ → giỏ rỗng.
- Bán khi giỏ rỗng → không đổi state.

## Bước 6: Viết logic bộ sưu tập

- Ghi nhận loài lần đầu.
- Hiển thị loài chưa câu bằng bóng đen.
- Khi đủ 9 loài, cộng 200 xu một lần.

**Kiểm tra**

- Câu lại loài đã có không thưởng thêm.
- Câu đủ 9 loài → cộng 200 xu.
- Thưởng không cộng lần hai.

## Bước 7: Viết logic kết thúc ngày

- Tăng đàn `floor(fish × 20%)`.
- Cap 100.
- Tăng ngày.
- Reset lượt thả.
- Thêm history.
- Xác định thắng/thua.

**Kiểm tra**

- 30 cá → tăng 6, còn 36.
- 100 cá → vẫn 100.
- 0 cá → thua.
- Ngày 10 còn cá → thắng.

## Bước 8: Viết test luật game

- Test cần, địa điểm, câu, giỏ, bán, bộ sưu tập và ngày.
- Test state bất biến.
- Test các ranh giới.

**Kiểm tra**

- `npm test` pass.
- Không phụ thuộc DOM hoặc Three.js.

## Bước 9: Tạo giao diện tiếng Việt

- Thêm ngày, cá, xu, lượt thả, cần, địa điểm.
- Thêm nút Thả cần, Kéo, Kết thúc ngày, Bán cá, Chơi lại.
- Thêm giỏ, bộ sưu tập và hộp thoại kết thúc.
- Thêm vùng đồ thị.

**Kiểm tra**

- Tất cả nhãn bằng tiếng Việt.
- Có thể điều khiển bằng bàn phím.
- Mobile không che cảnh 3D.

## Bước 10: Tạo UI controller

- Kết nối cần, địa điểm, giỏ và nút.
- Khóa thao tác trong lúc chờ phao/kéo.
- Cập nhật UI từ state duy nhất.
- Hiển thị lỗi tiếng Việt.

**Kiểm tra**

- Không thể thả cần khi hết lượt.
- Không thể bán khi giỏ trống.
- Không đủ xu không mua được cần.
- Chơi lại reset đầy đủ.

## Bước 11: Tạo scene Three.js

- Tạo scene, camera, renderer và ánh sáng.
- Thêm mặt nước, đảo, bầu trời, cầu gỗ, thuyền, nhà chài và nhân vật.
- Thêm dấu hiệu 3 địa điểm.
- Thêm OrbitControls.

**Kiểm tra**

- Canvas render không lỗi.
- Xoay/zoom bằng chuột và cảm ứng.
- Resize không méo canvas.

## Bước 12: Tạo bản đồ di chuyển

- Bấm địa điểm để di chuyển.
- Cập nhật địa điểm hiện tại.
- Cập nhật loài có thể câu.

**Kiểm tra**

- Bãi biển, Hồ, Sông đều chọn được.
- Sau di chuyển, địa điểm UI đúng.
- Câu ở địa điểm khác lấy đúng loài.

## Bước 13: Tạo timer câu cá

- Chờ ngẫu nhiên 2–5 giây.
- Phao chìm.
- Mở cửa sổ kéo 1,5 giây.
- Kéo kịp → gọi logic câu.
- Trễ → cá thoát.

**Kiểm tra**

- Thời gian chờ nằm trong 2–5 giây.
- Cửa sổ kéo đúng 1,5 giây.
- Kéo kịp giảm đàn và thêm giỏ.
- Trễ không giảm đàn.

## Bước 14: Tạo fish manager

- Số model = `ceil(fish / 5)`.
- Pool tối đa 20 model.
- Cá bơi trong vùng hồ.
- Cập nhật theo đàn cá chung.

**Kiểm tra**

- 100 cá → 20 model.
- 5 cá → 1 model.
- 1 cá → 1 model.
- 0 cá → 0 model.

## Bước 15: Tạo đồ thị và bộ sưu tập

- Vẽ lịch sử cá theo ngày.
- Vẽ 9 ô bộ sưu tập.
- Loài chưa câu hiện bóng đen.
- Cập nhật sau mỗi ngày/câu.

**Kiểm tra**

- Ngày 0 có `(0, 100)`.
- Đồ thị cập nhật sau kết thúc ngày.
- 9 ô đúng 9 loài.
- Loài mới hiện rõ.

## Bước 16: Tạo chế độ giáo viên

- Thêm lựa chọn 3 mẻ/ngày, 4 mẻ/ngày, 6 mẻ/ngày.
- Kéo luôn thành công.
- Bỏ qua timer và cửa sổ 1,5 giây.
- Tự kết thúc ngày.
- Ghi log từng phép thử.

**Kiểm tra**

- 3 mẻ/ngày → thắng.
- 4 mẻ/ngày → cạn ở ngày 10.
- 6 mẻ/ngày → cạn ở ngày 5.
- Chạy cả 3 không phụ thuộc random.

## Bước 17: Viết test chế độ giáo viên

- Dùng state và rules thật.
- Chạy ba phép thử.
- Kiểm tra ngày cạn và trạng thái.

**Kiểm tra**

- `npm test` pass.
- Phép thử 3 mẻ có `status = "won"`.
- Phép thử 4 mẻ cạn ở ngày 10.
- Phép thử 6 mẻ cạn ở ngày 5.

## Bước 18: Kiểm thử luồng hoàn chỉnh

- Chơi từ đầu đến thắng/thua.
- Mua cần, di chuyển, câu, bán và thu thập.
- Chơi lại.
- Chạy build cuối.

**Kiểm tra**

- Không có lỗi console.
- Cửa hàng, giỏ, bộ sưu tập và đàn cá đồng bộ.
- `npm test` và `npm run build` pass.

## Bước 19: Rà soát PRD

- Đối chiếu từng mục trong PRD.
- Ghi nhận yêu cầu chưa hoàn thành.
- Sửa lỗi hoặc cắt bỏ chức năng ngoài phạm vi.

**Kiểm tra**

- Mỗi mục bắt buộc có bằng chứng test hoặc thao tác.
- Luật 10 ngày, 6 lượt/ngày và tăng trưởng 20% đúng.
- Chế độ giáo viên chạy đúng ba phép thử.
