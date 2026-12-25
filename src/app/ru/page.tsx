import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  ChevronRight,
  Cog,
  Search,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { content, images } from "@/lib/content";

export const metadata = {
  title: "Промышленное снабжение и закупки | UNIQ TRADE INC.",
  description:
    "UNIQ TRADE INCORPORATED — торговая компания из США. Поиск и поставка запасных частей, компонентов и промышленного оборудования по техническим требованиям заказчика.",
};

const capabilities = [
  { icon: Search, title: "Международный поиск", text: "Поиск поставщиков и каналов закупки по заданным промышленным позициям и оборудованию." },
  { icon: Cog, title: "Техническое понимание", text: "Работа с OEM-артикулами, моделями оборудования, чертежами и техническими спецификациями." },
  { icon: ShieldCheck, title: "Анализ требований", text: "Сопоставление доступных технических данных, информации о происхождении и коммерческой документации." },
  { icon: Truck, title: "Координация поставки", text: "Координация закупки и доставки в соответствии с согласованными условиями." },
];

const steps = [
  ["01", "Получение запроса", "Вы направляете OEM-артикул, модель оборудования, чертёж или техническую спецификацию."],
  ["02", "Технический анализ", "Уточняем назначение, количество и ключевые технические параметры."],
  ["03", "Поиск источника", "Определяем потенциальных производителей, поставщиков и каналы закупки."],
  ["04", "Коммерческое предложение", "Предоставляем доступную техническую, ценовую информацию и данные по срокам."],
  ["05", "Координация заказа", "После согласования координируем закупку и отгрузку."],
] as const;

