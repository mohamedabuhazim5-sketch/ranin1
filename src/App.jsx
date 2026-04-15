import { useEffect, useMemo, useState } from "react";
import "./App.css";

const DISPLAY_NAME = "رنين";
const SITE_PASSWORD = "1/1/2009";
const BIRTH_DATE = "2009-01-01T00:00:00";
const SPECIAL_DATE = "2025-04-10T00:00:00";
const KNOW_EACH_OTHER_SINCE = "2020";

function TypingText({ text, speed = 35, className = "" }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let index = 0;
    setDisplayed("");

    const interval = setInterval(() => {
      index += 1;
      setDisplayed(text.slice(0, index));
      if (index >= text.length) clearInterval(interval);
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return <p className={className}>{displayed}</p>;
}

function calculateAge(dateString) {
  const birth = new Date(dateString);
  const today = new Date();

  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();

  if (
    monthDiff < 0 ||
    (monthDiff === 0 && today.getDate() < birth.getDate())
  ) {
    age--;
  }

  return age;
}

export default function App() {
  const [enteredPassword, setEnteredPassword] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [error, setError] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);
  const [showLoader, setShowLoader] = useState(true);
  const [counter, setCounter] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  const age = useMemo(() => calculateAge(BIRTH_DATE), []);

  const content = useMemo(
    () => ({
      heroName: DISPLAY_NAME,
      heroSub: "مش جاي أعاتبك... أنا جاي أصالحك وأقولك إن مكانك لسه كبير في قلبي 🤍",
      heroText:
        "المكان ده معمول مخصوص ليكي يا رنين... عشان أوصلّك إحساس صادق من غير ضغط، ومن غير جدال، ومن غير أي كلام يزود الزعل. أنا بس حبيت أقولك إنك غالية، وإن اللي بينا عندي أكبر من أي خلاف، وإن قلبي نفسه نرجع أهدى، وأحن، وأحسن من الأول.",
      meetTitle: "من اليوم المميز بينا 🤍",
      meetDate: "10 / 4 / 2025",
      timerTitle: "من 10 / 4 / 2025 لحد دلوقتي",
      timerText:
        "العداد ده مش مجرد وقت... ده كل يوم عدى وكان فيه مكان ليكي في قلبي، وكل لحظة خلتني أتأكد إن الزعل مهما طال، مكانتك عندي عمرها ما راحت.",
      longMessage:
        "أنا عارف إن بينا زعل، وعارف إن يمكن في كلام اتقال أو مواقف حصلت وجعت قلبك. وأنا مش داخل أبرر، ولا أجادل، ولا أقول مين الصح ومين الغلط. أنا داخل أقولك حاجة واحدة بس: إنتِ عندي غالية جدًا، ووجودك في حياتي كان جميل، ولسه نفسي الجمال ده يرجع من تاني، لكن يرجع بهدوء، وبفهم، وبقلب أنضج يعرف يحتوي الزعل بدل ما يكبره.",
      cuteText:
        "رسالة صغيرة... لكن كلها صدق، واشتياق، ومحاولة صلح حقيقية.",
      finalText:
        "أنا مش بطلب منك تنسي كل حاجة في لحظة، ومش بطلب إننا نرجع كأن مفيش حاجة حصلت. أنا بطلب فرصة للكلام الهادي، وفرصة إننا نبص للي بينا بعين أهدى من الزعل. لأن اللي أعرفه كويس إنك شخص ما يتعوضش، وإن من 2020 وإنتِ ليكي مكان مختلف جدًا جوايا. ولو لسه في باب صغير للصلح، فأنا مستعد أخشّه بكل احترام، وبكل حب، وبنية صافية جدًا 🤍",
    }),
    []
  );

  const memoryCards = useMemo(
    () => [
      {
        id: 1,
        title: "من 2020",
        image: "/1.jpg",
        date: "أول معرفة",
        text: "من وقت ما عرفنا بعض في 2020، وإنتِ مش شبه أي حد عدى في حياتي.",
      },
      {
        id: 2,
        title: "البداية الحلوة",
        image: "/2.jpg",
        date: "أول قرب",
        text: "كان في راحة غريبة في وجودك... راحة خلتني أتعلق بكل تفاصيلك من غير ما أحس.",
      },
      {
        id: 3,
        title: "ضحكتك",
        image: "/3.jpg",
        date: "تفصيلة مميزة",
        text: "ضحكتك من الحاجات اللي كانت قادرة تعدّل يوم كامل جوايا، مهما كان وحش.",
      },
      {
        id: 4,
        title: "وجودك",
        image: "/4.jpg",
        date: "فرق كبير",
        text: "وجودك في حياتي كان فارق بجد... فرق في إحساسي، وفي راحتي، وفي كل يوم كان بيعدي.",
      },
      {
        id: 5,
        title: "10 / 4 / 2025",
        image: "/5.jpg",
        date: "تاريخ مميز",
        text: "اليوم ده فضل محفور جوايا، لأنه من الأيام اللي ليها مكان خاص جدًا في قلبي.",
      },
      {
        id: 6,
        title: "بعد الزعل",
        image: "/6.jpg",
        date: "أصعب إحساس",
        text: "الخلاف خلاني أفهم أكتر قد إيه مكانك كبير، وقد إيه زعلك صعب عليا بجد.",
      },
      {
        id: 7,
        title: "الاشتياق",
        image: "/7.jpg",
        date: "في الغياب",
        text: "البعد ما خلانيش أنساكي... خلاني أفتقدك أكتر وأفهم قيمتك أكتر.",
      },
      {
        id: 8,
        title: "النية",
        image: "/8.jpg",
        date: "محاولة صلح",
        text: "أنا عامل المكان ده لأن نيتي صافية، ونفسي أصلح اللي اتكسر بينا بهدوء.",
      },
      {
        id: 9,
        title: "الاعتذار",
        image: "/9.jpg",
        date: "من القلب",
        text: "أنا آسف على أي حاجة وجعتك، وآسف لو في يوم كنت سبب في زعلك حتى من غير قصد.",
      },
      {
        id: 10,
        title: "مكانك",
        image: "/10.jpg",
        date: "ثابت",
        text: "مهما حصل، فضلتِ في قلبي بنفس المكانة... ويمكن أكبر كمان.",
      },
      {
        id: 11,
        title: "الأمل",
        image: "/11.jpg",
        date: "لسه موجود",
        text: "لسه عندي أمل إننا نرجع نتكلم، ونفهم بعض، ونهدى، ويمكن نرجع أحسن من الأول.",
      },
      {
        id: 12,
        title: "رنين",
        image: "/12.jpg",
        date: "الاسم اللي في قلبي",
        text: "في أسماء بتعدي عادي... واسمك من الأسماء اللي أول ما ييجي، القلب يهدى ويرجع يحس.",
      },
    ],
    []
  );

  const timelineItems = useMemo(
    () => [
      {
        title: "أول معرفة",
        date: "2020",
        text: "من هنا بدأ كل شيء... ومن هنا بدأ حضورك المختلف في حياتي.",
      },
      {
        title: "قرب جميل",
        date: "بعدها",
        text: "كل يوم كان بيأكدلي إنك شخص قريب من قلبي بشكل مش عادي.",
      },
      {
        title: "اليوم المميز",
        date: "10 / 4 / 2025",
        text: "تاريخ فضل مميز عندي جدًا، وعمره ما كان يوم عادي بالنسبالي.",
      },
      {
        title: "الخلاف",
        date: "أصعب مرحلة",
        text: "الزعل كان صعب... لكنه علّمني إني ما ينفعش أسيب اللي بحبه من غير محاولة صلح حقيقية.",
      },
      {
        title: "النهارده",
        date: "دلوقتي",
        text: "أنا هنا، مش بعناد ولا ضغط... أنا هنا بمحاولة هادية عشان أصلّح وأرجّع الود.",
      },
    ],
    []
  );

  const cuteFacts = useMemo(
    () => [
      { title: "الاسم", value: DISPLAY_NAME },
      { title: "تاريخ الميلاد", value: "1 / 1 / 2009" },
      { title: "عارفين بعض من", value: KNOW_EACH_OTHER_SINCE },
      { title: "التاريخ المميز", value: "10 / 4 / 2025" },
    ],
    []
  );

  const reasons = useMemo(
    () => [
      "طيبة قلبك",
      "ضحكتك",
      "أسلوبك",
      "خفّة روحك",
      "وجودك",
      "ملامحك",
      "رقتك",
      "مكانتك عندي",
    ],
    []
  );

  const loveParagraphs = useMemo(
    () => [
      "أنا مش عامل الصفحة دي عشان أكسب نقاش، ولا عشان أطلع نفسي صح. أنا عاملها عشان أكسب رضاكي، وأقولك إن زعلك على قلبي تقيل، وإنك عندي أهم من أي خلاف.",
      "يمكن في وقت الزعل كل واحد فينا شاف الأمور من زاويته، لكن الحقيقة الوحيدة اللي ما اتغيرتش عندي إنك غالية جدًا، وإن قلبي لسه شايل لكِ حب وود واحترام كبير.",
      "أنا عندي استعداد أبدأ من جديد، مش بنفس الأخطاء، لكن بنفس القلب... قلب عايز يحتوي، يفهم، ويسمع، ويخليكي مرتاحة ومطمنة.",
      "ولو الرسالة دي وصلت لقلبك بهدوء، فده كفاية بالنسبالي كبداية... بداية صغيرة للصلح، للكلام، ولحاجة أجمل ترجع بينا من تاني.",
    ],
    []
  );

  useEffect(() => {
    const timeout = setTimeout(() => setShowLoader(false), 2200);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const startDate = new Date(SPECIAL_DATE);

    const updateCounter = () => {
      const now = new Date().getTime();
      const start = startDate.getTime();
      const difference = now - start;

      if (difference <= 0) {
        setCounter({
          days: "00",
          hours: "00",
          minutes: "00",
          seconds: "00",
        });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor(
        (difference % (1000 * 60 * 60)) / (1000 * 60)
      );
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setCounter({
        days: String(days).padStart(2, "0"),
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
      });
    };

    updateCounter();
    const interval = setInterval(updateCounter, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!isUnlocked) return;

    const audio = document.getElementById("loveAudio");
    if (!audio) return;

    const playAudio = async () => {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    };

    playAudio();
  }, [isUnlocked]);

  const handleUnlock = async (e) => {
    e.preventDefault();

    if (enteredPassword === SITE_PASSWORD) {
      setIsUnlocked(true);
      setError("");

      setTimeout(async () => {
        const audio = document.getElementById("loveAudio");
        if (!audio) return;
        try {
          await audio.play();
          setIsPlaying(true);
        } catch {
          setIsPlaying(false);
        }
      }, 250);
    } else {
      setError(`الباسورد غلط يا ${DISPLAY_NAME} 🤍`);
    }
  };

  const toggleMusic = async () => {
    const audio = document.getElementById("loveAudio");
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  if (showLoader) {
    return (
      <div className="loader-page" dir="rtl">
        <div className="loader-stars" aria-hidden="true">
          <span>✦</span>
          <span>✦</span>
          <span>✦</span>
        </div>

        <div className="loader-circle"></div>

        <h1>جارِ تجهيز رسالة صلح لطيفة جدًا... مخصوص لـ {DISPLAY_NAME} 🤍</h1>
        <p className="loader-subtitle">
          شوية كلام من القلب... يمكن يخفف الزعل ويرجع الود
        </p>
      </div>
    );
  }

  if (!isUnlocked) {
    return (
      <div className="password-page" dir="rtl">
        <audio id="loveAudio" loop preload="auto">
          <source src="/love.mp3" type="audio/mpeg" />
        </audio>

        <div className="bg-orb orb-1"></div>
        <div className="bg-orb orb-2"></div>
        <div className="bg-orb orb-3"></div>

        <div className="floating-hearts" aria-hidden="true">
          <span>✦</span>
          <span>❀</span>
          <span>✿</span>
          <span>✨</span>
          <span>❀</span>
          <span>✦</span>
        </div>

        <div className="password-card glass">
          <div className="password-top-image">
            <img src="/profile.jpg" alt={DISPLAY_NAME} />
            <div className="password-image-overlay"></div>
          </div>

          <div className="lock-icon">🔐</div>
          <div className="cute-badge">🤍 رسالة صلح مخصوص ليكي</div>

          <h1>اكتبي كلمة السر يا {DISPLAY_NAME}</h1>

          <p className="password-subtext">
            يمكن بينا زعل...
            لكن في حاجات ما ينفعش تتساب من غير محاولة حقيقية.
            والمكان ده معمول عشان أوصلّك إحساس هادي وصادق،
            يمكن يكون بداية لطيفة للصلح.
          </p>

          <form onSubmit={handleUnlock} className="password-form">
            <input
              type="password"
              placeholder="اكتبي كلمة السر هنا"
              value={enteredPassword}
              onChange={(e) => setEnteredPassword(e.target.value)}
            />
            <button type="submit">افتحي الرسالة 🤍</button>
          </form>

          {error && <div className="error-text">{error}</div>}
        </div>
      </div>
    );
  }

  return (
    <div className="page" dir="rtl">
      <audio id="loveAudio" loop preload="auto">
        <source src="/love.mp3" type="audio/mpeg" />
      </audio>

      <div className="bg-orb orb-1"></div>
      <div className="bg-orb orb-2"></div>
      <div className="bg-orb orb-3"></div>

      <div className="floating-hearts" aria-hidden="true">
        <span>✦</span>
        <span>❀</span>
        <span>✿</span>
        <span>✨</span>
        <span>❀</span>
        <span>✦</span>
        <span>✿</span>
        <span>✨</span>
      </div>

      <main className="container">
        <section className="opening-note glass">
          <span className="opening-note-badge">🤍 أول ما تفتحي</span>
          <h2>أهلًا يا رنين...</h2>
          <p>
            قبل أي حاجة، حبيت يكون أول إحساس يوصلك هنا هو الهدوء...
            لأني ما عملتش المكان ده عشان أعاتبك،
            ولا عشان أضغط عليكي،
            عملته بس عشان أقولك إنك لسه غالية جدًا،
            وإن في قلب نفسه يرجّع الود بينكم بشكل يريحك ويطمنك.
          </p>
        </section>

        <section className="hero-banner glass">
          <div className="hero-banner-text">
            <span className="small-badge">✨ رسالة صلح متكتبة من القلب</span>

            <h1>
              {content.heroName}
              <span>{content.heroSub}</span>
            </h1>

            <TypingText text={content.cuteText} className="typing-line" />
            <p>{content.heroText}</p>

            <div className="top-actions">
              <button className="btn btn-primary" onClick={toggleMusic}>
                {isPlaying ? "إيقاف الأغنية" : "تشغيل الأغنية"}
              </button>

              <button
                className="btn btn-secondary"
                onClick={() =>
                  document
                    .getElementById("counterSection")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                كمّلي للنهاية
              </button>
            </div>
          </div>

          <div className="hero-banner-image">
            <img src="/profile.jpg" alt={DISPLAY_NAME} />
            <div className="hero-banner-overlay"></div>
          </div>
        </section>

        <section className="stats-grid">
          <div className="stat-card glass">
            <strong>{counter.days}</strong>
            <span>يوم من تاريخنا المميز</span>
          </div>

          <div className="stat-card glass cute-counter-card">
            <div className="pulse-ring"></div>
            <strong>{counter.hours}</strong>
            <span>ساعة شوق</span>
          </div>

          <div className="stat-card glass">
            <strong>{age}</strong>
            <span>العمر</span>
          </div>

          <div className="stat-card glass">
            <strong>{memoryCards.length}</strong>
            <span>ذكرى</span>
          </div>
        </section>

        <section className="cute-facts-grid">
          {cuteFacts.map((item, index) => (
            <div className="cute-fact-card glass" key={index}>
              <h4>{item.title}</h4>
              <strong>{item.value}</strong>
            </div>
          ))}
        </section>

        <section className="full-cover-section glass">
          <div className="full-cover-image">
            <img src="/profile.jpg" alt={DISPLAY_NAME} />
            <div className="full-cover-overlay"></div>
          </div>

          <div className="full-cover-content">
            <div className="scene-pill">{content.meetTitle}</div>
            <div className="scene-date">{content.meetDate}</div>
            <h2>{content.heroName}</h2>
            <h3>{content.heroSub}</h3>
            <p>{content.heroText}</p>
          </div>
        </section>

        <section className="huge-counter-section glass" id="counterSection">
          <span className="small-badge">⏳ عداد الأيام</span>
          <h2>{content.timerTitle}</h2>
          <p>{content.timerText}</p>

          <div className="huge-counter-grid">
            <div className="huge-counter-box animated-counter">
              <strong>{counter.days}</strong>
              <span>يوم</span>
            </div>
            <div className="huge-counter-box animated-counter">
              <strong>{counter.hours}</strong>
              <span>ساعة</span>
            </div>
            <div className="huge-counter-box animated-counter">
              <strong>{counter.minutes}</strong>
              <span>دقيقة</span>
            </div>
            <div className="huge-counter-box animated-counter">
              <strong>{counter.seconds}</strong>
              <span>ثانية</span>
            </div>
          </div>

          <div className="music-mini-bar giant-music-bar">
            <div className="music-mini-left">
              <div className={`disc ${isPlaying ? "spin" : ""}`}>🎵</div>
              <div>
                <strong>أغنيتنا</strong>
                <small>هتشتغل لو المتصفح سمح</small>
              </div>
            </div>

            <button className="mini-play-btn" onClick={toggleMusic}>
              {isPlaying ? "Pause" : "Play"}
            </button>
          </div>
        </section>

        <section className="wide-message glass">
          <span className="small-badge">💌 كلام مهم</span>
          <h2>الكلام اللي كان لازم أوصلهولك</h2>
          <p>{content.longMessage}</p>
        </section>

        <section className="extra-love-section">
          {loveParagraphs.map((paragraph, index) => (
            <div className="extra-love-card glass" key={index}>
              <h3>رسالة {index + 1}</h3>
              <p>{paragraph}</p>
            </div>
          ))}
        </section>

        <section className="love-columns">
          <div className="love-column-card glass">
            <h3>حاجات مميزة فيكي</h3>
            <ul>
              {reasons.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="love-column-card glass">
            <h3>أنا لما بفتكرك</h3>
            <ul>
              <li>بهدى شوية</li>
              <li>بفتكر الأيام الحلوة</li>
              <li>بفتكر مكانتك عندي</li>
              <li>بشتاق لصوتك وكلامك</li>
              <li>بحس إن الصلح يستحق المحاولة</li>
              <li>وبتأكد إنك مش شخص عادي عندي أبدًا</li>
            </ul>
          </div>
        </section>

        <section className="timeline-section glass">
          <div className="section-head">
            <div>
              <h3>Timeline الحكاية</h3>
              <p>من 2020 لحد النهارده... حاجات كتير عدت، لكن مكانك فضل ثابت</p>
            </div>
          </div>

          <div className="timeline-list">
            {timelineItems.map((item, index) => (
              <div className="timeline-item" key={index}>
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <small>{item.date}</small>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="reels-section glass">
          <div className="section-head slider-head">
            <div>
              <h3>12 صورة... وكل واحدة وراها معنى</h3>
              <p>صور وتفاصيل معمولة عشان توصّل إحساس صلح حقيقي</p>
            </div>

            <div className="slider-buttons">
              <button
                className="slider-btn"
                onClick={() => {
                  const slider = document.getElementById("cardsSlider");
                  slider?.scrollBy({ left: 360, behavior: "smooth" });
                }}
              >
                ←
              </button>
              <button
                className="slider-btn"
                onClick={() => {
                  const slider = document.getElementById("cardsSlider");
                  slider?.scrollBy({ left: -360, behavior: "smooth" });
                }}
              >
                →
              </button>
            </div>
          </div>

          <div className="cards-slider" id="cardsSlider">
            {memoryCards.map((card, index) => (
              <button
                key={card.id}
                className="animated-text-card"
                onClick={() => setSelectedCard(card)}
                style={{ animationDelay: `${index * 0.06}s` }}
              >
                <div className="animated-card-image">
                  <img src={card.image} alt={card.title} />
                </div>

                <div className="animated-card-body">
                  <small>{card.date}</small>
                  <h4>{card.title}</h4>
                  <p>{card.text}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="big-quotes-section glass">
          <div className="quote-box">
            “أجمل الصلح هو الصلح اللي ييجي بعد فهم... وبعد حب حقيقي لسه عايش.”
          </div>
          <div className="quote-box">
            “بعض الناس زعلهم صعب... لأن مكانهم في القلب كبير جدًا.”
          </div>
          <div className="quote-box">
            “أنا لا أبحث عن كسب موقف... أنا أبحث عن راحة قلبك وعودة الود بيننا.”
          </div>
          <div className="quote-box">
            “ولو للصلح باب... فأنا واقف عليه بكل هدوء واحترام 🤍”
          </div>
        </section>

        <section className="gallery-grid-section glass">
          <div className="section-head">
            <div>
              <h3>جاليري {DISPLAY_NAME}</h3>
              <p>الصور بشكل أكبر وأوضح وأجمل</p>
            </div>
          </div>

          <div className="big-gallery-grid">
            {memoryCards.map((item) => (
              <button
                key={item.id}
                className="big-gallery-card"
                onClick={() => setSelectedCard(item)}
              >
                <img src={item.image} alt={item.title} />
                <div className="big-gallery-overlay">
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="extra-love-section">
          <div className="extra-love-card glass">
            <h3>اعتذار</h3>
            <p>
              أنا آسف على أي زعل وصلّك مني، وعلى أي لحظة ما كنتش فيها بالشكل اللي يريح قلبك.
            </p>
          </div>
          <div className="extra-love-card glass">
            <h3>نية صلح</h3>
            <p>
              نيتي من الصفحة دي مش الكلام الحلو وبس... نيتي إنك تحسي إن في حد بجد نفسه يصلّح.
            </p>
          </div>
          <div className="extra-love-card glass">
            <h3>والقرار ليكي</h3>
            <p>
              أنا مقدّر مشاعرك جدًا، ومهما كان ردك فأنتِ ليكي عندي كل التقدير والاحترام.
            </p>
          </div>
        </section>

        <section className="final-cute-section glass">
          <span className="small-badge">🤍 كلمة أخيرة</span>
          <h2>وفي الآخر…</h2>
          <p>{content.finalText}</p>

          <div className="final-promise">
            <p>
              يا رنين...
              أنا مش بطلب المستحيل،
              أنا بس بطلب فرصة صغيرة للكلام،
              فرصة نهدى فيها،
              ونفهم بعض،
              ونسيب الزعل برا،
              ونشوف هل لسه في مساحة للود؟
              لأن الحقيقة إن من 2020 لحد دلوقتي،
              مكانك ما كانش عابر أبدًا.
            </p>
          </div>
        </section>

        <button
          className="back-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          ↑
        </button>
      </main>

      {selectedCard && (
        <div className="modal" onClick={() => setSelectedCard(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedCard(null)}>
              ×
            </button>

            <div className="modal-image">
              <img src={selectedCard.image} alt={selectedCard.title} />
            </div>

            <div className="modal-content">
              <span className="modal-chip">💌 ذكرى مختارة</span>
              <small>{selectedCard.date || "ذكرى جميلة"}</small>
              <h3>{selectedCard.title}</h3>
              <p>{selectedCard.text}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}