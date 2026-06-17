"use client";

import { FormEvent, useEffect, useState } from "react";
import Image from "next/image";

const navItems = [
  { href: "#home", label: "首页" },
  { href: "#platform", label: "技术平台" },
  { href: "#solutions", label: "产品方案" },
  { href: "#manufacturing", label: "智造能力" },
  { href: "#usecases", label: "应用场景" },
  { href: "#contact", label: "联系我们" }
];

const capabilities = [
  ["全自动化产线", "高一致性、高效率、低损耗"],
  ["AI 视觉检测", "微米级缺陷识别，良率 ≥ 99.5%"],
  ["数字化追溯", "数据全链闭环，工艺可回放"],
  ["精益质量管理", "IATF 16949 / ISO 9001 体系认证"],
  ["绿色低碳制造", "低能耗、低排放、可持续发展"]
];

const metrics = [
  ["28GWh+", "年产能", "多基地布局，持续扩产"],
  ["280Wh/kg", "能量密度", "高镍高硅体系，持续突破"],
  ["800V", "高压快充平台", "补能 10 分钟，续航 400km+"],
  ["15 年", "储能系统寿命", "长寿命电芯 + 智能管理"],
  ["100%", "工艺追溯", "从原料到 PACK 全流程追溯"],
  ["0", "重大安全事故", "多重防护 + 热失控预警"]
];

const solutions = [
  {
    title: "新能源汽车解决方案",
    copy: "高能量密度、800V 平台、快充技术，适配乘用车与商用车平台。",
    label: "新能源汽车电池解决方案"
  },
  {
    title: "太阳能电池储能方案",
    copy: "光伏发电、长寿命储能与智能运维协同，面向工商业与电网侧应用。",
    label: "太阳能电池储能解决方案"
  },
  {
    title: "风力发电解决方案",
    copy: "风电侧储能、并网调度与智能能量管理，提升可再生能源输出稳定性。",
    label: "风力发电储能解决方案"
  }
];

const techCards = [
  ["01 / CELL", "高比能电芯平台", "高镍正极、硅碳负极与高稳定电解液协同设计，提升能量密度与快充窗口。"],
  ["02 / BMS", "智能电池管理", "SOC / SOH 高精度估算、毫秒级保护策略与云端诊断，支持全生命周期管理。"],
  ["03 / SAFETY", "热安全验证体系", "覆盖针刺、挤压、热冲击、过充滥用和热扩散测试，建立系统级安全模型。"],
  ["04 / PACK", "高集成 PACK 工程", "结构、热管理、电连接与制造工艺协同，满足车规和储能高可靠部署需求。"]
];

const processes = [
  ["01", "微米级过程控制", "涂布、辊压、分切关键参数自动闭环，减少批次波动。"],
  ["02", "AI 缺陷识别", "覆盖极耳、焊接、壳体和外观检测，异常自动拦截。"],
  ["03", "质量数据追溯", "单体、电芯模组、PACK 与客户系统编码全链路关联。"]
];

