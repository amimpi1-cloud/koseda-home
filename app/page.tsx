import Image from "next/image";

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

export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f7f4ec",
        color: "#223021",
        padding: "24px",
        fontFamily:
          'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif',
      }}
    >
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 16,
            flexWrap: "wrap",
            marginBottom: 20,
          }}
        >
          <div>
            <div
              style={{
                fontSize: 52,
                lineHeight: 1,
                color: "#324f33",
                fontWeight: 600,
              }}
            >
              小瀬田home
            </div>
            <div
              style={{
                marginTop: 8,
                fontSize: 12,
                letterSpacing: "0.25em",
                color: "#7d8478",
              }}
            >
              KOSEDA HOME
            </div>
            <p
              style={{
                marginTop: 10,
                fontSize: 14,
                color: "#5f675d",
                fontFamily: "sans-serif",
              }}
            >
              屋久島・空港近くの静かな一棟貸し
            </p>
          </div>

          <div
            style={{
              background: "#f2eee3",
              borderRadius: 999,
              padding: "14px 20px",
              fontSize: 14,
              color: "#3f4f3d",
              fontFamily: "sans-serif",
            }}
          >
            屋久島空港から車で約10分
          </div>
        </header>

        <nav
          style={{
            display: "flex",
            gap: 10,
            overflowX: "auto",
            paddingBottom: 8,
            marginBottom: 18,
            fontFamily: "sans-serif",
          }}
        >
          {[
            "外観",
            "アクセス",
            "間取り",
            "アメニティ",
            "設備",
            "周辺グルメ / 観光マップ",
            "退去時確認",
          ].map((tab, index) => (
            <div
              key={tab}
              style={{
                whiteSpace: "nowrap",
                padding: "12px 18px",
                borderRadius: 16,
                background: index === 0 ? "#3f6a45" : "transparent",
                color: index === 0 ? "white" : "#2f3c30",
                fontSize: 14,
                fontWeight: 600,
              }}
            >
              {tab}
            </div>
          ))}
        </nav>

        <section
          style={{
            borderRadius: 32,
            overflow: "hidden",
            position: "relative",
            background: "white",
            boxShadow: "0 20px 60px rgba(0,0,0,0.08)",
          }}
        >
          <div style={{ position: "relative", minHeight: 620 }}>
            <Image
              src="/images/exterior-1.jpg"
              alt="小瀬田home 外観"
              fill
              priority
              style={{ objectFit: "cover" }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to right, rgba(16,28,15,0.75), rgba(16,28,15,0.3), rgba(16,28,15,0.05))",
              }}
            />
            <div
              style={{
                position: "relative",
                zIndex: 1,
                minHeight: 620,
                display: "flex",
                alignItems: "center",
                padding: 56,
              }}
            >
              <div style={{ maxWidth: 560, color: "white" }}>
                <p
                  style={{
                    fontSize: 16,
                    letterSpacing: "0.18em",
                    color: "rgba(255,255,255,0.85)",
                    fontFamily: "sans-serif",
                  }}
                >
                  屋久島で、自然とともに過ごす時間
                </p>

                <h1
                  style={{
                    marginTop: 20,
                    fontSize: 80,
                    lineHeight: 1,
                    fontWeight: 600,
                  }}
                >
                  小瀬田home
                </h1>

                <p
                  style={{
                    marginTop: 24,
                    fontSize: 20,
                    lineHeight: 1.9,
                    color: "rgba(255,255,255,0.92)",
                    fontFamily: "sans-serif",
                  }}
                >
                  屋久島空港からほど近い、静かな集落に佇む一棟貸しの宿です。
                  大切な人と、ゆったりと流れる島時間をお楽しみください。
                </p>

                <div
                  style={{
                    marginTop: 24,
                    display: "flex",
                    gap: 10,
                    flexWrap: "wrap",
                    fontFamily: "sans-serif",
                  }}
                >
                  {["一棟貸し", "駐車場あり", "Wi-Fi完備"].map((item) => (
                    <span
                      key={item}
                      style={{
                        padding: "8px 16px",
                        borderRadius: 999,
                        border: "1px solid rgba(255,255,255,0.5)",
                        background: "rgba(255,255,255,0.1)",
                        backdropFilter: "blur(6px)",
                        fontSize: 14,
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <button
                  style={{
                    marginTop: 28,
                    border: "none",
                    borderRadius: 999,
                    background: "#345935",
                    color: "white",
                    padding: "16px 28px",
                    fontSize: 16,
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  ご滞在について詳しく見る
                </button>
              </div>
            </div>
          </div>
        </section>

        <section
          style={{
            marginTop: 28,
            display: "grid",
            gap: 24,
            gridTemplateColumns: "1.05fr 0.95fr 0.95fr 0.95fr 0.8fr",
          }}
        >
          <div
            style={{
              borderRadius: 30,
              border: "1px solid #e7e1d4",
              background: "#fbf8f1",
              padding: 32,
              boxShadow: "0 8px 30px rgba(0,0,0,0.04)",
            }}
          >
            <h2
              style={{
                fontSize: 42,
                lineHeight: 1.2,
                color: "#314e32",
                margin: 0,
              }}
            >
              小瀬田home について
            </h2>
            <p
              style={{
                marginTop: 20,
                fontSize: 15,
                lineHeight: 2,
                color: "#5e675d",
                fontFamily: "sans-serif",
              }}
            >
              世界自然遺産の島・屋久島。
              その豊かな自然に囲まれた静かな場所で、まるで自分の家のようにくつろげる一棟貸しの宿をつくりました。
              観光の拠点としても、のんびり過ごすリフレッシュの場所としても、心地よい時間をお過ごしいただけます。
            </p>

            <div
              style={{
                marginTop: 24,
                paddingTop: 18,
                borderTop: "1px solid #e3dccd",
                display: "grid",
                gap: 14,
                fontSize: 14,
                color: "#394338",
                fontFamily: "sans-serif",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>定員</span>
                <strong>1〜6名</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>屋久島空港</span>
                <strong>車で約10分</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Wi-Fi</span>
                <strong>あり（無料）</strong>
              </div>
            </div>
          </div>

          {cards.map((card) => (
            <a
              key={card.title}
              href={card.href}
              style={{
                overflow: "hidden",
                borderRadius: 26,
                border: "1px solid #e7e1d4",
                background: "white",
                boxShadow: "0 8px 30px rgba(0,0,0,0.05)",
                textDecoration: "none",
                color: "inherit",
              }}
            >
              <div
                style={{
                  position: "relative",
                  aspectRatio: "4 / 3",
                  background: "#f4f1e8",
                }}
              >
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div style={{ padding: 20 }}>
                <h3 style={{ fontSize: 20, margin: 0 }}>{card.title}</h3>
                <p
                  style={{
                    marginTop: 12,
                    fontSize: 14,
                    lineHeight: 1.9,
                    color: "#5e665c",
                    fontFamily: "sans-serif",
                  }}
                >
                  {card.text}
                </p>
                <div
                  style={{
                    marginTop: 14,
                    fontSize: 14,
                    fontWeight: 600,
                    color: "#355a38",
                    fontFamily: "sans-serif",
                  }}
                >
                  詳しく見る →
                </div>
              </div>
            </a>
          ))}

          <div
            style={{
              borderRadius: 30,
              background: "linear-gradient(180deg,#496f47,#214225)",
              padding: 32,
              color: "white",
              boxShadow: "0 10px 30px rgba(34,66,37,0.18)",
            }}
          >
            <div
              style={{
                fontSize: 34,
                fontWeight: 600,
                fontFamily: "sans-serif",
              }}
            >
              アクセス
            </div>
            <div
              style={{
                marginTop: 24,
                paddingTop: 24,
                borderTop: "1px solid rgba(255,255,255,0.2)",
                fontFamily: "sans-serif",
              }}
            >
              <div style={{ fontSize: 15, color: "rgba(255,255,255,0.9)" }}>
                屋久島空港から
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontSize: 54,
                  fontWeight: 700,
                  lineHeight: 1,
                }}
              >
                約10分
              </div>
              <p
                style={{
                  marginTop: 18,
                  fontSize: 14,
                  lineHeight: 1.9,
                  color: "rgba(255,255,255,0.85)",
                }}
              >
                観光や登山の拠点として便利なロケーションです。
              </p>
              <button
                style={{
                  marginTop: 24,
                  border: "none",
                  borderRadius: 999,
                  background: "white",
                  color: "#274328",
                  padding: "12px 18px",
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                アクセス詳細を見る
              </button>
            </div>
          </div>
        </section>

        <section
          style={{
            marginTop: 32,
            borderRadius: 34,
            border: "1px solid #e7e1d4",
            background: "white",
            padding: 24,
            boxShadow: "0 8px 30px rgba(0,0,0,0.04)",
          }}
        >
          <div
            style={{
              display: "grid",
              gap: 20,
              gridTemplateColumns: "repeat(4, 1fr)",
            }}
          >
            {[
              { title: "玄関", image: "/images/exterior-2.jpg" },
              { title: "庭・テラス", image: "/images/exterior-3.jpg" },
              { title: "アプローチ", image: "/images/exterior-4.jpg" },
              { title: "外観（別角度）", image: "/images/exterior-1.jpg" },
            ].map((item) => (
              <div
                key={item.title}
                style={{
                  overflow: "hidden",
                  borderRadius: 24,
                  border: "1px solid #ece5d8",
                  background: "#faf7f0",
                }}
              >
                <div style={{ position: "relative", aspectRatio: "4 / 3" }}>
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div
                  style={{
                    padding: "14px 16px",
                    textAlign: "center",
                    fontSize: 18,
                    fontWeight: 600,
                    color: "#314a31",
                  }}
                >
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