export default function RuHome() {
  const c = content.ru;
  return (
    <>
      <SiteHeader lang="ru" />
      <main className="premium-home">
        <section className="ph-hero">
          <div className="ph-hero-photo"><Image src={images.hero} alt="Промышленное компрессорное и технологическое оборудование" fill priority sizes="100vw" /></div>
          <div className="ph-hero-shade" />
          <div className="ph-container ph-hero-inner">
            <div className="ph-kicker"><span /> ТОРГОВАЯ КОМПАНИЯ ИЗ США</div>
            <h1>Промышленное<br /><em>снабжение и поставки.</em></h1>
            <p className="ph-hero-lead">Запасные части, компоненты и оборудование — поиск и закупка с учётом технических требований заказчика.</p>
            <div className="ph-actions">
              <Link href="/ru/contact" className="ph-button ph-button-accent">Обсудить потребность <ArrowUpRight size={17} /></Link>
              <Link href="/ru/products" className="ph-button ph-button-ghost">Каталог продукции <ArrowRight size={17} /></Link>
            </div>
            <div className="ph-hero-foot"><span>UNIQ TRADE INCORPORATED</span><span>ПРОМЫШЛЕННОЕ СНАБЖЕНИЕ · ПОИСК · ПОСТАВКА</span></div>
          </div>
        </section>

        <section className="ph-intro">
          <div className="ph-container ph-intro-grid">
            <div className="ph-section-index"><span>01 / КОМПАНИЯ</span><div className="ph-index-line" /></div>
            <div>
              <p className="ph-overline">ПОДХОД UNIQ TRADE</p>
              <h2>Больше, чем поставщик деталей.<br /><span>Партнёр по снабжению.</span></h2>
              <p className="ph-body-large">UNIQ TRADE INCORPORATED — торговая компания из США, специализирующаяся на поиске и поставке запасных частей и компонентов для промышленного оборудования.</p>
              <p className="ph-body">Помогаем преобразовать техническую потребность в практический процесс закупки — от поиска подходящего источника до координации поставки.</p>
              <Link href="/ru/about" className="ph-text-link">О компании UNIQ TRADE <ArrowUpRight size={16} /></Link>
            </div>
          </div>
        </section>

        <section className="ph-products">
          <div className="ph-container">
            <div className="ph-section-head">
              <div><p className="ph-overline">02 / ПРОДУКЦИЯ</p><h2>Компоненты для<br /><span>бесперебойной работы.</span></h2></div>
              <div className="ph-head-aside"><p>Профильные категории для промышленного оборудования, технического обслуживания и эксплуатации предприятий.</p><Link href="/ru/products" className="ph-text-link">Все категории <ArrowUpRight size={16} /></Link></div>
            </div>
            <div className="ph-product-grid">
              {c.products.map(([title, description, image], i) => (
                <Link href="/ru/products" className="ph-product-card" key={title}>
                  <div className="ph-product-image"><Image src={image} alt={title} fill sizes="(max-width: 700px) 100vw, 33vw" /><span className="ph-product-number">0{i + 1}</span><span className="ph-product-arrow"><ArrowUpRight size={18} /></span></div>
                  <div className="ph-product-copy"><h3>{title}</h3><p>{description}</p><span className="ph-card-link">Категория <ChevronRight size={14} /></span></div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="ph-industries">
          <div className="ph-container">
            <div className="ph-section-head ph-light-head">
              <div><p className="ph-overline">03 / ОТРАСЛИ</p><h2>Ориентир на<br /><span>промышленный спрос.</span></h2></div>
              <p className="ph-head-description">Закупочная поддержка для промышленных предприятий, служб технического обслуживания, инженерных подрядчиков и отделов снабжения.</p>
            </div>
            <div className="ph-industry-grid">
              {c.industries.map(([title, description, image], i) => (
                <Link href="/ru/industries" className="ph-industry-card" key={title}>
                  <Image src={image} alt={title} fill sizes="(max-width: 700px) 100vw, 50vw" />
                  <div className="ph-industry-shade" /><span className="ph-industry-number">0{i + 1}</span>
                  <div className="ph-industry-copy"><h3>{title}</h3><p>{description}</p><span>Обзор отрасли <ArrowUpRight size={15} /></span></div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="ph-capabilities">
          <div className="ph-container ph-cap-grid">
            <div className="ph-cap-sticky"><p className="ph-overline">04 / НАШИ ВОЗМОЖНОСТИ</p><h2>От технического<br />запроса до<br /><span>организованной поставки.</span></h2><p className="ph-body">Структурированный подход, который делает промышленное снабжение более понятным, прозрачным и управляемым.</p><Link href="/ru/why-uniq" className="ph-text-link">Почему UNIQ TRADE <ArrowUpRight size={16} /></Link></div>
            <div className="ph-cap-list">
              {capabilities.map(({ icon: Icon, title, text }, i) => <div className="ph-cap-item" key={title}><span className="ph-cap-number">0{i + 1}</span><div className="ph-cap-icon"><Icon size={22} strokeWidth={1.5} /></div><div><h3>{title}</h3><p>{text}</p></div><ArrowUpRight className="ph-cap-arrow" size={18} /></div>)}
              <div className="ph-cap-note"><BadgeCheck size={19} /><span>Каждый запрос рассматривается на основании доступной информации и документации по требуемой позиции.</span></div>
            </div>
          </div>
        </section>

        <section className="ph-process">
          <div className="ph-container">
            <div className="ph-section-head ph-light-head">
              <div><p className="ph-overline">05 / КАК МЫ РАБОТАЕМ</p><h2>Понятный путь<br /><span>к нужной поставке.</span></h2></div>
              <p className="ph-head-description">Последовательный процесс: технические и коммерческие детали уточняются до подтверждения заказа.</p>
            </div>
            <div className="ph-steps">{steps.map(([n, title, text]) => <div className="ph-step" key={n}><span>{n}</span><h3>{title}</h3><p>{text}</p></div>)}</div>
            <Link href="/ru/how-we-work" className="ph-light-link">Подробнее о процессе <ArrowUpRight size={16} /></Link>
          </div>
        </section>

        <section className="ph-quote">
          <div className="ph-quote-image"><Image src={images.quote} alt="Промышленная трубопроводная система и технологическое оборудование" fill sizes="100vw" /></div><div className="ph-quote-overlay" />
          <div className="ph-container ph-quote-content"><p className="ph-overline">06 / НАЧАТЬ ОБСУЖДЕНИЕ</p><h2>Есть артикул или модель?<br /><em>Найдём подходящий источник.</em></h2><p>Направьте модель оборудования, OEM-артикул, чертёж или спецификацию. Мы изучим запрос и сообщим о следующих шагах.</p><Link href="/ru/contact" className="ph-button ph-button-accent">Запросить предложение <ArrowUpRight size={17} /></Link></div>
        </section>
      </main>
      <SiteFooter lang="ru" />
    </>
  );
}
