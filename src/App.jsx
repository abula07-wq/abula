import React from 'react';
import './App.css';

function App() {
  return (
    <div className="site-container">
      {/* 1. Header 導覽列 */}
      <header>
        <nav>
          <div className="logo">AB 雙棲顧問</div>
          <ul>
            <li><a href="#home">首頁</a></li>
            <li><a href="#about">關於我</a></li>
            <li><a href="#services">專業服務</a></li>
            <li><a href="#blog">專業觀點</a></li>
            <li><a href="#contact">聯絡我</a></li>
          </ul>
        </nav>
      </header>

      <main>
        {/* 2. Hero 主視覺區 */}
        <section id="home" className="section-hero">
          <h1>用數據打通研發與製造的鴻溝，解密藥品製程的底層邏輯。</h1>
          <p>深耕生技製藥 10 年，橫跨化學分析、製程 Troubleshooting 與 Empower 系統管理。分享最接地氣的查廠、法規與製程優化實戰大數據思維。</p>
          <div className="cta-buttons">
            <button>訂閱專業雙棲週報</button>
            <button>閱讀精選知識庫</button>
          </div>
        </section>

        {/* 3. Pain Points 痛點共鳴與破局 (藍圖區塊2) */}
        <section id="pain-points" className="section-pain">
          <h2>直擊行業痛點，展現稀缺價值</h2>
          <ul>
            <li><strong>生技新創：</strong> 製程頻繁出包，燒光研發預算？</li>
            <li><strong>基層人員：</strong> 盲目做實驗，不明白數據底層邏輯與法規風險？</li>
            <li><strong>藥廠查廠：</strong> 面臨 Data Integrity (數據完整性) 稽核危機？</li>
          </ul>
          <p><strong>AB 的破局解藥：</strong> 分析、製造、法規、系統的四棲融合思維，為你的新藥品質築起最強品質防火牆。</p>
        </section>

        {/* 4. About 關於我 */}
        <section id="about" className="section-about">
          <h2>關於雙棲顧問</h2>
          <p>具備強大的大數據洞察力，能從紛雜的多批次歷史數據中抽絲剝繭，精準定位出製程異常的根本原因。我是少數懂分析、懂製造、懂法規、還懂系統管理的四棲專家。</p>
          <h3>核心硬實力</h3>
          <ul>
            <li>分析方法驗證 (Validation)</li>
            <li>逆向配方工程（原廠藥逆向拆解）</li>
            <li>Empower 系統管理 (System Administrator)</li>
            <li>根本原因調查與法規 CAPA 撰寫</li>
          </ul>
        </section>

        {/* 5. Services 專業核心服務 */}
        <section id="services" className="section-services">
          <h2>專業核心服務展示</h2>
          <div className="services-grid">
            <div className="service-card">
              <h3>生技新創品質防火牆</h3>
              <p>降低製程出包率，提升新藥開發的一次過關率，省下數百萬隱形成本。</p>
            </div>
            <div className="service-card">
              <h3>藥廠查廠與 Empower DI 健檢</h3>
              <p>在面臨國內外查廠（PIC/S GMP/FDA）前，進行系統稽核軌跡與數據完整性查核。</p>
            </div>
            <div className="service-card">
              <h3>職場後輩導師</h3>
              <p>掌握 ICH 國際品質法規思維架構，縮短工時並提升自我價值。</p>
            </div>
          </div>
        </section>

        {/* 6. Featured Articles 精選觀點 (暫代替文章/資源/成果) */}
        <section id="blog" className="section-blog">
          <h2>精選專業觀點</h2>
          <div className="articles-list">
            <article>
              <h3>《Empower 系統稽核軌跡解密：查廠官最愛看的 3 個數據完整性漏洞》</h3>
              <p>利用系統管理員視野，提前預防查廠致命傷...</p>
            </article>
            <article>
              <h3>《當崩散度過慢時，你在看配方還是看數據？一個分析雙棲顧問的逆向製程實戰錄》</h3>
              <p>從歷史數據中抽絲剝繭找尋根本原因的技術分享...</p>
            </article>
            <article>
              <h3>《拒絕盲目做實驗！基層分析人員必須掌握的 ICH 國際品質法規思維架構》</h3>
              <p>教導後輩如何擺脫工具人思維，建立法規大局觀...</p>
            </article>
          </div>
        </section>

        {/* 7. Contact 聯絡我 */}
        <section id="contact" className="section-contact">
          <h2>訂閱與聯絡</h2>
          <p>歡迎訂閱專業雙棲週報，或透過 LinkedIn 與我聯絡。</p>
          <div className="subscribe-form">
            <input type="email" placeholder="輸入您的 Email" />
            <button>訂閱週報</button>
          </div>
        </section>
      </main>

      {/* 8. Footer 頁尾 */}
      <footer>
        <p>© 2026 AB 雙棲顧問. All rights reserved. ｜ 追蹤 LinkedIn</p>
      </footer>
    </div>
  );
}

export default App;