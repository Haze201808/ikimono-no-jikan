/* デボン紀の章。
 * 書き方は docs/adding-a-chapter.md を参照。
 * certainty は次の4つ:
 *   established … 研究者のあいだでほぼ合意がある
 *   likely      … 有力だが異論もある
 *   debated     … まだ決着していない
 *   guess       … このページの作り手の推測・想像
 * 年代は「何百万年前(Ma)」。化石の年代には数百万年ていどの幅があるので、場面の ma は目安である。 */
'use strict';
IKIMONO.registerChapter({
  id: 'devonian',
  title: '魚の時代',
  theme: '#CB8C37',
  intro: '顎をもつ魚が海と川で大きく広がり、陸には初めての森ができた。終わりには魚のなかまから脚をもつ動物が現れ、二度の大きな危機が海を襲う。',
  scenes: [
    {
      id: 'start',
      title: '浅い海が広がる世界',
      ma: 419.62,
      image: 'assets/devonian/overview.svg',
      lead: 'デボン紀は約4億1962万年前から約3億5886万年前まで、およそ6000万年つづいた。',
      points: [
        { certainty: 'established', text: '名前はイギリス南西部のデヴォン州に由来する。この地の地層の研究からこの時代が区切られた。' },
        { certainty: 'established', text: '陸地は大きく二つにまとまっていた。赤道付近のユーラメリカ大陸と、南半球に広がる大きなゴンドワナ大陸である。' },
        { certainty: 'likely', text: '全体に暖かく、海面が高く、大陸の縁には浅い海が広く広がっていたと考えられている。' },
        { certainty: 'established', text: '「魚の時代」と呼ばれるのは、顎をもつ魚が大きく多様になったためである。鎧のような骨の板をもつ板皮類、サメのなかま、肉の厚いひれをもつ肉鰭類などが同時に栄えた。' }
      ],
      sources: [
        { label: 'ICS 国際年代層序表 2024/12版(PDF)', url: 'https://stratigraphy.org/ICSchart/ChronostratChart2024-12.pdf' }
      ]
    },
    {
      id: 'ammonoids',
      title: '巻いた殻の登場',
      ma: 410,
      image: 'assets/devonian/ammonoid.svg',
      lead: '恐竜の時代まで海で栄えるアンモナイトのなかまは、デボン紀の前半に現れた。',
      points: [
        { certainty: 'established', text: '最古のアンモナイト類は前期デボン紀の終わりごろ(約4億1000万〜4億800万年前)の地層から見つかる。' },
        { certainty: 'likely', text: 'まっすぐな殻をもつ頭足類(バクトリテス類)から生まれたと広く考えられている。殻がまっすぐ→曲がる→ゆるく巻く→きつく巻く、と移り変わる化石が見つかっている。' },
        { certainty: 'established', text: '海底には三葉虫もまだ多くいた。サンゴや層孔虫(海綿のなかま)がつくる礁も大きく広がっていた。' },
        { certainty: 'guess', text: '殻がきつく巻くと、泳ぐときに体が安定しやすかったのかもしれない。これはこのページの推測で、確かめた研究を挙げてはいない。' }
      ],
      sources: [
        { label: 'Wikipedia: Ammonoidea(英語)', url: 'https://en.wikipedia.org/wiki/Ammonoidea' }
      ]
    },
    {
      id: 'forest',
      title: '初めての森',
      ma: 390,
      image: 'assets/devonian/forest.svg',
      lead: 'デボン紀の半ば、陸に「木」が立ち並ぶ森が初めて現れた。',
      points: [
        { certainty: 'established', text: 'イギリス・サマセットの海岸の崖で、約3億9000万年前の森の跡が見つかった(2024年発表)。いまのところ化石として知られる最古の森である。' },
        { certainty: 'established', text: 'その森をつくっていたカラモフィトンは、細い幹の先に枝の束がつく、木生シダに似た姿の植物で、葉の広い現代の木とはかなり違う。' },
        { certainty: 'established', text: 'アメリカ・ニューヨーク州カイロでは約3億8600万年前の森の跡が見つかっている(2019年発表)。ここのアーケオプテリスは、現代の木に近い太い幹と、広く張った根をもっていた。' },
        { certainty: 'likely', text: '根が岩を砕いて土をつくり、森が大気の二酸化炭素を吸い取ったことで、地球の環境が大きく変わったと考えられている。' },
        { certainty: 'debated', text: '森の広がりが、川から海へ流れ込む養分を増やし、後の海の大量絶滅の一因になったという説がある。まだ決着していない。' }
      ],
      sources: [
        { label: 'ロンドン自然史博物館のニュース(2024)', url: 'https://nhm.ac.uk/discover/news/2024/march/earliest-fossilised-forest-discovered-in-somerset.html' },
        { label: 'カーディフ大学のニュース(2019)', url: 'https://cardiff.ac.uk/news/view/1739669-scientists-uncover-worlds-oldest-forest' }
      ]
    },
    {
      id: 'tiktaalik',
      title: 'ひれの中の腕の骨',
      ma: 375,
      image: 'assets/devonian/tiktaalik.svg',
      lead: '魚と、脚をもつ動物(四肢動物)の中間のような特徴をもつティクターリクが、浅い川や沼にいた。',
      points: [
        { certainty: 'established', text: '2004年、カナダ北極圏のエルズミーア島で見つかり、2006年に発表された。年代は約3億7500万年前とされる。' },
        { certainty: 'established', text: '体長は1.25〜2.75mと推定される。頭は平たく、魚には珍しく首があり、頭を胴と別に動かせた。' },
        { certainty: 'established', text: '胸びれの中には、私たちの腕の上腕骨・橈骨・尺骨にあたる骨と、手首のような骨があった。' },
        { certainty: 'likely', text: 'えらだけでなく、原始的な肺でも呼吸していたと考えられている。頭の上の穴(呼吸孔)がその手がかりとされる。' },
        { certainty: 'likely', text: 'ティクターリクそのものが私たちの祖先というより、祖先に近い親戚と考えるのがふつうである。' },
        { certainty: 'debated', text: 'ポーランドのザヘウミエでは、これより古い約3億9500万年前の足跡のような跡が見つかっている(2010年発表)。四肢動物の足跡なら、脚をもつ動物はティクターリクより前に現れていたことになる。別の生き物の跡だという反論もある。' }
      ],
      sources: [
        { label: 'Wikipedia: Tiktaalik(英語)', url: 'https://en.wikipedia.org/wiki/Tiktaalik' },
        { label: 'シカゴ大学のニュース(後ろびれの研究)', url: 'https://news.uchicago.edu/story/discovery-new-fossils-reveals-key-link-evolution-hind-limbs' }
      ]
    },
    {
      id: 'kellwasser',
      title: '一度目の危機',
      ma: 372,
      image: 'assets/devonian/kellwasser.svg',
      lead: '約3億7200万年前、海の生き物が大きく減る出来事が起きた。ケルワッサー事変と呼ばれる。',
      points: [
        { certainty: 'established', text: '後期デボン紀の中の、フラスヌ期とファメヌ期の境目で起きた。後期デボン紀の大量絶滅は地球の歴史の「五大絶滅」の一つに数えられ、この出来事はその中心である。' },
        { certainty: 'established', text: 'とくに大きな打撃を受けたのは、礁をつくるサンゴや層孔虫である。巨大な礁はこのあと長いあいだ元に戻らなかった。' },
        { certainty: 'debated', text: '海の種のおよそ4割が消えたという推定があるが、化石の見つかり方に偏りがあり、規模には議論がある。' },
        { certainty: 'debated', text: '原因は決着していない。海の酸素不足、海面の上下、寒冷化、大規模な火山活動などが候補に挙がっている。' }
      ],
      sources: [
        { label: 'Wikipedia: Late Devonian mass extinction(英語)', url: 'https://en.wikipedia.org/wiki/Late_Devonian_mass_extinction' }
      ]
    },
    {
      id: 'acanthostega',
      title: '脚は水の中で生まれた?',
      ma: 365,
      image: 'assets/devonian/acanthostega.svg',
      lead: 'アカントステガは脚をもっていたが、暮らしの大半は水の中だったと考えられている。',
      points: [
        { certainty: 'established', text: '約3億6500万年前、いまのグリーンランド東部にいた。体長は約60cm。重要な化石は1987年にジェニファー・クラックらが見つけた。' },
        { certainty: 'established', text: '前脚の指は8本あった。いまの陸の脊椎動物は指5本が基本だが、初期の四肢動物では指の数がまちまちだった。' },
        { certainty: 'likely', text: '脚は体を陸で支えるには弱く、えらや尾びれも残っていた。そのため、脚は陸に上がるためではなく、水の中で先に生まれたという考えが有力である。' },
        { certainty: 'established', text: '同じころ同じ地域にいたイクチオステガは、より頑丈な脚をもっていた。' }
      ],
      sources: [
        { label: 'Wikipedia: Acanthostega(英語)', url: 'https://en.wikipedia.org/wiki/Acanthostega' }
      ]
    },
    {
      id: 'predators',
      title: '鎧の魚と初期のサメ',
      ma: 360,
      image: 'assets/devonian/dunkleosteus.svg',
      lead: 'デボン紀の終わりの海には、頭を骨の板で覆った大型の捕食者ダンクルオステウスがいた。',
      points: [
        { certainty: 'established', text: 'ダンクルオステウスは板皮類という、デボン紀に栄えた鎧の魚のなかまである。化石はアメリカ・オハイオ州のクリーブランド頁岩などから見つかる。' },
        { certainty: 'established', text: '歯はなく、顎の骨そのものが刃のように鋭くなっていた。' },
        { certainty: 'likely', text: '体長は長く6〜10mとされてきたが、2023年の研究で約3.4〜4mに見直された。見つかるのは骨の板に覆われた頭と胸がほとんどで、体の後ろの形は推定である。' },
        { certainty: 'established', text: '同じ地層からは、軟骨魚類のクラドセラケも見つかる。体長は最大で約2m。筋肉や腎臓のあとまで残るほど保存のよい化石がある。' },
        { certainty: 'likely', text: 'クラドセラケは「最古のサメ」と呼ばれることがあるが、いまのサメの直接の祖先ではなく、軟骨魚類の初期の枝の一つと考えられている。' }
      ],
      sources: [
        { label: 'ScienceDaily: ダンクルオステウスの大きさの見直し(2023)', url: 'https://sciencedaily.com/releases/2023/03/230301141116.htm' },
        { label: 'Wikipedia: Cladoselache(英語)', url: 'https://en.wikipedia.org/wiki/Cladoselache' }
      ]
    },
    {
      id: 'hangenberg',
      title: '二度目の危機と、次の時代へ',
      ma: 358.9,
      image: 'assets/devonian/hangenberg.svg',
      lead: 'デボン紀の最後、約3億5890万年前にも海の生き物が大きく減った。ハンゲンベルク事変と呼ばれる。',
      points: [
        { certainty: 'established', text: '各地の地層に、酸素の乏しい海でたまった黒い頁岩(ハンゲンベルク頁岩)が残っている。' },
        { certainty: 'likely', text: '一度目の危機を生き延びた板皮類も、このころまでにすべて姿を消したとされる。鎧の魚の時代はここで終わる。' },
        { certainty: 'established', text: '三葉虫はデボン紀の終わりまでに大きく減り、生き残ったのはごく一部のなかまだけだった。' },
        { certainty: 'debated', text: 'この直後の約1500万年ぶん、陸の脊椎動物の化石がとても少ない(「ローマーの空白」と呼ばれる)。本当に数が少なかったのか、化石が残りにくかっただけなのかは議論がある。' },
        { certainty: 'established', text: '次の石炭紀には、陸に大きな湿地の森が広がる。(石炭紀の章は準備中)' }
      ],
      sources: [
        { label: 'Wikipedia: Late Devonian mass extinction(英語)', url: 'https://en.wikipedia.org/wiki/Late_Devonian_mass_extinction' }
      ]
    }
  ]
});
