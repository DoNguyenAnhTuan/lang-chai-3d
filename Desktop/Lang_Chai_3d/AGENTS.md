# AGENTS — Quy trình làm việc dự án Làng chài 3D

## Công nghệ và phạm vi

- Dự án dùng Vite, Three.js và JavaScript thuần.
- Giao diện, hướng dẫn, thông báo và kết quả phải bằng tiếng Việt.
- Logic game nằm riêng trong `src/game/` và không được phụ thuộc Three.js, DOM hoặc WebGL.
- Cảnh 3D nằm trong `src/scene/`; giao diện nằm trong `src/ui/`.
- Không dùng framework UI hoặc state manager ngoài.

## Quy trình từng bước

- Làm đúng thứ tự các bước trong `PLAN.md`.
- Trước mỗi bước, đọc lại yêu cầu liên quan trong `PRD.md`, `TECH_ARCHITECTURE.md` và `PLAN.md`.
- Chỉ làm một bước mỗi lần.
- Sau mỗi bước, chạy test nhỏ nhất có thể, rồi chạy `npm test` và `npm run build` nếu bước có ảnh hưởng tới dự án.
- Chỉ chuyển sang bước sau khi test của bước hiện tại đạt.
- Nếu test không đạt, ghi lỗi, sửa và chạy lại; không sửa test để làm test qua.
- Không tự đổi luật chơi hoặc yêu cầu đã ghi trong PRD.
- Không bịa đường link tài nguyên; chỉ dùng link đã được người dùng cung cấp hoặc link chính thức đã xác minh.
- Khi cần cài thư viện hoặc trình duyệt test, phải hỏi người dùng trước.
- Một lỗi đã sửa 3 lần nhưng vẫn chưa được thì dừng và hỏi người dùng.

## Quy tắc code và test

- Test logic game không được phụ thuộc DOM hoặc WebGL.
- Test không được sửa để che lỗi hoặc làm kết quả đúng giả.
- Chỉ dùng test mode để bỏ thời gian chờ và cố định random; test mode không được thay đổi luật game.
- Khi sửa code, chỉ thay đổi phần cần thiết cho bước đang làm.
- Không commit hoặc push khi bước chưa đạt test.
- Mọi commit/push phải được thực hiện theo yêu cầu của người dùng.

## Git và GitHub

- Trước khi chỉnh, kiểm tra trạng thái Git để không ghi đè thay đổi ngoài phạm vi.
- Chỉ commit các file thuộc bước hiện tại.
- Sau mỗi bước được người dùng đồng ý, commit và push lên GitHub.
- Không force-push hoặc xóa lịch sử.

## Báo cáo kết quả

Sau mỗi bước, báo:

- Đã làm gì.
- Test đã chạy và kết quả.
- Lỗi còn lại hoặc chưa đạt.
- Bước tiếp theo đề xuất.
- Chờ người dùng đồng ý trước khi sang bước tiếp theo.
