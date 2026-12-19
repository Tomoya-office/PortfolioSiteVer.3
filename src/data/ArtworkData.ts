export type ArtworkPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ArtworkCategory = {
  id: string;
  label: string;
  icon: string;
  alt: string;
  photos: ArtworkPhoto[];
};

export type Artwork = {
  id: number;
  title: string;

  mainImage: string;
  mainImageAlt: string;

  concept: string[];
  target: string[];
  design: string[];
  position: string;
  works: string[];
  tool: string[];
  episode: string[];

  categories: ArtworkCategory[];
};

const ArtworkData: Artwork[] = [
  {
    id: 1,
    title: "ケーキショップのECサイト",
    mainImage: "/ArtWorksPhotos/ECsiteTop.svg",
    mainImageAlt: "ECサイトのトップページ",

    concept: ["飛び切り明るくポップなデザインのECサイト"],
    target: ["若い女性20～30代"],

    design: [
      "ターゲットが若い女性なので自分の持てる手札全てを使い",
      "明るく可愛らしいサイトを作りました。",
      "サイト全体の統一感だけでなく、LPとのデザインも意識して",
      "作りました。",
    ],

    position: "PL・PG・デザイン",

    works: [
      "・企画書、設計書周りの制作",
      "・環境構築",
      "・サイトのデザイン作成",
      "・各メンバーへのタスク振りとタスク管理",
      "・コミットされたもののコードレビュー、修正アドバイス",
      "・実装「ログイン画面」「購入画面」",
    ],

    tool: [
      "HTML, CSS, JavaScript, PHP",
      "Next.js, Laravel, Git, Slack, Line",
    ],

    episode: [
      "前回のLP制作に続き、私が所属している会社で融資を募って",
      "大人数で制作するサイト制作でした。",
      "普段配属先でできないことを行うのが本プロジェクトの目的で、",
      "PL経験のない私も含めて慣れないことだらけでした。",
      "現在もまだ制作途中で画面側は大体完成したのでバックエンドとの",
      "連携作業を行っています。ログイン画面は完成し、購入画面の連携",
      "がこれからになります。",
      "制作の上で苦労したのはやはりこの連携になります。",
      "現場先ではNext.jsを使ったことがあっても連携は数えるほどしか経験",
      "がなかったので試行錯誤し実装に取り組んでいきました。",
    ],

    categories: [
      {
        id: "login",
        label: "ログイン",
        icon: "/ArtWorksPhotos/Icons/LoginIcon.svg",
        alt: "ログインアイコン",
        photos: [
          {
            src: "/ArtWorksPhotos/FullPage/ECSite/Login.svg",
            alt: "ログイン画面",
            width: 1440,
            height: 2500,
          },
        ],
      },
      {
        id: "cart",
        label: "カート",
        icon: "/ArtWorksPhotos/Icons/CartIcon.svg",
        alt: "カートアイコン",
        photos: [
          {
            src: "/ArtWorksPhotos/FullPage/ECSite/Purchase.svg",
            alt: "カート画面",
            width: 1440,
            height: 2500,
          },
        ],
      },
      {
        id: "home",
        label: "ホーム",
        icon: "/ArtWorksPhotos/Icons/HomeIcon.svg",
        alt: "ホームアイコン",
        photos: [
          {
            src: "/ArtWorksPhotos/FullPage/ECSite/ECsiteFull.svg",
            alt: "ECサイトのホーム画面",
            width: 1440,
            height: 2500,
          },
        ],
      },
      {
        id: "registration",
        label: "会員登録",
        icon: "/ArtWorksPhotos/Icons/RegistrationIcon.svg",
        alt: "会員登録アイコン",
        photos: [
          {
            src: "/ArtWorksPhotos/FullPage/ECSite/Registration1.svg",
            alt: "会員登録画面",
            width: 1440,
            height: 2500,
          },
        ],
      },
      {
        id: "management",
        label: "管理画面",
        icon: "/ArtWorksPhotos/Icons/managementIcon.svg",
        alt: "管理画面アイコン",
        photos: [
          {
            src: "/ArtWorksPhotos/FullPage/ECSite/Dashboard.svg",
            alt: "管理画面",
            width: 1440,
            height: 2500,
          },
        ],
      },
    ],
  },



  {
    id: 2,
    title: "ケーキショップのLPサイト",
    mainImage: "/ArtWorksPhotos/LPsiteTop.svg",
    mainImageAlt: "LPサイトのトップページ",

    concept: ["飛び切り明るくポップなデザインのLPサイト"],
    target: ["若い女性20～30代"],

    design: [
      "ECサイトと並行して作っているサイトです。",
      "ECサイトとデザインが統一感が出るよう近いデザインにしました。",
      "同じく赤を基調に店のケーキの雰囲気をわかっていただけるよう目指しました。",
    ],

    position: "PL・PG・デザイン",

    works: [
      "・企画書、設計書周りの制作",
      "・環境構築",
      "・サイトのデザイン作成",
      "・各メンバーへのタスク振りとタスク管理",
      "・コミットされたもののコードレビュー、修正アドバイス",
      "・レスポンシブ対応"
    ],

    tool: [
      "使用言語： HTML, CSS, JavaScript",
      "使用ツール: Next.js, Git, Slack, LINE",
      "AIツール: claude, chatgpt",
    ],

    episode: [
      "こちらのサイトも私が所属している会社で融資を募って",
      "現在制作をしております。",
      "企画書をクライアント・制作者側観点の2役で考えながら制作していきました。",
      "デジタルハリウッドスクールに通っていた時の経験を基にこんなクライアントだったら",
      "こんな要望をしてくるのではないだろうかなどターゲット層も考えて取り組みました。",
      "デザインに関しては今まで自然調の似たようなデザインが多かったので自分の殻を破る",
      "というような気持ちでこのサイトを作り上げました。",
    ],

    categories: [
      {
        id: "PC",
        label: "パソコン",
        icon: "/ArtWorksPhotos/Icons/PC.svg",
        alt: "PCアイコン",
        photos: [
          {
            src: "/ArtWorksPhotos/FullPage/LPSite/LPSitePC.svg",
            alt: "LPサイトのPC画面",
            width: 1440,
            height: 2500,
          },
        ],
      },
      {
        id: "Mobile",
        label: "モバイル",
        icon: "/ArtWorksPhotos/Icons/MB.svg",
        alt: "Mobileアイコン",
        photos: [
          {
            src: "/ArtWorksPhotos/FullPage/LPSite/LPSiteMB.svg",
            alt: "LPサイトのMobile画面",
            width: 1440,
            height: 2500,
          },
        ],
      },
    ],


  },

  {
    id: 3,
    title: "デジハリの卒業制作",
    mainImage: "/ArtWorksPhotos/GraduationWorkPC.svg",
    mainImageAlt: "デジハリの卒業制作",

    concept: [
      "和風デザイン",
      "学生のための修学旅行ページ",
      "学びと訪れる場所をいっぺんに調べられるオリジナルサイト",
    ],
    target: ["東京を訪れた地方の修学旅行生"],

    design: [
      "今回ターゲットは学生なので文章ばかりのものでは見飽きてしまうので写真を多く使ったサイトとしました。",
      "自分が修学旅行生だった時を思い出しその時の自分だったらどんなサイト",
      "だったら目につくだろうという事を考えながらデザインしていきました。",
      "学生は授業での調べ学習時間は限られているので、一つ一つの文章が長くなりすぎないようにし",
      "一つの事に特化したサイトではなく、一度で色々なものを知れる学びのサイトを目指しました。",
    ],

    position: "PG・デザイン",

    works: [
      "・企画書、設計書周りの制作",
      "・サイトのデザイン作成",
      "・すべてのページの実装",
      "・現地への取材、写真撮影、使用許可",
    ],

    tool: [
      "使用言語： HTML, CSS, JavaScript, jQuery",
      "使用ツール: Slack",
      "AIツール: インターネットなどは使用しましたがAIツールはなし",
    ],

    episode: [
      "デジタルハリウッドスクールに通っていた時の卒業制作です。",
      "この卒業制作はクライアントなしの新規オリジナルサイトです。",
      "その為文章はすべて自分で考え写真は全部現地に行き撮影しました。",
      "食事やスイーツのページもありますが、日に食べれる量は限界があるので",
      "2～3日かけて取材許可を貰いながら作った為デザインを形にするのに時間がかかりました。",
      "恐らく自分で作りたいサイトは最初で最後になると思い、",
      "沢山苦労をして自分の思うサイトを作り上げることが出来ました。",
      "撮影、現地の図書館で文献を漁って文章作成など他の方はクライアントに任せる部分を",
      "拘り自分で行ったので、時間が締め切りギリギリになってしまいました。",
      "ですが、デザイン・マークアップ言語の勉強を開始して半年で自分が描けられるものが出来たと思います。",
      "もし、時間が出来てリプレイスの機会が得られるならば今度は観光協会に相談しておすすめのスポット",
      "を聞き、リサーチを独自ではなくプロの方の力を借りて行っていきたいです。",
    ],

    categories: [
      {
        id: "Sweets",
        label: "スイーツ",
        icon: "/ArtWorksPhotos/Icons/SweetsIcon.svg",
        alt: "Sweetsアイコン",
        photos: [
          {
            src: "/ArtWorksPhotos/FullPage/GraduationProject/Sweets.png",
            alt: "Sweets特集画面",
            width: 1440,
            height: 2500,
          },
        ],
      },
      {
        id: "Lunch",
        label: "ランチ",
        icon: "/ArtWorksPhotos/Icons/LunchIcon.svg",
        alt: "Lunchアイコン",
        photos: [
          {
            src: "/ArtWorksPhotos/FullPage/GraduationProject/Lunch.png",
            alt: "Lunch特集画面",
            width: 1440,
            height: 2500,
          },
        ],
      },
      {
        id: "Home",
        label: "ホーム",
        icon: "/ArtWorksPhotos/Icons/HomeIcon.svg",
        alt: "Homeアイコン",
        photos: [
          {
            src: "/ArtWorksPhotos/FullPage/GraduationProject/GraduationProjectPC.jpg",
            alt: "Homeのデザイン",
            width: 1440,
            height: 2500,
          },
        ],
      },

      {
        id: "Study",
        label: "ホーム",
        icon: "/ArtWorksPhotos/Icons/StudyIcon.svg",
        alt: "勉強アイコン",
        photos: [
          {
            src: "/ArtWorksPhotos/FullPage/GraduationProject/History.png",
            alt: "歴史ページのデザイン",
            width: 1440,
            height: 2500,
          },
        ],
      },

      {
        id: "Camera",
        label: "カメラ",
        icon: "/ArtWorksPhotos/Icons/CameraIcon.svg",
        alt: "カメラアイコン",
        photos: [
          {
            src: "/ArtWorksPhotos/FullPage/GraduationProject/PhotoSpot.png",
            alt: "フォトスポットのページデザイン",
            width: 1440,
            height: 2500,
          },
        ],
      },
    ],
  },

  {
    id: 4,
    title: "マイナビのLPサイト",
    mainImage: "/ArtWorksPhotos/MyNaviPC.png",
    mainImageAlt: "マイナビのLPサイト",

    concept: [
      "自然調で優しさと清潔さをデザイン",
      "マイナビ転職情報事業部の求人を目的としているサイト。"
    ],
    target: [
      "30代女性",
      "・事務職へのキャリアチェンジをしたい人",
      "・サポートが充実している会社で仕事がしたい人",
      "・在宅ワークも織り交ぜながら働きたい人",
      "・もくもく仕事をしたい人など"
    ],
    design: [
      "こちらのサイトがデジハリ超実践クラスにて私が初めて依頼を頂き作った作品になります。",
      "マイナビは転職サイト・新卒サイトなど様々ありますがそれぞれサイトのイメージカラーが決まっており、",
      "今回は転職情報事業部のサイトなので自然調のサイトをデザインしてほしいという内容でした。",
      "トップページに空を見上げる女性の写真を使うことで明るい未来をイメージとし、",
      "流体シェイプで写真を型取り優しい印象にしています。",

      "私が新卒の会社探しの時、会社のイメージや働いている人の様子・言葉などを見てから",
      "事業内容を見ていました。なので、実際に働くスタッフの声やオフィスの様子を",
      "一番目立つようにしました。色のイメージ・視線の 流れ・モバイルページとの統一性など",
      "色々なことを意識して作り非常に勉強になりました。"
    ],

    position: "PL・PG・デザイン",

    works: [
      "・企画書、設計書周りの制作",
      "・クライアントとのやり取り",
      "・サイトのデザイン作成",
      "・LPの実装",
    ],

    tool: [
      "使用言語： HTML, CSS, jQuery",
      "使用ツール: Slack",
      "AIツール: インターネットなどは使用しましたがAIツールはなし",
    ],

    episode: [
      "まず、予想外のアクシデントという意味で大変だったのはヒアリング当日にコロナウィルスに",
      "かかってしまった為、自分が聞きたかった質問を聞けなかったことと、",
      "一週間立っていることもままならない状態だった為、予定が大きく遅れてしまいました。",
      "技術面では「よくある質問」で本当はアコーディオンにする予定でしたが、",
      "まだ技術的にJavascriptを導入することが出来なかった為このようなデザインになりました。",
      "ですが今回の反省を活かして卒業課題では自動スライドなどを導入することができました。"
    ],

    categories: [
      {
        id: "PC",
        label: "パソコン",
        icon: "/ArtWorksPhotos/Icons/PC.svg",
        alt: "PCアイコン",
        photos: [
          {
            src: "/ArtWorksPhotos/FullPage/MyNavi/MyNaviPC.jpg",
            alt: "マイナビサイトのPC画面",
            width: 1440,
            height: 2500,
          },
        ],
      },
      {
        id: "Mobile",
        label: "モバイル",
        icon: "/ArtWorksPhotos/Icons/MB.svg",
        alt: "Mobileアイコン",
        photos: [
          {
            src: "/ArtWorksPhotos/FullPage/MyNavi/MynaviMB.jpg",
            alt: "マイナビサイトのMobile画面",
            width: 1440,
            height: 2500,
          },
        ],
      },
    ],
  },


  {
    id: 5,
    title: "旧・プロフィールサイト",
    mainImage: "/ArtWorksPhotos/OldProfileTop.svg",
    mainImageAlt: "旧・プロフィールサイト",

    concept: [
      "海をテーマにしたデザイン",
      "明るい青天のようなポートフォリオ"
    ],
    target: [
      "ポートフォリオサイトなので、ターゲットは面接官",
      "装飾は最低限とし、作品よりも目立たないよう",
      "Javascriptによるスライドモーションなどで変化をもたらす。",
    ],
    design: [
      "サイトは自分のイメージカラーである青とサイトを訪れた人に",
      "安心感を与えることを意識してデザインしました。",
      "しかし、ポートフォリオサイトなので、フォントで引き締めて",
      "堅実性も感じさせる様なサイトを目指しました。",
      "我が家は毎年夏に海へ行っているので海の写真が多かったこともあり",
      "今回は海をテーマとしたサイトにしました。",
    ],

    position: "PL・PG・デザイン",

    works: [
      "・企画書、設計書周りの制作",
      "・サイトのデザイン作成",
      "・全ページの実装",
    ],

    tool: [
      "使用言語： HTML, CSS, JavaScript, jQuery",
      "使用ツール: Slack",
      "AIツール: インターネットなどは使用しましたがAIツールはなし",
    ],

    episode: [
      "今回のクライアントはある意味私自身な為、",
      "自分の中で納得するまでしっかりと纏めサイト制作に挑みました。",
      "卒業課題で苦戦したスライドモーションやナビゲーションメニューも",
      "入れることを想定してデザインしました。サイト自体はデザイン含めて",
      "一ヶ月もしない内に完成したのですが、Javascriptを読み込ませうまく動作",
      "しなかったり、文字が潰れたりなどして、一からそのプログラムを見直したりし",
      "改めて動きのあるサイトを作る難しさを知りました。"
    ],

    categories: [
      {
        id: "HOME",
        label: "ホーム",
        icon: "/ArtWorksPhotos/Icons/HomeIcon.svg",
        alt: "ホームアイコン",
        photos: [
          {
            src: "/ArtWorksPhotos/FullPage/OldPortfolio/PortfolioOldPC.png",
            alt: "マイナビサイトのPC画面",
            width: 1440,
            height: 2500,
          },
        ],
      },
      {
        id: "Mobile",
        label: "モバイル",
        icon: "/ArtWorksPhotos/Icons/MB.svg",
        alt: "Mobileアイコン",
        photos: [
          {
            src: "/ArtWorksPhotos/FullPage/OldPortfolio/PortfolioOldMB.png",
            alt: "マイナビサイトのMobile画面",
            width: 1440,
            height: 2500,
          },
        ],
      },
    ],
  },


];

export default ArtworkData; 