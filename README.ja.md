<a id="top"></a>

<div align="center">

[![Español](https://img.shields.io/badge/🇲🇽_Español-leer-f4f1ea?style=for-the-badge&labelColor=0a0a0b)](README.md)
[![English](https://img.shields.io/badge/🇺🇸_English-read-f4f1ea?style=for-the-badge&labelColor=0a0a0b)](README.en.md)
[![日本語](https://img.shields.io/badge/🇯🇵_日本語-表示中-D3FF02?style=for-the-badge&labelColor=0a0a0b)](README.ja.md)

<img src="docs/readme/hero-ja.svg" alt="skills-onii：骨格から皮膚まで" width="100%">

<br>

[![サイト](https://img.shields.io/badge/解剖したサイト-14-D3FF02?style=flat-square&labelColor=111)](#galeria)
[![行数](https://img.shields.io/badge/分析の行数-23k-F9B639?style=flat-square&labelColor=111)](analisis/README.md)
[![キャプチャ](https://img.shields.io/badge/キャプチャ-3.4k-FDACE7?style=flat-square&labelColor=111)](#como-se-hizo)
[![シェーダー](https://img.shields.io/badge/取得シェーダー-445-48439B?style=flat-square&labelColor=111)](sintesis/webgl-3d-y-shaders.md)
[![パターン](https://img.shields.io/badge/パターン-176-21CEF9?style=flat-square&labelColor=111)](sintesis/patrones.md)
[![スキル](https://img.shields.io/badge/スキル-フェーズ0完成-00C77F?style=flat-square&labelColor=111)](skills/README.md)

[![Claude Code](https://img.shields.io/badge/Claude_Code-skills-D97757?style=flat-square&logo=anthropic&logoColor=white&labelColor=111)](https://docs.claude.com/en/docs/claude-code)
[![Playwright](https://img.shields.io/badge/Playwright-capture-2EAD33?style=flat-square&logo=playwright&logoColor=white&labelColor=111)](https://playwright.dev)
[![GSAP](https://img.shields.io/badge/GSAP-motion-0AE448?style=flat-square&logo=greensock&logoColor=white&labelColor=111)](https://gsap.com)
[![three.js](https://img.shields.io/badge/three.js-WebGL-ffffff?style=flat-square&logo=threedotjs&logoColor=white&labelColor=111)](https://threejs.org)
[![Lenis](https://img.shields.io/badge/Lenis-scroll-ff98a2?style=flat-square&labelColor=111)](https://lenis.darkroom.engineering)

### Awwwards級の14サイトを「骨格から皮膚まで」解剖し、エージェントに同じレベルのデザインを教える。

**レイアウト・タイポグラフィ・カラー・ボタン・ホバー・スクロール・プリローダー・トランジション・WebGL・シェーダー・サウンド・モバイル**<br>
すべて実ブラウザでセクションごとに計測し、**Claude Code のスキル**に落とし込みました。

</div>

> [!NOTE]
> 各分析ドキュメントはスペイン語で書かれています。この README は日本語の入口です。表・数値・コード・HEX はどの言語でも同じように読めます。

---

## 📑 目次

- [✨ これは何か](#que-es)
- [🖼️ ギャラリー](#galeria)
- [🎬 モーション](#motion)
- [🧭 4つのカテゴリー](#categorias)
- [🎨 実測カラーパレット](#paletas)
- [🔥 誰も教えてくれない発見](#hallazgos)
- [🧬 分析ドキュメントの構成](#anatomia)
- [🧩 スキル](#skills)
- [⚡ インストール](#instalacion)
- [🛠️ 制作方法](#como-se-hizo)
- [🗂️ リポジトリ構成](#estructura)
- [🙏 クレジットと注意事項](#creditos)

---

<a id="que-es"></a>

## ✨ これは何か

受賞歴のある、あるいはカルト的人気のあるサイトを14本選び（クリエイティブスタジオ、製品ローンチ、WebGL実験、ポートフォリオ）、時計のように分解しました。「インスピレーション集」ではなく、**実際の値**です。HEX、`cubic-bezier`、各ホバーの所要時間、Lenis の `lerp`、各シェーダーの uniform、412px と 1920px でのタイプスケール、そしてスクロールしたときに正確に何が起きるか。

<table>
<tr>
<td align="center" width="25%"><h1>14</h1>解剖したサイト</td>
<td align="center" width="25%"><h1>18</h1>分析ごとのセクション</td>
<td align="center" width="25%"><h1>6</h1>横断的な総括</td>
<td align="center" width="25%"><h1>4/20</h1>完成したスキル</td>
</tr>
</table>

> [!TIP]
> 急いでいるなら [**`sintesis/patrones.md`**](sintesis/patrones.md) から。プリローダー、リビール、カーソル、トランジション、シェーダーなど176のパターンを、最もよく見られるサイトと実装方法つきでまとめています。

---

<a id="galeria"></a>

## 🖼️ ギャラリー

サイトをクリックすると分析ドキュメントが開きます。

<table>
<tr>
<td width="50%" valign="top">
<a href="analisis/01-estudios-agencias/locomotive.md"><img src="docs/readme/sitios/locomotive.jpg" alt="Locomotive"></a>
<b>Locomotive</b> · <code>🏢 スタジオ</code> · ★★★★☆<br>
<sub>スイス・エディトリアル：12カラムのグリッド、ピクトグラム字形を含む巨大なコンデンスト・セリフ、シャッフルするテキスト。<i>Barba · Lenis · GSAP · three.js</i></sub>
</td>
<td width="50%" valign="top">
<a href="analisis/01-estudios-agencias/unseen.md"><img src="docs/readme/sitios/unseen.jpg" alt="Unseen Studio"></a>
<b>Unseen Studio</b> · <code>🏢 スタジオ</code> · ★★★★★<br>
<sub>水に浮かぶピンクのシュールな建築を WebGL で。フィルムグレインと色収差。<i>Highway · GSAP · three.js</i></sub>
</td>
</tr>
<tr>
<td valign="top">
<a href="analisis/01-estudios-agencias/utsubo.md"><img src="docs/readme/sitios/utsubo.jpg" alt="Utsubo"></a>
<b>Utsubo</b> · <code>🏢 スタジオ</code> · ★★★★★<br>
<sub>フォトリアルな3Dのチーター、仮想スクロールの物語、「長押しで操作」、シーンごとの音楽。<i>Astro · three.js WebGPU · Lenis · Taxi</i></sub>
</td>
<td valign="top">
<a href="analisis/01-estudios-agencias/shader.md"><img src="docs/readme/sitios/shader.jpg" alt="Shader"></a>
<b>Shader</b> · <code>🏢 スタジオ</code> · ★★★★★<br>
<sub>1984年のオフィス映画を WebGL で：BIOS/CRT の起動画面、ブルームのかかったセリフ、ブラウン管風ポストプロセス。<i>Next 16 · R3F · WebGPU</i></sub>
</td>
</tr>
<tr>
<td valign="top">
<a href="analisis/01-estudios-agencias/junni.md"><img src="docs/readme/sitios/junni.jpg" alt="Junni"></a>
<b>Junni</b> · <code>🏢 スタジオ</code> · ★★★★☆<br>
<sub>チャコール＋アシッドライム、6×6 のパタパタ（スプリットフラップ）、18vw のエコー見出し、3D の実績ドラム。<i>Astro · Swup · Lenis · GSAP</i></sub>
</td>
<td valign="top">
<a href="analisis/01-estudios-agencias/homunculus.md"><img src="docs/readme/sitios/homunculus.jpg" alt="Homunculus"></a>
<b>Homunculus</b> · <code>🏢 スタジオ</code> · ★★★★★<br>
<sub>視線で追いかけ、音声反応の波形で話すハイパーリアルなモノクロの顔。<i>three.js · Howler</i></sub>
</td>
</tr>
<tr>
<td valign="top">
<a href="analisis/02-producto-marca-campana/kokuyo.md"><img src="docs/readme/sitios/kokuyo.jpg" alt="KOKUYO"></a>
<b>KOKUYO</b> · <code>🏷️ ブランド</code> · ★★★☆☆<br>
<sub>文房具を UI に：54°の面取りカード、120ms のストップモーション、本物のアニメーション切替スイッチ。<i>Drupal · ES modules · OKLCH</i></sub>
</td>
<td valign="top">
<a href="analisis/02-producto-marca-campana/google-caps.md"><img src="docs/readme/sitios/google-caps.jpg" alt="Gboard 帽"></a>
<b>Gboard 帽バージョン（Google Japan）</b> · <code>🏷️ キャンペーン</code> · ★★☆☆☆<br>
<sub>大真面目に紹介されるジョーク製品：キーキャップ帽と、IME で打つように現れる見出し。<i>HTML · JS 10.5 KB</i></sub>
</td>
</tr>
<tr>
<td valign="top">
<a href="analisis/02-producto-marca-campana/oryzo.md"><img src="docs/readme/sitios/oryzo.jpg" alt="Oryzo"></a>
<b>Oryzo</b> · <code>🏷️ ローンチ</code> · ★★★★★<br>
<sub>コルクのコースターを AI 製品のキーノート風にローンチ。すべてがスクロールでスクラブされる。<i>Astro · 独自エンジン · three.js · スプラット</i></sub>
</td>
<td valign="top">
<a href="analisis/03-laboratorios-experiencias/p5aholic-experiments.md"><img src="docs/readme/sitios/p5aholic-experiments.jpg" alt="p5aholic"></a>
<b>p5aholic Experiments</b> · <code>🧪 ラボ</code> · ★★★★☆<br>
<sub>押し出し文字の3D風景の上に、超コンデンストな34タイトルが並ぶポスター型インデックス。<i>Nuxt · three.js · GSAP</i></sub>
</td>
</tr>
<tr>
<td valign="top">
<a href="analisis/03-laboratorios-experiencias/summer-afternoon.md"><img src="docs/readme/sitios/summer-afternoon.jpg" alt="Summer Afternoon"></a>
<b>Summer Afternoon</b> · <code>🧪 体験</code> · ★★★★★<br>
<sub>コージーな3Dゲーム：トゥーンと LUT で描く夏の午後、切り紙風 UI。<i>Svelte · three.js · GSAP</i></sub>
</td>
<td valign="top">
<a href="analisis/03-laboratorios-experiencias/sbs-storyline.md"><img src="docs/readme/sitios/sbs-storyline.jpg" alt="SBS Story Line"></a>
<b>SBS Story Line</b> · <code>🧪 ストーリー</code> · ★★★★★<br>
<sub>パンデミック期のボイスメモを、ドラッグで探索する紙の空間に。<i>React · react-three-fiber</i></sub>
</td>
</tr>
<tr>
<td valign="top">
<a href="analisis/04-portafolios-creativos/guillaumegouessan.md"><img src="docs/readme/sitios/guillaumegouessan.jpg" alt="Guillaume Gouessan"></a>
<b>Guillaume Gouessan</b> · <code>👤 ポートフォリオ</code> · ★★★★☆<br>
<sub>14px のコードバーがロゴ、プリローダー、見出し、ホバーを組み立てる。3D のデスクシーン。<i>Vanilla · GSAP · three.js</i></sub>
</td>
<td valign="top">
<a href="analisis/04-portafolios-creativos/taotajima.md"><img src="docs/readme/sitios/taotajima.jpg" alt="Tao Tajima"></a>
<b>Tao Tajima</b> · <code>👤 ポートフォリオ</code> · ★★★★☆<br>
<sub>全画面映像と大胆なトラッキングの Garamond。映像と文字を歪ませる WebGL トランジション。<i>TypeScript · three.js · GSAP</i></sub>
</td>
</tr>
</table>

<sub>★ = 各分析による再現難易度（1〜5）。</sub>

---

<a id="motion"></a>

## 🎬 モーション

分析中に実際にキャプチャしたフレームです。

<table>
<tr>
<td width="50%" align="center"><img src="docs/readme/gif/locomotive-intro.gif" alt="Locomotive intro"><br><b>Locomotive</b> · シャッフルするテキストのプリローダー → ヒーロー</td>
<td width="50%" align="center"><img src="docs/readme/gif/shader-boot.gif" alt="Shader boot"><br><b>Shader</b> · BIOS/CRT 起動 → 仮想スクロールの WebGL アプリ</td>
</tr>
<tr>
<td align="center"><img src="docs/readme/gif/oryzo-scroll.gif" alt="Oryzo scroll"><br><b>Oryzo</b> · スクロール駆動の3D製品（完全に逆再生可能）</td>
<td align="center"><img src="docs/readme/gif/utsubo-story.gif" alt="Utsubo"><br><b>Utsubo</b> · 入口ゲート → 章立ての3Dストーリー</td>
</tr>
<tr>
<td align="center"><img src="docs/readme/gif/junni-scroll.gif" alt="Junni"><br><b>Junni</b> · スプリットフラップ、カラーブラインド、エコー見出し</td>
<td align="center"><img src="docs/readme/gif/taotajima-works.gif" alt="Tao Tajima"><br><b>Tao Tajima</b> · 全画面の作品カルーセル</td>
</tr>
<tr>
<td colspan="2" align="center"><img src="docs/readme/gif/sbs-drag.gif" alt="SBS drag" width="60%"><br><b>SBS Story Line</b> · 「Drag to explore」：空間に浮かぶ証言と写真</td>
</tr>
</table>

---

<a id="categorias"></a>

## 🧭 4つのカテゴリー

サイトは**何のため・誰のためのサイトか**で分類しました。各カテゴリーには、ホームの典型構成、ビジュアルシステム、モーション、スタック、チェックリスト、アンチパターンをまとめた README（DNA）があります。

| | カテゴリー | 対象 | サイト |
|:--:|---|---|---|
| 🏢 | [**スタジオ・エージェンシー**](analisis/01-estudios-agencias/README.md) | 3D Web・ブランディング・体験を発注するブランドや代理店、そして採用候補者 | Locomotive · Unseen · Utsubo · Shader · Junni · Homunculus |
| 🏷️ | [**製品・ブランド・キャンペーン**](analisis/02-producto-marca-campana/README.md) | ブランドの一般層、顧客、投資家、メディア | KOKUYO · Gboard 帽 · Oryzo |
| 🧪 | [**ラボ・体験**](analisis/03-laboratorios-experiencias/README.md) | クリエイティブ開発者のコミュニティ、審査員、遊ぶ人 | p5aholic · Summer Afternoon · SBS Story Line |
| 👤 | [**クリエイターのポートフォリオ**](analisis/04-portafolios-creativos/README.md) | クリエイティブ開発者や映像監督を探す人 | Guillaume Gouessan · Tao Tajima |

---

<a id="paletas"></a>

## 🎨 実測カラーパレット

推測ではなく、CSS とキャプチャから抽出した色です。

<img src="docs/readme/paletas.svg" alt="14サイトのカラーパレット" width="100%">

---

<a id="hallazgos"></a>

## 🔥 誰も教えてくれない発見

<details open>
<summary><b>14サイトを計測してわかった10のこと</b></summary>

1. **複雑さを決めるのは評判ではなくコンセプト。** 自前の JS は **10.5KB**（Google）から **約3MB**（Shader）まで幅があり、どちらも名作。
2. **サイトごとにモーションのエンジンはひとつ。** テキストのシャッフル、120ms のストップモーション、すべてスクラブ、のんびりしたカメラ……それぞれのシグネチャーがあり、イージングは2〜4種類だけ。
3. **GSAP は14中10サイト**で使われるが、ほぼコアのみ。ScrollTrigger を本格的に使うのは Junni と Unseen だけ。
4. **重さの原因は JS ではなく動画。** Locomotive は 19.9MB 中 15.2MB が動画、KOKUYO は 23.9MB に達する。
5. **14中12サイトが `prefers-reduced-motion` を無視。** 本当の軽減モード（見える切替スイッチ付き）があるのは KOKUYO だけ。
6. **5サイトが `user-scalable=no` でズームを禁止。** 真似しないこと。
7. **14中9サイトはカスタムカーソルなし。** 凝ったカーソルは例外であって定番ではない。
8. **ルーターの外に常駐するキャンバス。** Barba、Taxi、Highway、Swup で同じパターンが繰り返される：ページ遷移で WebGL を破棄しない。
9. **最も多い DPR の上限は 1.5。** スマホで3倍描画するサイトはない。
10. **サウンドはニッチ：** 使っているのは Utsubo、Unseen、Homunculus、Summer Afternoon、SBS のみ。

</details>

---

<a id="anatomia"></a>

## 🧬 分析ドキュメントの構成

14本のドキュメント（760〜1,380行）はすべて同じテンプレートに従います。

| # | セクション | # | セクション |
|:--:|---|:--:|---|
| 0 | クイックシート | 9 | コンポーネントと仕様 |
| 1 | コンセプト、アートディレクション、トーン | 10 | レスポンシブとモバイル |
| 2 | 情報設計 | 11 | 下層ページ |
| 3 | ホームをセクションごとに | 12 | 技術スタック（誤検出の除外つき） |
| 4 | レイアウト、グリッド、余白 | 13 | パフォーマンス、アクセシビリティ、SEO |
| 5 | タイポグラフィ＋無料の代替フォント | 14 | 再現方法（オリジナルのスニペット） |
| 6 | カラー、サーフェス、コントラスト | 15 | CSS のデザイントークン |
| 7 | 画像、3D、メディア | 16 | 再利用できるパターン（ID） |
| 8 | モーション：プリローダー・スクロール・リビール・ホバー・カーソル・トランジション・WebGL・イージング・サウンド | 17 | 根拠と不確かな点 |

さらに全サイトを横断する6つの総括：[モーションとスクロール](sintesis/movimiento-y-scroll.md) · [WebGL とシェーダー](sintesis/webgl-3d-y-shaders.md) · [タイポ・カラー・レイアウト](sintesis/tipografia-color-y-layout.md) · [コンポーネント](sintesis/componentes.md) · [技術スタック](sintesis/stack-tecnico.md) · [パターン](sintesis/patrones.md)。

---

<a id="skills"></a>

## 🧩 スキル

Claude Code のスキル群：`DESIGN-BRIEF.md` を書く**オーケストレーター**、**サイト種別ごとのスキル**、再利用できる**ブロック**。全体計画は [`sintesis/mapa-de-skills.md`](sintesis/mapa-de-skills.md) にあります。

```mermaid
flowchart LR
    U(["Awwwards級のサイトを作って"]) --> O["sitio-awwwards<br/>オーケストレーター"]
    O --> B[["DESIGN-BRIEF.md"]]
    B --> S["bloque-stack-y-arranque"]
    B --> T["bloque-tokens-diseno"]
    B --> TY["サイト種別スキル<br/>(フェーズ1以降)"]
    TY --> BL["ブロック：スクロール、リビール、<br/>ホバー、プリローダー、WebGL...<br/>(フェーズ1以降)"]
    S --> Q["bloque-calidad-a11y-rendimiento"]
    T --> Q
    BL --> Q
    classDef ok fill:#D3FF02,stroke:#0a0a0b,color:#0a0a0b
    classDef wip fill:#1c1d21,stroke:#777,color:#bbb,stroke-dasharray:4 3
    class O,S,T,Q ok
    class TY,BL wip
```

| スキル | 役割 | 状態 |
|---|---|:--:|
| [`sitio-awwwards`](skills/sitio-awwwards/SKILL.md) | 依頼を分類（種別、野心度2〜5、モーションエンジン、スタック、アートディレクション）し、ブリーフを書く | ✅ |
| [`bloque-tokens-diseno`](skills/bloque-tokens-diseno/SKILL.md) | 役割ベースの色、可変タイポ、グリッド、モーショントークン（コントラスト検証済み） | ✅ |
| [`bloque-calidad-a11y-rendimiento`](skills/bloque-calidad-a11y-rendimiento/SKILL.md) | 最終チェック：静的監査、コントラスト、ブラウザ（5つの幅と reduced motion）のスクリプト | ✅ |
| [`bloque-stack-y-arranque`](skills/bloque-stack-y-arranque/SKILL.md) | 軽量・中量・重量のスタックと、検証済みの HTML + GSAP + Lenis スターター | ✅ |

**ロードマップ**

- [x] フェーズ0・基盤：オーケストレーター、トークン、品質、スタック
- [ ] フェーズ1・スクロール、テキストとリビール、ホバーとカーソル、プリローダー、コンポーネント／控えめなランディング、スタジオ、ポートフォリオ
- [ ] フェーズ2・ページ遷移、WebGL のベースとルック／3D体験、シネマティックなローンチ
- [ ] フェーズ3・サウンド、ラボとギャラリー、探索できる世界

---

<a id="instalacion"></a>

## ⚡ インストール

> [!IMPORTANT]
> スキルは分析ドキュメントを絶対パスで参照しており、クローン先が `~/skills-onii` であることを前提にしています。

```bash
git clone https://github.com/Oni7u7/skills-onii.git ~/skills-onii
```

```bash
for s in ~/skills-onii/skills/*/; do ln -s "$s" ~/.claude/skills/"$(basename "$s")"; done
```

あとは Claude Code で（スキルはスペイン語で答えますが、日本語の指示も理解します）：

```text
写真スタジオ用に Awwwards 級のランディングページを作って
Utsubo みたいな3Dポートフォリオを、もっと控えめに
公開前にサイトをチェックして（アクセシビリティとパフォーマンス）
```

<details>
<summary><b>品質スクリプトを手動で実行する</b></summary>

```bash
node ~/skills-onii/skills/bloque-calidad-a11y-rendimiento/scripts/revisar-estatico.mjs ./dist
```

```bash
node ~/skills-onii/skills/bloque-calidad-a11y-rendimiento/scripts/contraste.mjs "#4A4640" "#FFFDF8"
```

```bash
node ~/skills-onii/skills/bloque-calidad-a11y-rendimiento/scripts/auditar-navegador.mjs http://localhost:4321 --out ./audit
```

最後のスクリプトには Playwright（`npm i -D playwright`）が必要です。

</details>

---

<a id="como-se-hizo"></a>

## 🛠️ 制作方法

```mermaid
flowchart LR
    A["キャプチャ<br/>ヘッドレス Chrome + 実GPU<br/>1440×900 と Pixel 7"] --> B["専門家<br/>構造とビジュアル"]
    A --> C["専門家<br/>モーションと技術"]
    B --> D["検証エディター<br/>30以上の事実を照合"]
    C --> D
    D --> E["14の分析"]
    E --> F["目的別に<br/>分類"]
    F --> G["6つの総括 + マップ"]
    G --> H["スキル"]
```

- **3,463枚のキャプチャ**：イントロのコマ送り、スクロールの段階撮影、ホバー前後、モバイルメニュー、トランジション、下層ページ。
- `shaderSource` フックで実行時に取得した **445個の GLSL シェーダー**。
- 各サイトの CSS をすべて解析：カーブ、所要時間、キーフレーム、ブレイクポイント、`clamp()`、ブレンドモード。
- スクロールでは見えない部分の**インタラクティブ検証**：ドラッグ、長押し、メニュー展開、入口ゲートの通過。
- 各分析は2人の専門家が並行して書き、エディターが30以上の事実を生の証拠と照合して批判的に検証。

---

<a id="estructura"></a>

## 🗂️ リポジトリ構成

```text
skills-onii/
├── analisis/                  # 4カテゴリーのフォルダに14の分析（+ DNA の README）
│   ├── 01-estudios-agencias/
│   ├── 02-producto-marca-campana/
│   ├── 03-laboratorios-experiencias/
│   └── 04-portafolios-creativos/
├── sintesis/                  # 6つの横断カタログ + mapa-de-skills.md
├── skills/                    # Claude Code スキル（フェーズ0）
│   ├── sitio-awwwards/
│   ├── bloque-tokens-diseno/
│   ├── bloque-calidad-a11y-rendimiento/
│   └── bloque-stack-y-arranque/
└── docs/readme/               # この README の画像と GIF
```

---

<a id="creditos"></a>

## 🙏 クレジットと注意事項

分析したすべてのサイト、ブランド、画像、コンテンツの権利は各制作者に帰属します。この README のキャプチャは**研究・論評の目的**で使用しています。リポジトリ内のコードスニペットは**オリジナル**で、計測した値で技法を再現したものです。各サイトのコードは一切コピーしていません。

[Locomotive](https://locomotive.ca/en) · [Shader](https://www.shader.se) · [Oryzo](https://oryzo.ai/) · [KOKUYO](https://www.kokuyo.com/en/) · [Junni](https://junni.co.jp/) · [Summer Afternoon](https://summer-afternoon.vlucendo.com/) · [SBS Story Line](https://www.sbs.com.au/storyline/) · [p5aholic Experiments](https://experiments.p5aholic.me/) · [Guillaume Gouessan](https://guillaumegouessan.com/) · [Homunculus](https://homunculus.jp/) · [Utsubo](https://www.utsubo.com/) · [Gboard 帽](https://archive.google/caps/) · [Unseen Studio](https://unseen.co/) · [Tao Tajima](https://taotajima.jp/)

<div align="center">

<br>

**☕ と Playwright と [Claude Code](https://docs.claude.com/en/docs/claude-code) で制作**

[⬆ トップへ戻る](#top)

</div>
