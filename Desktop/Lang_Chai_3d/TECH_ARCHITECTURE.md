# TECH_ARCHITECTURE — Làng chài 3D

## 1. Mục tiêu

Kiến trúc phải:

- Dùng Vite, Three.js và JavaScript thuần.
- Tách luật game, cảnh 3D, giao diện và chế độ giáo viên.
- Cho phép test luật mà không cần WebGL hoặc DOM.
- Dùng một state game duy nhất làm nguồn dữ liệu.
- Tránh scene/UI tự sửa dữ liệu game.

## 2. Cấu trúc thư mục đề xuất

```text
Lang_Chai_3d/
├── index.html
├── package.json
├── vite.config.js
├── PRD.md
├── TECH_ARCHITECTURE.md
├── PLAN.md
├── public/
├── src/
│   ├── main.js
│   ├── style.css
│   ├── game/
│   │   ├── constants.js
│   │   ├── gameRules.js
│   │   ├── gameState.js
│   │   ├── fishing.js
│   │   ├── inventory.js
│   │   ├── collection.js
│   │   └── teacherMode.js
│   ├── scene/
│   │   ├── createScene.js
│   │   ├── environment.js
│   │   ├── fishManager.js
│   │   ├── mapController.js
│   │   └── fishingAnimation.js
│   └── ui/
│       ├── uiController.js
│       ├── fishChart.js
│       ├── collectionView.js
│       └── templates.js
└── tests/
    ├── gameRules.test.js
    ├── fishing.test.js
    └── teacherMode.test.js
```

## 3. Module game

### 3.1. `constants.js`

Chứa dữ liệu cấu hình:

- `INITIAL_FISH = 100`.
- `MAX_FISH = 100`.
- `MAX_DAYS = 10`.
- `MAX_CASTS_PER_DAY = 6`.
- `CATCH_SIZE = 5`.
- `GROWTH_RATE = 0.2`.
- Tỉ lệ của cần tre, carbon và vàng.
- Giá bán mỗi mẻ theo độ hiếm.
- Giá mua cần.
- Danh sách 3 địa điểm và 9 loài.

Không import Three.js hoặc DOM.

### 3.2. `gameRules.js`

Cung cấp hàm thuần:

- `validateCast(state)` — kiểm tra còn lượt thả và chưa kết thúc.
- `calculateGrowth(fish)` — `floor(fish × 0.2)`.
- `calculateEndOfDay(fish)` — cap 100.
- `calculateSaleValue(items)` — tính xu bán cá.
- `canBuyRod(state, rodId)` — kiểm tra đủ xu và chưa sở hữu.
- `isWinOrLoss(state)` — xác định trạng thái kết thúc.

Không sửa object đầu vào.

### 3.3. `gameState.js`

Lưu state duy nhất:

```js
{
  day: 0,
  fish: 100,
  coins: 0,
  castsToday: 0,
  currentRod: "reed",
  ownedRods: ["reed"],
  currentLocation: "beach",
  basket: {},
  collection: {},
  collectionRewardClaimed: false,
  history: [{ day: 0, fish: 100 }],
  status: "playing"
}
```

Các action:

- `startNewGame()`.
- `buyRod(rodId)`.
- `selectRod(rodId)`.
- `moveTo(locationId)`.
- `registerSuccessfulCatch(catchResult)`.
- `sellBasket()`.
- `endDay()`.
- `reset()`.

State không chứa object Three.js hoặc DOM.

### 3.4. `fishing.js`

Tách logic câu:

- Chọn độ hiếm theo tỉ lệ của cần.
- Chọn loài tương ứng ở địa điểm.
- Tính số cá trong mẻ.
- Trả kết quả:

```js
{
  rarity,
  locationId,
  speciesId,
  fishCaught,
  fishRemaining
}
```

Không quản lý timer hoặc animation.

### 3.5. `inventory.js`

- Cộng mẻ cá vào giỏ.
- Bán mẻ theo độ hiếm.
- Không cho số mẻ âm.
- Trả state giỏ mới.

### 3.6. `collection.js`

- Ghi nhận loài lần đầu.
- Trả về danh sách 9 loài đã câu.
- Khi đủ 9 loài, cộng đúng một lần 200 xu.
- Không thưởng lại khi câu tiếp loài đã có.

### 3.7. `teacherMode.js`

Chạy 3 phép thử:

- `runThreeCatchesPerDay()`.
- `runFourCatchesPerDay()`.
- `runSixCatchesPerDay()`.
- `runAllTeacherTests()`.

Mỗi phép thử:

- Tạo state mới.
- Bỏ qua timer và cửa sổ 1,5 giây.
- Kéo cần luôn thành công.
- Tự kết thúc ngày.
- Ghi log ngày, cá, mẻ và kết quả.
- Xác nhận:
  - 3 mẻ/ngày → thắng.
  - 4 mẻ/ngày → cạn ở ngày 10.
  - 6 mẻ/ngày → cạn ở ngày 5.

## 4. Module cảnh 3D

### 4.1. `createScene.js`

- Tạo `Scene`, camera, renderer và animation loop.
- Tạo `OrbitControls`.
- Resize theo container.
- Cung cấp `dispose()`.

### 4.2. `environment.js`

- Tạo đảo, mặt nước, bầu trời, cầu gỗ, thuyền, nhà chài và nhân vật.
- Tạo dấu hiệu ba địa điểm.
- Không đọc state game trực tiếp.

### 4.3. `fishManager.js`

- Nhận số cá còn trong đàn chung.
- Số model = `ceil(fish / 5)`.
- Tái sử dụng pool tối đa 20 model.
- Cho cá bơi trong vùng hồ.
- Không tính luật game.

