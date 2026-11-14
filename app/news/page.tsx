import { NewsBand, NewsCard, NewsLine, s } from "@/components/News";
import { Site } from "@/components/Site";
import { formatDate, getNews } from "@/lib/news";
import { SITE } from "@/lib/site";

export default async function Page() {
  const news = await getNews();
  // the three newest as cards, then everything older as one line each, under its month
  const older = news.slice(3);
  const months = [...new Set(older.map((n) => n.date.slice(0, 7)))];
  return (
    <Site
      title="News | Tavron Engineers"
      description="News from Tavron Engineers: equipment dispatched from our Chennai factory, and the events where you can meet our team."
      path="news.html"
      image={news[0]?.image?.src ?? "assets/img/news/foodpro23.png"}
      active="menu_news"
    >
      <link rel="alternate" type="application/rss+xml" title="Tavron Engineers news" href={`${SITE}news/rss.xml`} />
      <main id="main" className={s.page}>
        <header className={`${s.wrap} ${s.head}`}>
          <ol className={s.crumb}>
            <li><a href="index.html">Home</a></li>
            <li aria-current="page">News</li>
          </ol>
          <h1 className={s.title}>News from Tavron</h1>
          <p className={s.lede}>Equipment leaving our factory in Chennai, and where you can meet our team.</p>
        </header>

        <div className={s.wrap}>
          {news.length > 0 && (
            <div className={s.cards}>
              {news.slice(0, 3).map((item, i) => <NewsCard key={item.slug} item={item} eager={i === 0} />)}
            </div>
          )}
          {months.map((month) => (
            <section className={s.month} key={month} aria-labelledby={`m${month}`}>
              <h2 className={s.monthName} id={`m${month}`}>{formatDate(month)}</h2>
              <ul className={s.lines}>
                {older.filter((n) => n.date.slice(0, 7) === month).map((item) => <NewsLine key={item.slug} item={item} />)}
              </ul>
            </section>
          ))}
          {news.length === 0 && <p className={s.lede}>There's no news yet. Follow us on LinkedIn for updates from the factory.</p>}
        </div>

        <NewsBand />
      </main>
    </Site>
  );
}
