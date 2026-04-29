import React, { useEffect } from "react";
import profileImage from "./assets/profile.jpg";

const profile = {
  nameKo: "하서경",
  nameEn: "Ha Seo Kyung",
  role: "AI · Full-Stack Developer",
  birth: "2002.11.06",
  location: "서울특별시 마포구",
  email: "haseokyung6@gmail.com",
  phone: "010-8345-1811",
  github: "https://github.com/haseokyung6",
  portfolioOrg: "https://github.com/SkRookies-TripProject",
  intro:
    "데이터와 소프트웨어 기반을 다지고, 백엔드와 풀스택 개발 경험을 넓혀 온 신입 개발자입니다. Python 기반 데이터 분석부터 React·Spring Boot 기반 웹 개발, 실시간 WebSocket 프로젝트, AWS 학습까지 폭넓게 경험하며 문제를 끝까지 파고드는 방식으로 성장하고 있습니다.",
};

const certifications = [
  "SQLD(SQL 개발자)",
  "ADsP(데이터분석준전문가)",
  "자동차운전면허 2종 보통",
  "GTQ 그래픽기술자격",
];

const timeline = [
  { year: "2022", title: "AI 전공 입학", desc: "AI융합학부에서 소프트웨어와 인공지능 기초 학습을 시작했습니다." },
  { year: "2023", title: "개발·AI 기초 다지기", desc: "Python, C++, 자료구조, 기계학습, 운영체제 등 전공 기반을 쌓았습니다." },
  { year: "2024", title: "해외 IT 기업 인턴", desc: "AutoNSI에서 ERP·MES·IoT 서비스 구조를 분석하고 소개 자료를 제작했습니다." },
  { year: "2025", title: "데이터 분석 심화와 실시간 웹 개발", desc: "LG Aimers 6기 해커톤과 WebSocket 기반 전화 발신 웹서비스 프로젝트를 수행했습니다." },
  { year: "2026", title: "졸업과 풀스택 역량 확장", desc: "성신여자대학교 AI융합학부 졸업 후 프론트엔드, 백엔드, AWS, 보안 학습을 이어가고 있습니다." },
];

const experiences = [
  {
    label: "Education",
    title: "성신여자대학교 AI융합학부",
    period: "2022.03 - 2026.02",
    body: "AI융합학부에서 자료구조, 알고리즘, 데이터베이스, 컴퓨터비전, 자연어처리, 추천시스템, 고급기계학습 등을 학습했습니다.",
  },
  {
    label: "Internship",
    title: "AutoNSI 인턴",
    period: "2024.06 - 2024.08",
    body: "제조 통합 서비스 ERP·MES·IoT의 구조와 핵심 경쟁력을 분석하고, 서비스 파이프라인을 정리한 PPT와 홍보 영상 기획을 수행했습니다.",
  },
  {
    label: "Training",
    title: "LG Aimers 6기",
    period: "2025.01 - 2025.02",
    body: "머신러닝 교육과 해커톤에 참여해 난임 환자 임신 성공 여부 예측 모델을 개발하고, 데이터 전처리와 Feature Engineering을 담당했습니다.",
  },
  {
    label: "Training",
    title: "Rookies 개발 과정",
    period: "2026.01 - 2026.07",
    body: "Spring Boot, JPA, REST API, Spring Security·JWT, React, AWS, Docker, 보안 기초를 학습하며 풀스택 개발 역량을 확장하고 있습니다.",
  },
];