const useCases = [
  ["新能源汽车", "高压快充、长续航、高安全电池系统。"],
  ["工商业储能", "削峰填谷、备电保障、能源成本优化。"],
  ["电网侧储能", "高一致性电芯与安全运维系统。"],
  ["特种电源", "高倍率、宽温域、定制化结构方案。"]
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [toastVisible, setToastVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
      let current = "home";

      for (const section of sections) {
        if (window.scrollY + 120 >= section.offsetTop) {
          current = section.id;
        }
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setToastVisible(true);
    event.currentTarget.reset();
    window.setTimeout(() => setToastVisible(false), 2600);
  };

  return (
    <>
      <header className={`topbar${menuOpen ? " open" : ""}`} id="topbar">
        <a className="brand" href="#home" aria-label="VoltNova Energy 伏能科技" onClick={closeMenu}>
          <span className="mark">V</span>
          <span>
            Volt<span>Nova</span> Energy 伏能科技
          </span>
        </a>
        <nav className="nav" aria-label="主导航">
          {navItems.map((item) => (
            <a
              key={item.href}
              className={activeSection === item.href.slice(1) ? "active" : undefined}
              href={item.href}
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="top-actions">
          <a className="btn primary" href="#contact" onClick={closeMenu}>
            预约技术咨询
          </a>
          <a className="btn ghost" href="#solutions" onClick={closeMenu}>
            下载产品手册
          </a>
        </div>
        <button
          className="btn menu-btn"
          type="button"
          aria-label="打开菜单"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          ☰
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-inner">
            <div>
              <p className="eyebrow">Lithium Battery Technology Platform</p>
              <h1>
                智能制造 · 可靠能源
                <br />
                驱动绿色未来
              </h1>
              <p className="hero-copy">
                伏能科技专注高性能锂电池研发与智能制造，以材料体系、BMS算法、PACK集成和安全验证平台，为全球客户提供安全、可靠、可持续的能源解决方案。
              </p>
              <div className="hero-cta">
                <a className="btn primary" href="#contact">
                  预约技术咨询 →
                </a>
                <a className="btn ghost" href="#solutions">
                  查看解决方案
                </a>
              </div>
            </div>

            <aside className="status-card" aria-label="系统能力概览">
              <h2>核心能力运行概览</h2>
              <div className="status-grid">
                <div className="status-item">
                  <strong>280Wh/kg</strong>
                  <span>高镍高硅体系，兼顾能量密度与循环稳定性</span>
                </div>
                <div className="status-item">
                  <strong>800V</strong>
                  <span>高压快充平台，10 分钟补能 400km+</span>
                </div>
                <div className="status-item">
                  <strong>0</strong>
                  <span>重大安全事故，多重热失控防护架构</span>
                </div>
                <div className="status-item">
                  <strong>100%</strong>
                  <span>从原料到 PACK 的全流程工艺追溯</span>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section className="capability-strip" aria-label="制造能力">
          {capabilities.map(([title, copy]) => (
            <div className="capability" key={title}>
              <strong>{title}</strong>
              <span>{copy}</span>
            </div>
          ))}
        </section>

        <section className="metrics" aria-label="关键指标">
          {metrics.map(([value, label, note]) => (
            <div className="metric" key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
              <small>{note}</small>
            </div>
          ))}
        </section>

        <section className="section" id="solutions">
          <div className="solutions">
            <div className="intro-block">
              <p className="eyebrow">产品方案</p>
              <h2>全场景锂电解决方案</h2>
              <p>覆盖动力、储能、特种电源等多种应用场景，提供从电芯到系统的完整解决方案。</p>
              <a className="link" href="#contact">
                查看更多方案 →
              </a>
            </div>
            {solutions.map((solution) => (
              <article className="solution-card" key={solution.title}>
                <div className="solution-media" role="img" aria-label={solution.label} />
                <h3>{solution.title}</h3>
                <p>{solution.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section dark" id="platform">
          <div className="section-head">
            <div>
              <p className="eyebrow">核心技术平台</p>
              <h2>从材料、电芯到系统，构建可验证的安全边界</h2>
            </div>
            <p>
              伏能科技以材料体系、电芯工程、BMS 算法和系统验证四大平台打通研发闭环，让每一次性能提升都有数据依据和安全冗余。
            </p>
          </div>
          <div className="tech-grid">
            {techCards.map(([num, title, copy]) => (
              <article className="tech-card" key={title}>
                <span className="num">{num}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="manufacturing">
          <div className="manufacturing">
            <div>
              <p className="eyebrow">智造能力</p>
              <h2>数据贯穿每一道工序</h2>
              <p>从极片、装配、化成分容到 PACK 下线，全流程采集关键工艺参数，以实时质量模型驱动稳定交付。</p>
              <div className="process-list">
                {processes.map(([num, title, copy]) => (
                  <div className="process" key={title}>
                    <strong>{num}</strong>
                    <div>
                      <h3>{title}</h3>
                      <p>{copy}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="visual-panel">
              <div>
                <h3>智能产线实时监控</h3>
                <p>将工艺、设备、质量与能耗数据汇聚为统一运营视图，支撑交付稳定性和持续改善。</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section dark" id="usecases">
          <div className="section-head">
            <div>
              <p className="eyebrow">应用场景</p>
              <h2>面向高可靠能源系统的多行业部署</h2>
            </div>
            <p>伏能科技为不同场景提供电芯、模组、PACK、BMS 和运维平台组合方案，平衡性能、安全、成本与交付周期。</p>
          </div>
          <div className="usecases">
            {useCases.map(([title, copy]) => (
              <article className="usecase" key={title}>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="contact">
          <div className="contact">
            <div className="contact-copy">
              <p className="eyebrow">联系我们</p>
              <h2>让技术团队为你的项目评估电池方案</h2>
              <p>提交应用场景、功率需求、生命周期目标或安全认证要求，伏能科技将在 1 个工作日内安排技术顾问联系。</p>
              <div className="contact-details" aria-label="公司联系方式">
                <div className="contact-row">
                  <span className="contact-icon" aria-hidden="true">
                    A
                  </span>
                  <div>
                    <strong>公司地址</strong>
                    <span>陕西省西安市高新区天谷八路 211 号</span>
                  </div>
                </div>
                <div className="contact-row">
                  <span className="contact-icon" aria-hidden="true">
                    C
                  </span>
                  <div>
                    <strong>联系方式</strong>
                    <span>通过右侧表单留下电话或邮箱，技术顾问将在 1 个工作日内回访。</span>
                  </div>
                </div>
              </div>
              <div className="map-card" aria-label="伏能科技位置示意图">
                <Image
                  src="/assets/location-map.png"
                  alt="西安高新区科技园区位置示意图"
                  fill
                  sizes="(max-width: 1080px) 100vw, 55vw"
                />
                <span className="map-chip">Gaoxin District · Xi&apos;an</span>
                <span className="marker-tag">伏能科技 · 天谷八路 211 号</span>
              </div>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <input name="name" placeholder="姓名 / 公司" required />
              <input name="phone" placeholder="电话 / 邮箱" required />
              <input name="scenario" placeholder="应用场景，例如：工商业储能 / 新能源汽车" />
              <textarea name="message" placeholder="项目需求" />
              <button className="btn primary" type="submit">
                提交技术咨询
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>VoltNova Energy 伏能科技 © 2026</span>
        <span>高性能锂电池研发 · 智能制造 · 系统级安全管理</span>
      </footer>

      <div className={`toast${toastVisible ? " show" : ""}`}>已收到咨询信息，我们会尽快联系你。</div>
    </>
  );
}
