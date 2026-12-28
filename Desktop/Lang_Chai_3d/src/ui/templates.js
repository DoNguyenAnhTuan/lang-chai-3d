export function createGameTemplate() {
  return `
    <main class="game-shell">
      <section class="scene-panel" aria-label="Cảnh 3D Làng chài">
        <div id="scene-container" class="scene-container">
          <canvas id="game-canvas" aria-label="Cảnh 3D hồ câu cá"></canvas>
          <div class="scene-placeholder">
            <strong>Khung cảnh 3D</strong>
            <span>Đảo, nước, trời và các công trình sẽ hiển thị tại đây.</span>
          </div>
        </div>

        <nav class="map-panel" aria-label="Bản đồ địa điểm">
          <h2>Chọn địa điểm</h2>
          <div class="map-actions">
            <button type="button" class="location-button is-active" data-location="beach">
              Bãi biển
            </button>
            <button type="button" class="location-button" data-location="lake">
              Hồ
            </button>
            <button type="button" class="location-button" data-location="river">
              Sông
            </button>
          </div>
        </nav>
      </section>

      <aside class="hud" aria-label="Bảng điều khiển game">
        <header class="hud-header">
          <div>
            <p class="eyebrow">Game web 3D</p>
            <h1>Làng chài 3D</h1>
          </div>
          <button type="button" id="restart-button" class="secondary-button">
            Chơi lại
          </button>
        </header>

        <section class="status-grid" aria-label="Trạng thái game">
          <article class="status-card">
            <span>Ngày</span>
            <strong id="day-value">0 / 10</strong>
          </article>
          <article class="status-card">
            <span>Cá còn</span>
            <strong id="fish-value">100</strong>
          </article>
          <article class="status-card">
            <span>Xu</span>
            <strong id="coins-value">0</strong>
          </article>
          <article class="status-card">
            <span>Lượt thả còn</span>
            <strong id="casts-value">6</strong>
          </article>
        </section>

        <section class="panel" aria-labelledby="fishing-heading">
          <h2 id="fishing-heading">Câu cá</h2>
          <p id="current-location">Địa điểm: Bãi biển</p>
          <p id="current-rod">Cần đang chọn: Cần tre</p>
          <div class="fishing-actions">
            <button type="button" id="cast-button" class="primary-button">
              Thả cần
            </button>
            <button type="button" id="pull-button" class="primary-button" disabled>
              Kéo
            </button>
            <button type="button" id="end-day-button" class="secondary-button">
              Kết thúc ngày
            </button>
          </div>
          <p id="game-message" class="game-message" role="status" aria-live="polite">
            Chọn địa điểm và thả cần để bắt đầu.
          </p>
        </section>

        <section class="panel" aria-labelledby="shop-heading">
          <h2 id="shop-heading">Cửa hàng cần câu</h2>
          <div class="shop-grid">
            <button type="button" class="shop-button is-selected" data-rod="reed">
              Cần tre
              <small>Miễn phí · 80/18/2</small>
            </button>
            <button type="button" class="shop-button" data-rod="carbon">
              Cần carbon
              <small>150 xu · 65/30/5</small>
            </button>
            <button type="button" class="shop-button" data-rod="gold">
              Cần vàng
              <small>400 xu · 50/38/12</small>
            </button>
          </div>
        </section>

        <section class="panel" aria-labelledby="basket-heading">
          <div class="panel-heading">
            <h2 id="basket-heading">Giỏ cá</h2>
            <button type="button" id="sell-button" class="secondary-button" disabled>
              Bán cá
            </button>
          </div>
          <p id="basket-empty">Giỏ đang trống.</p>
        </section>

        <section class="panel" aria-labelledby="collection-heading">
          <h2 id="collection-heading">Bộ sưu tập 9 loài</h2>
          <div class="collection-grid" aria-label="9 ô bộ sưu tập">
            ${Array.from({ length: 9 }, (_, index) => `
              <div class="collection-cell" data-collection-index="${index + 1}">
                <span aria-hidden="true">?</span>
                <small>Chưa câu</small>
              </div>
            `).join("")}
          </div>
        </section>

        <section class="panel" aria-labelledby="chart-heading">
          <h2 id="chart-heading">Đồ thị cá theo ngày</h2>
          <div id="fish-chart" class="chart-placeholder">
            Ngày 0: 100 con cá
          </div>
        </section>

        <section class="panel" aria-labelledby="teacher-heading">
          <h2 id="teacher-heading">Chế độ giáo viên</h2>
          <p>Tự chạy phép thử không chờ thời gian.</p>
          <div class="teacher-actions">
            <button type="button" data-teacher-catches="3">
              Chạy 3 mẻ/ngày
            </button>
            <button type="button" data-teacher-catches="4">
              Chạy 4 mẻ/ngày
            </button>
            <button type="button" data-teacher-catches="6">
              Chạy 6 mẻ/ngày
            </button>
            <button type="button" data-teacher-catches="all">
              Chạy cả 3
            </button>
          </div>
          <div id="teacher-results" class="teacher-results" role="status">
            Chưa chạy phép thử.
          </div>
        </section>
      </aside>
    </main>

    <dialog id="end-dialog" aria-labelledby="end-dialog-title">
      <h2 id="end-dialog-title">Kết quả</h2>
      <p id="end-dialog-message"></p>
      <button type="button" id="dialog-restart-button" class="primary-button">
        Chơi lại
      </button>
    </dialog>
  `;
}