const projects = [
  {
    title: "여행 지출 기록 서비스",
    period: "2026.03 - 2026.04",
    team: "6명",
    imageTitle: "Trip Expense",
    desc: "여행별 예산과 지출 내역을 관리하고, 카테고리별 지출 도넛 차트와 일자별 지출 달력으로 소비 흐름을 시각화한 서비스입니다.",
    tech: ["React", "Spring Boot", "MariaDB", "JWT", "Git"],
    link: "https://github.com/SkRookies-TripProject",
  },
  {
    title: "콜포비아 사용자를 위한 전화 웹서비스",
    period: "2025.09 - 2025.12",
    team: "4명",
    imageTitle: "Call Bot",
    desc: "사용자가 입력한 텍스트를 기반으로 전화를 발신하고, TTS·STT·WebSocket을 연결해 실시간 통화 흐름을 구현한 웹서비스입니다.",
    tech: ["Node.js", "Socket.io", "WebSocket", "Twilio", "JavaScript"],
    link: "https://github.com/Legend-call-bot/front.git",
  },
  {
    title: "교내 공지 달력 앱 서비스",
    period: "2025.03 - 2025.06",
    team: "4명",
    imageTitle: "S Calendar",
    desc: "학교 공지를 달력 형태로 확인하고, 공지 리스트·상세 화면·요약 기능을 제공하는 앱 서비스입니다.",
    tech: ["Flutter", "Python", "BeautifulSoup", "API", "Git"],
    link: "https://github.com/S-Calendar/final.git",
  },
  {
    title: "LG Aimers 임신 예측 AI 모델",
    period: "2025.01 - 2025.02",
    team: "2명",
    imageTitle: "ML Model",
    desc: "난임 환자 데이터를 바탕으로 결측치와 이상치를 처리하고, 시술 맥락 기반 파생 변수를 설계해 예측 모델 성능을 개선했습니다.",
    tech: ["Python", "scikit-learn", "Kaggle", "EDA", "Feature Engineering"],
    link: "https://github.com/haseokyung6/LG_Aimers_6.git",
  },
  {
    title: "Python 웹스크래핑·데이터 분석 웹사이트",
    period: "2026.02",
    team: "1명",
    imageTitle: "Data Web",
    desc: "공공데이터와 웹스크래핑 데이터를 수집·정제·시각화하여 지역 정보를 탐색할 수 있도록 구현한 데이터 기반 웹 프로젝트입니다.",
    tech: ["Python", "Streamlit", "Pandas", "Web Scraping", "Visualization"],
    link: "https://github.com/haseokyung6/Python_Webscraping_Analysis.git",
  },
  {
    title: "도서 관리 서비스 백엔드",
    period: "2026.03",
    team: "1명",
    imageTitle: "Book API",
    desc: "Spring Boot 기반으로 도서 등록, 조회, 수정, 삭제 흐름을 구현하며 REST API와 백엔드 계층 구조를 학습한 프로젝트입니다.",
    tech: ["Java", "Spring Boot", "JPA", "MySQL", "REST API"],
    link: "https://github.com/haseokyung6/SpringBoot_dev.git",
  },
];

const skills = [
  "Python",
  "C++",
  "JavaScript",
  "Spring Boot",
  "React",
  "Flutter",
  "Node.js",
  "Vercel",
  "AWS",
  "Docker",
  "Kaggle",
  "Android Studio",
  "MySQL",
  "MariaDB",
  "scikit-learn",
  "GitHub",
  "VS Code",
  "Notion",
  "Figma",
  "Streamlit",
];