### 4.4. `mapController.js`

- Nhận bấm trên bản đồ.
- Trả `locationId`.
- Không tự thay đổi state game.

### 4.5. `fishingAnimation.js`

- Quản lý:
  - Thả cần.
  - Chờ ngẫu nhiên 2–5 giây.
  - Phao chìm.
  - Cửa sổ kéo 1,5 giây.
  - Hoạt ảnh kéo.
- Trả promise hoặc event khi kết thúc.
- Không cộng cá hoặc xu.

## 5. Module UI

### 5.1. `uiController.js`

- Kết nối input và nút.
- Gọi action game.
- Khóa thao tác trong lúc chờ phao hoặc kéo.
- Cập nhật text, giỏ, bộ sưu tập, đồ thị và cảnh.
- Hiển thị thông báo tiếng Việt.
- Mở hộp thoại kết thúc.

### 5.2. `fishChart.js`

- Vẽ đồ thị cá theo `history`.
- Dùng SVG hoặc Canvas.
- Không dùng thư viện đồ thị ngoài.

### 5.3. `collectionView.js`

- Hiển thị 9 ô.
- Loài chưa câu dùng bóng đen.
- Cập nhật khi bộ sưu tập thay đổi.

### 5.4. `templates.js`

- Chứa template HTML và chuỗi tiếng Việt.
- Không chứa luật chơi.

## 6. Luồng dữ liệu

```text
Người chơi chọn cần/địa điểm
        ↓
UIController gọi fishingAnimation
        ↓
Phao chìm → người chơi bấm Kéo
        ↓
fishing.js tính kết quả
        ↓
gameState.registerSuccessfulCatch(...)
        ↓
gameState cập nhật đàn cá, giỏ, bộ sưu tập và lượt thả
        ↓
UIController render state
        ↓
├── Cập nhật UI
├── Cập nhật đồ thị
├── Cập nhật fishManager
└── Cập nhật collectionView
```

Khi trễ:

```text
Hết cửa sổ 1,5 giây
        ↓
Không gọi registerSuccessfulCatch
        ↓
Không giảm đàn cá
        ↓
Mở lại nút Thả cần
```

## 7. State và transition

### 7.1. State đầu

```js
{
  day: 0,
  fish: 100,
  coins: 0,
  castsToday: 0,
  currentRod: "reed",
  ownedRods: ["reed"],
  currentLocation: "beach",
  basket: {},
  collection: {},
  collectionRewardClaimed: false,
  history: [{ day: 0, fish: 100 }],
  status: "playing"
}
```

### 7.2. Sau một lần câu thành công

1. Kiểm tra còn lượt thả.
2. Chọn độ hiếm theo cần.
3. Chọn loài theo địa điểm.
4. `caught = min(5, fish)`.
5. `fishAfter = fish - caught`.
6. Cộng cả mẻ cá vào giỏ.
7. Cập nhật bộ sưu tập.
8. `castsToday += 1`.
9. Nếu `fishAfter === 0`, `status = "lost"`.

### 7.3. Kết thúc ngày

1. `growth = floor(fish × 0.2)`.
2. `fish = min(100, fish + growth)`.
3. `day += 1`.
4. `castsToday = 0`.
5. Thêm `{ day, fish }` vào history.
6. Nếu `day === 10` và `fish > 0`, `status = "won"`.

Khi đàn bằng 0, không được kết thúc ngày để tiếp tục.

## 8. Chế độ giáo viên

Chế độ giáo viên chỉ thay đổi cách điều khiển:

- Không dùng random timer.
- Không dùng cửa sổ 1,5 giây.
- Luôn xem kéo là thành công.
- Vẫn dùng `gameState` và `gameRules` giống lượt chơi thường.
- Không được bypass luật 5 con/mẻ, tăng trưởng hoặc cạn cá.

Kết quả test phải có:

- Số ngày.
- Số cá đầu/cuối.
- Số mẻ đã câu.
- Trạng thái thắng/thua.

## 9. Kiểm thử

### 9.1. Unit test logic

- 3 loại cần và tỉ lệ.
- Mua cần, đủ/thiếu xu.
- Chọn loài theo địa điểm.
- Câu 5 con hoặc ít hơn nếu đàn còn dưới 5.
- Không câu khi hết lượt.
- Trễ không giảm đàn.
- Giỏ và bán mẻ.
- Bộ sưu tập và thưởng 200 xu một lần.
- Tăng trưởng làm tròn xuống và cap 100.
- Thắng sau 10 ngày.
- Thua khi hết cá.

### 9.2. Test chế độ giáo viên

- 3 mẻ/ngày → thắng.
- 4 mẻ/ngày → cạn ở ngày 10.
- 6 mẻ/ngày → cạn ở ngày 5.
- Kéo luôn thành công.
- Không phụ thuộc timer.

### 9.3. Test tích hợp thủ công

- Thả cần chờ 2–5 giây.
- Phao chìm rồi kéo trong 1,5 giây.
- Trễ không lấy cá.
- Di chuyển bản đồ giữa 3 địa điểm.
- Bán cá tại nhà chài.
- Camera xoay/zoom.
- Resize và mobile.
- Chơi lại reset state.

## 10. Hiệu năng và responsive

- Một renderer và một animation loop.
- Pool model cá, tối đa 20 model.
- Cập nhật vị trí bằng delta time.
- Dọn listener và tài nguyên khi hủy.
- Màn hình nhỏ đưa bảng điều khiển xuống dưới canvas.
- Nút có vùng chạm ít nhất 44 px.
- Bản đồ và bộ sưu tập có thể cuộn hoặc co tỷ lệ.
- Không dùng thư viện UI ngoài.
