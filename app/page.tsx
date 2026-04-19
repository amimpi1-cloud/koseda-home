import Image from "next/image";

const tabs = [
  "外観",
  "アクセス",
  "間取り",
  "アメニティ",
  "設備",
  "周辺グルメ / 観光マップ",
  "退去時確認",
];

const cards = [
  {
    title: "室内",
    text: "木の温もりを感じる、やさしい空間でゆったりお過ごしください。",
    image: "/images/interior-1.jpg",
    href: "/interior",
  },
  {
    title: "アメニティ",
    text: "快適に過ごしていただける設備とアメニティをご用意しています。",
    image: "/images/interior-2.jpg",
    href: "/amenities",
  },
  {
    title: "周辺情報",
    text: "おすすめのグルメや観光スポットをマップとともにご紹介します。",
    image: "/images/exterior-3.jpg",
    href: "/local-guide",
  },
];

const gallery = [
  { title: "玄関", image: "/images/exterior-2.jpg" },
  { title: "庭・テラス", image: "/images/exterior-3.jpg" },
  { title: "アプローチ", image: "/images/exterior-4.jpg" },
  { title: "外観（別角度）", image: "/images/exterior-1.jpg" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f4ec] px-4 py-4 text-[#223021] md:px-6 md:py-6">
      <div className="mx-auto max-w-[1400px]">
        <header className="mb-5 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="text-4xl font-semibold leading-none text-[#324f33] md:text-6xl">
              小瀬田home
            </div>
            <div className="mt-2 text-[11px] tracking-[0.25em] text-[#7d8478] md:text-xs">
              KOSEDA HOME
            </div>
            <p className="mt-3 text-sm text-[#5f675d]">
              屋久島・空港近くの静かな一棟貸し
            </p>
          </div>

          <div className="w-fit rounded-full bg-[#f2eee3] px-4 py-3 text-sm text-[#3f4f3d]">
            屋久島空港から車で約5分
          </div>
        </header>

        <nav className="mb-5 flex gap-2 overflow-x-auto pb-2">
          {tabs.map((tab, index) => (
            <div
              key={tab}
              className={`whitespace-nowrap rounded-2xl px-4 py-3 text-sm font-semibold ${
                index === 0 ? "bg-[#3f6a45] text-white" : "text-[#2f3c30]"
              }`}
            >
              {tab}
            </div>
          ))}
        </nav>

        <section className="overflow-hidden rounded-[28px] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.08)]">
          <div className="relative min-h-[520px] md:min-h-[620px]">
            <Image
              src="/images/exterior-1.jpg"
              alt="小瀬田home 外観"
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[rgba(16,28,15,0.78)] via-[rgba(16,28,15,0.45)] to-[rgba(16,28,15,0.12)]" />

            <div className="relative z-10 flex min-h-[520px] items-end p-6 md:min-h-[620px] md:items-center md:p-14">
              <div className="max-w-xl text-white">
                <p className="text-sm tracking-[0.18em] text-white/85 md:text-base">
                  屋久島で、自然とともに過ごす時間
                </p>

                <h1 className="mt-4 text-5xl font-semibold leading-none md:mt-5 md:text-8xl">
                  小瀬田home
                </h1>

                <p className="mt-5 text-base leading-8 text-white/92 md:mt-6 md:text-xl md:leading-10">
                  屋久島空港からほど近い、静かな集落に佇む一棟貸しの宿です。
                  大切な人と、ゆったりと流れる島時間をお楽しみください。
                </p>

                <div className="mt-5 flex flex-wrap gap-2 md:mt-6 md:gap-3">
                  {["一棟貸し", "駐車場あり", "Wi-Fi完備"].map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/50 bg-white/10 px-4 py-2 text-sm backdrop-blur-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <button className="mt-6 rounded-full bg-[#345935] px-6 py-4 text-sm font-semibold text-white md:mt-8 md:px-7 md:text-base">
                  ご滞在について詳しく見る
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-7 grid gap-5 xl:grid-cols-[1.05fr_0.95fr_0.95fr_0.95fr_0.8fr]">
          <div className="rounded-[28px] border border-[#e7e1d4] bg-[#fbf8f1] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)] md:p-8">
            <h2 className="text-3xl leading-tight text-[#314e32] md:text-[42px]">
              小瀬田home について
            </h2>
            <p className="mt-5 text-sm leading-8 text-[#5e675d] md:text-[15px] md:leading-8">
              世界自然遺産の島・屋久島。
              その豊かな自然に囲まれた静かな場所で、まるで自分の家のようにくつろげる一棟貸しの宿をつくりました。
              観光の拠点としても、のんびり過ごすリフレッシュの場所としても、心地よい時間をお過ごしいただけます。
            </p>

            <div className="mt-6 grid gap-3 border-t border-[#e3dccd] pt-5 text-sm text-[#394338]">
              <div className="flex justify-between">
                <span>定員</span>
                <strong>1〜6名</strong>
              </div>
              <div className="flex justify-between">
                <span>屋久島空港</span>
                <strong>車で約5分</strong>
              </div>
              <div className="flex justify-between">
                <span>Wi-Fi</span>
                <strong>あり（無料）</strong>
              </div>
            </div>
          </div>

          {cards.map((card) => (
            <a
              key={card.title}
              href={card.href}
              className="overflow-hidden rounded-[26px] border border-[#e7e1d4] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.05)]"
            >
              <div className="relative aspect-[4/3] bg-[#f4f1e8]">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="text-xl">{card.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#5e665c]">
                  {card.text}
                </p>
                <div className="mt-4 text-sm font-semibold text-[#355a38]">
                  詳しく見る →
                </div>
              </div>
            </a>
          ))}

          <div className="rounded-[28px] bg-[linear-gradient(180deg,#496f47,#214225)] p-7 text-white shadow-[0_10px_30px_rgba(34,66,37,0.18)] md:p-8">
            <div className="text-3xl font-semibold md:text-[34px]">アクセス</div>
            <div className="mt-6 border-t border-white/20 pt-6">
              <div className="text-sm text-white/90 md:text-[15px]">
                屋久島空港から
              </div>
              <div className="mt-3 text-5xl font-bold leading-none md:text-[54px]">
                約5分
              </div>
              <p className="mt-5 text-sm leading-7 text-white/85">
                観光や登山の拠点として便利なロケーションです。
              </p>
             <a href="/access"
              className="mt-6 inline-block rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#274328]"
              >   
                アクセス詳細を見る
             </a>
            </div>
          </div>
        </section>

        <section className="mt-8 rounded-[28px] border border-[#e7e1d4] bg-white p-4 shadow-[0_8px_30px_rgba(0,0,0,0.04)] md:mt-10 md:rounded-[34px] md:p-6">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {gallery.map((item) => (
              <div
                key={item.title}
                className="overflow-hidden rounded-[22px] border border-[#ece5d8] bg-[#faf7f0]"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="px-4 py-3 text-center text-base font-semibold text-[#314a31] md:text-lg">
                  {item.title}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}