function App() {
  useEffect(() => {
    const targets = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{styles}</style>
      <div className="page-shell">
        <nav className="navbar">
          <a href="#home" className="brand" aria-label="Home">
            HSK<span>.</span>
          </a>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#career">Career</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>

        <header id="home" className="hero section reveal">
          <div className="hero-copy">
            <p className="eyebrow">Personal Portfolio</p>
            <h1>
              HA SEO KYUNG
              <br />
              <span>{profile.nameKo}</span>
            </h1>
            <p className="hero-desc">{profile.intro}</p>
            <div className="hero-actions">
              <a href="#projects" className="primary-btn">프로젝트 보기</a>
              <a href={`mailto:${profile.email}`} className="secondary-btn">이메일 보내기</a>
            </div>
          </div>

          <div className="profile-card" aria-label="Profile summary card">
            <div className="photo-placeholder">
              <img src={profileImage} alt="하서경 프로필 사진" />
            </div>
            <h2>{profile.nameEn}</h2>
            <p>{profile.role}</p>
            <div className="mini-info">
              <span>Birth</span>
              <strong>{profile.birth}</strong>
            </div>
            <div className="mini-info">
              <span>Location</span>
              <strong>{profile.location}</strong>
            </div>
          </div>
        </header>

        <main>
          <section id="about" className="section about-grid reveal">
            <div>
              <p className="section-kicker">About Me</p>
              <h2 className="section-title">데이터와 서비스를 함께 이해하는 개발자</h2>
              <p className="section-text">
                학부 과정에서는 AI와 소프트웨어 기초를 다졌고, 프로젝트에서는 데이터 분석, 백엔드 API, 프론트엔드 화면 구현, 실시간 통신 구조를 경험했습니다. 모르는 부분을 넘기지 않고 문서와 코드를 다시 확인하며, 팀 프로젝트에서는 문제의 원인을 함께 찾아 현실적인 해결책으로 연결하는 방식을 중요하게 생각합니다.
              </p>
            </div>

            <div className="about-panel">
              <h3>Profile</h3>
              <ul className="info-list">
                <li><span>이름</span><strong>{profile.nameKo} / {profile.nameEn}</strong></li>
                <li><span>생년월일</span><strong>{profile.birth}</strong></li>
                <li><span>주소</span><strong>{profile.location}</strong></li>
                <li><span>이메일</span><strong>{profile.email}</strong></li>
              </ul>
              <h3>Certificates</h3>
              <div className="chip-row">
                {certifications.map((item) => <span className="chip" key={item}>{item}</span>)}
              </div>
            </div>
          </section>

          <section className="section reveal">
            <p className="section-kicker">Timeline</p>
            <h2 className="section-title">성장 연대기</h2>
            <div className="timeline">
              {timeline.map((item) => (
                <article className="timeline-card" key={item.year}>
                  <span>{item.year}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="career" className="section reveal">
            <p className="section-kicker">Career & Education</p>
            <h2 className="section-title">주요 경력 및 학력</h2>
            <div className="career-list">
              {experiences.map((item) => (
                <article className="career-card" key={item.title}>
                  <div>
                    <span className="label">{item.label}</span>
                    <h3>{item.title}</h3>
                  </div>
                  <p className="period">{item.period}</p>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="projects" className="section reveal">
            <p className="section-kicker">Projects</p>
            <h2 className="section-title">대표 프로젝트</h2>
            <div className="project-grid">
              {projects.map((project, index) => (
                <article className="project-card" key={project.title}>
                  <div className={`project-visual visual-${index + 1}`}>
                    <span>{project.imageTitle}</span>
                  </div>
                  <div className="project-body">
                    <div className="project-meta">
                      <span>{project.period}</span>
                      <span>{project.team}</span>
                    </div>
                    <h3>{project.title}</h3>
                    <p>{project.desc}</p>
                    <div className="tech-list">
                      {project.tech.map((tech) => <span key={tech}>{tech}</span>)}
                    </div>
                    <a href={project.link} target="_blank" rel="noreferrer" className="text-link">
                      GitHub 보기 →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="section skills-section reveal">
            <p className="section-kicker">Tech Stack</p>
            <h2 className="section-title">개발 도구와 기술</h2>
            <div className="skill-cloud">
              {skills.map((skill) => <span key={skill}>{skill}</span>)}
            </div>
          </section>

          <section id="contact" className="section contact reveal">
            <div>
              <p className="section-kicker">Contact</p>
              <h2 className="section-title">함께 일할 준비가 되어 있습니다.</h2>
              <p className="section-text">
                프로젝트, 협업, 채용 관련 연락은 이메일 또는 전화번호를 통해 편하게 남겨주세요.
              </p>
            </div>
            <div className="contact-card">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a href={`tel:${profile.phone}`}>{profile.phone}</a>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}

const styles = `
  :root {
    --bg: #f6fbff;
    --bg-strong: #e7f4ff;
    --blue: #b9ddf7;
    --blue-deep: #4d8bb8;
    --pink: #ffd7e6;
    --pink-deep: #e979a4;
    --text: #203040;
    --muted: #68798b;
    --white: #ffffff;
    --line: rgba(77, 139, 184, 0.16);
    --shadow: 0 24px 70px rgba(82, 130, 165, 0.16);
    font-family: Inter, Pretendard, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  }

  * {
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    margin: 0;
    text-align: left;
    background:
      radial-gradient(circle at top left, rgba(255, 215, 230, 0.55), transparent 34%),
      radial-gradient(circle at 85% 10%, rgba(185, 221, 247, 0.7), transparent 32%),
      var(--bg);
    color: var(--text);
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  .page-shell {
    width: min(1120px, calc(100% - 40px));
    margin: 0 auto;
  }

  .navbar {
    position: sticky;
    top: 16px;
    z-index: 10;
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: 16px 0 56px;
    padding: 14px 18px;
    border: 1px solid rgba(255, 255, 255, 0.75);
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.72);
    backdrop-filter: blur(16px);
    box-shadow: 0 16px 40px rgba(82, 130, 165, 0.12);
  }

  .brand {
    font-size: 1.2rem;
    font-weight: 900;
    letter-spacing: -0.05em;
  }

  .brand span {
    color: var(--pink-deep);
  }

  .nav-links {
    display: flex;
    gap: 20px;
    font-size: 0.92rem;
    color: var(--muted);
    font-weight: 700;
  }

  .nav-links a:hover {
    color: var(--blue-deep);
  }

  .section {
    padding: 82px 0;
  }

  .hero {
    display: grid;
    grid-template-columns: minmax(0, 1.2fr) minmax(300px, 0.8fr);
    gap: 48px;
    align-items: center;
    min-height: 76vh;
    padding-top: 24px;
  }

  .eyebrow,
  .section-kicker {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin: 0 0 14px;
    color: var(--pink-deep);
    font-weight: 900;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    font-size: 0.78rem;
  }

  .eyebrow::before,
  .section-kicker::before {
    content: "";
    width: 28px;
    height: 2px;
    border-radius: 999px;
    background: var(--pink-deep);
  }

  h1,
  h2,
  h3,
  p {
    margin-top: 0;
  }

  h1 {
    margin-bottom: 22px;
    font-size: clamp(3rem, 7vw, 6.8rem);
    line-height: 0.96;
    letter-spacing: -0.075em;
  }

  h1 span {
    color: var(--blue-deep);
  }

  .hero-desc,
  .section-text {
    color: var(--muted);
    font-size: 1.05rem;
    line-height: 1.85;
    word-break: keep-all;
  }

  .hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 32px;
  }

  .primary-btn,
  .secondary-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 48px;
    padding: 0 22px;
    border-radius: 999px;
    font-weight: 900;
    transition: transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;
  }

  .primary-btn {
    background: var(--blue-deep);
    color: var(--white);
    box-shadow: 0 14px 30px rgba(77, 139, 184, 0.24);
  }

  .secondary-btn {
    background: var(--white);
    color: var(--blue-deep);
    border: 1px solid var(--line);
  }

  .primary-btn:hover,
  .secondary-btn:hover {
    transform: translateY(-3px);
    box-shadow: var(--shadow);
  }

  .profile-card {
    position: relative;
    padding: 28px;
    border: 1px solid rgba(255, 255, 255, 0.8);
    border-radius: 36px;
    background: rgba(255, 255, 255, 0.72);
    box-shadow: var(--shadow);
    overflow: hidden;
  }

  .profile-card::before {
    content: "";
    position: absolute;
    inset: -80px auto auto -80px;
    width: 180px;
    height: 180px;
    border-radius: 999px;
    background: var(--pink);
    opacity: 0.7;
  }

  .photo-placeholder {
    position: relative;
    text-align: center;
    display: grid;
    place-items: center;
    width: min(100%, 330px);
    aspect-ratio: 3 / 4;
    margin-left: auto;
    margin-right: auto;
    margin-bottom: 24px;
    border-radius: 28px;
    background:
      linear-gradient(135deg, rgba(185, 221, 247, 0.95), rgba(255, 215, 230, 0.92)),
      var(--blue);
    overflow: hidden;
  }

  .photo-placeholder img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .photo-placeholder small {
    position: absolute;
    bottom: 22px;
    padding: 8px 12px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.7);
    color: var(--blue-deep);
    font-weight: 800;
  }

  .profile-card h2 {
    margin-bottom: 6px;
    font-size: 1.9rem;
    letter-spacing: -0.04em;
  }

  .profile-card > p {
    color: var(--muted);
    margin-bottom: 22px;
  }

  .mini-info {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 14px 0;
    border-top: 1px solid var(--line);
  }

  .mini-info span,
  .info-list span,
  .period,
  .project-meta {
    color: var(--muted);
    font-size: 0.92rem;
  }

  .section-title {
    margin-bottom: 20px;
    font-size: clamp(2rem, 4vw, 3.4rem);
    letter-spacing: -0.06em;
    line-height: 1.12;
  }

  .about-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 420px;
    gap: 42px;
    align-items: start;
  }

  .about-panel,
  .career-card,
  .project-card,
  .contact-card {
    border: 1px solid rgba(255, 255, 255, 0.8);
    border-radius: 30px;
    background: rgba(255, 255, 255, 0.76);
    box-shadow: 0 18px 60px rgba(82, 130, 165, 0.11);
  }

  .about-panel {
    padding: 28px;
  }

  .about-panel h3 {
    margin: 0 0 14px;
  }

  .info-list {
    display: grid;
    gap: 10px;
    padding: 0;
    margin: 0 0 28px;
    list-style: none;
  }

  .info-list li {
    display: flex;
    justify-content: space-between;
    gap: 16px;
    padding-bottom: 10px;
    border-bottom: 1px solid var(--line);
  }

  .chip-row,
  .skill-cloud,
  .tech-list {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }

  .chip,
  .skill-cloud span,
  .tech-list span {
    padding: 8px 12px;
    border-radius: 999px;
    background: rgba(185, 221, 247, 0.35);
    color: var(--blue-deep);
    font-size: 0.86rem;
    font-weight: 800;
  }

  .timeline {
    position: relative;
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 16px;
  }

  .timeline-card {
    min-height: 210px;
    padding: 22px;
    border-radius: 28px;
    background: linear-gradient(180deg, rgba(255,255,255,0.84), rgba(231,244,255,0.74));
    border: 1px solid rgba(255, 255, 255, 0.8);
    box-shadow: 0 12px 36px rgba(82, 130, 165, 0.1);
  }

  .timeline-card span {
    display: inline-flex;
    margin-bottom: 22px;
    padding: 8px 12px;
    border-radius: 999px;
    background: var(--pink);
    color: #b94f79;
    font-weight: 1000;
  }

  .timeline-card h3 {
    margin-bottom: 10px;
    font-size: 1.08rem;
  }

  .timeline-card p,
  .career-card p,
  .project-card p {
    color: var(--muted);
    line-height: 1.75;
    word-break: keep-all;
  }

  .career-list {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 18px;
  }

  .career-card {
    padding: 26px;
  }

  .career-card h3 {
    margin: 8px 0 6px;
    font-size: 1.35rem;
  }

  .label {
    display: inline-flex;
    padding: 7px 11px;
    border-radius: 999px;
    background: var(--pink);
    color: #b94f79;
    font-weight: 900;
    font-size: 0.78rem;
  }

  .project-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 22px;
  }

  .project-card {
    overflow: hidden;
    transition: transform 0.25s ease, box-shadow 0.25s ease;
  }

  .project-card:hover {
    transform: translateY(-7px);
    box-shadow: var(--shadow);
  }

  .project-visual {
    display: grid;
    place-items: center;
    height: 190px;
    color: rgba(255, 255, 255, 0.95);
    font-size: 2.1rem;
    font-weight: 1000;
    letter-spacing: -0.06em;
  }

  .visual-1 { background: linear-gradient(135deg, #b9ddf7, #ffd7e6); }
  .visual-2 { background: linear-gradient(135deg, #c9e8ff, #d8c9ff); }
  .visual-3 { background: linear-gradient(135deg, #c8f2e2, #ffd7e6); }
  .visual-4 { background: linear-gradient(135deg, #dceeff, #fff0bd); }
  .visual-5 { background: linear-gradient(135deg, #cfe7ff, #c9f4ff); }
  .visual-6 { background: linear-gradient(135deg, #ffd7e6, #e8f6ff); }

  .project-body {
    padding: 24px;
  }

  .project-meta {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 12px;
  }

  .project-card h3 {
    margin-bottom: 12px;
    font-size: 1.35rem;
    letter-spacing: -0.035em;
  }

  .tech-list {
    margin: 18px 0;
  }

  .tech-list span {
    background: rgba(255, 215, 230, 0.45);
    color: #a9577a;
  }

  .text-link {
    color: var(--blue-deep);
    font-weight: 1000;
  }

  .skills-section {
    text-align: center;
  }

  .skills-section .section-kicker {
    justify-content: center;
  }

  .skill-cloud {
    justify-content: center;
    max-width: 920px;
    margin: 28px auto 0;
  }

  .skill-cloud span {
    padding: 11px 15px;
    background: rgba(255, 255, 255, 0.8);
    border: 1px solid var(--line);
  }

  .contact {
    display: grid;
    grid-template-columns: 1fr 360px;
    gap: 40px;
    align-items: center;
    padding-bottom: 120px;
  }

  .contact-card {
    display: grid;
    gap: 12px;
    padding: 26px;
  }

  .contact-card a {
    padding: 15px 16px;
    border-radius: 18px;
    background: rgba(231, 244, 255, 0.82);
    color: var(--blue-deep);
    font-weight: 900;
    transition: transform 0.25s ease, background 0.25s ease;
  }

  .contact-card a:hover {
    transform: translateX(4px);
    background: var(--pink);
    color: #a9577a;
  }

  .reveal {
    opacity: 0;
    transform: translateY(32px);
    transition: opacity 0.7s ease, transform 0.7s ease;
  }

  .reveal.is-visible {
    opacity: 1;
    transform: translateY(0);
  }

  @media (max-width: 960px) {
    .hero,
    .about-grid,
    .contact {
      grid-template-columns: 1fr;
    }

    .timeline {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .project-grid,
    .career-list {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 680px) {
    .page-shell {
      width: min(100% - 24px, 1120px);
    }

    .navbar {
      align-items: flex-start;
      border-radius: 26px;
    }

    .nav-links {
      flex-wrap: wrap;
      justify-content: flex-end;
      gap: 10px 14px;
      font-size: 0.82rem;
    }

    .section {
      padding: 58px 0;
    }

    .hero {
      gap: 28px;
      min-height: auto;
      padding-top: 12px;
    }

    .timeline {
      grid-template-columns: 1fr;
    }

    .info-list li,
    .mini-info {
      align-items: flex-start;
      flex-direction: column;
      gap: 4px;
    }

    .project-visual {
      height: 150px;
      font-size: 1.65rem;
    }
  }
`;

export default App;
