# Seiya Isshiki · Academic homepage

Astro で構築した英語の研究者サイトです。GitHub Pages に静的ファイルを配信します。ページ閲覧時に外部 API や外部フォントへの接続は不要です。

## ローカルプレビュー

Node.js 24 と pnpm 11.25.0 を使用します。pnpm がなければ `npm install --global pnpm@11.25.0` でインストールできます。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

ターミナルに表示されるローカル URL（通常は `http://localhost:4321/`）を開きます。配信用の出力は `pnpm build` で `dist/` に生成され、`pnpm preview` で確認できます。

## コンテンツの更新

| 内容 | 編集先 |
| --- | --- |
| 自己紹介 | `src/content/en/home.md` |
| 研究テーマ | `src/content/en/research.md` |
| 論文・その他の業績 | `src/content/en/publications.md` |
| 学会発表・ポスター | `src/content/en/presentations.md` |
| Vlog（フィールドノート・動画へのリンク） | `src/content/en/vlog.md` |
| CV の本文 | `src/content/en/cv.md` |
| 連絡先の補足 | `src/content/en/contact.md` |
| 所属・研究分野・メール・CV ファイル・トップ写真 | `src/data/profile.ts` |
| SNS 共有画像 | `public/media/social-card.png`（1200 × 630 px） |

Markdown 冒頭の `title` と `description` はページ見出しや検索・共有用メタデータに使われます。業績・発表は本文の案内文を削除して、年ごとの見出しと箇条書きで追記できます。掲載先や DOI があれば Markdown リンクで追加してください。

CV を公開するには、PDF を `public/media/` に置き、`profile.ts` に `cv: 'media/cv.pdf'` を追加します。メールは同じファイルの `email` に公開用アドレスを設定すると、Contact にメールリンクが表示されます。

研究図やスペクトログラムは `public/media/` に置き、Markdown ファイルの冒頭の `---` 内に次のように追加します。

```yaml
figures:
  - path: media/alarm-calls.png
    alt: Describe what the figure shows.
    caption: Add the caption and source here.
```

トップ写真は `profile.ts` の `hero` で差し替えられます。現在の写真は [Alpsdake 撮影の Parus minor (male).JPG](https://commons.wikimedia.org/wiki/File:Parus_minor_(male).JPG) で、[CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) に従い、リサイズして掲載しています。トップでは表示枠に合わせてトリミングし、SNS 共有画像でもクレジットを記載しています。

## Vlog の書き方

`src/content/en/vlog.md` の本文に、新しい記録から順に日付、見出し、本文を追加します。写真は `public/media/` に置き、Vlog からは `../media/` で参照すると、GitHub Pages のサブパスでも表示できます。動画は公開済みのURLを Markdown リンクにします。

```markdown
## 記録のタイトル

2026-11-28

ここに本文を書きます。

![写真の説明](../media/field-note.jpg)

[Watch the video](https://example.com/video)
```

## GitHub Pages で公開

1. ローカルプレビューを確認し、公開する内容を確定します。
2. GitHub に公開リポジトリを作成します。個人サイトをルート URL に置く場合は `<username>.github.io`、プロジェクトサイトにする場合は任意のリポジトリ名を使用します。
3. リポジトリの **Settings → Pages → Build and deployment → Source** を **GitHub Actions** に設定します。設定に先に既定ブランチが必要なら、手順 4 の push 後に設定し、Actions タブから **Deploy to GitHub Pages → Run workflow** を実行します。
4. このプロジェクトをリポジトリの `main` に push します。以降は `main` への push で再デプロイされます。
5. Actions の **Deploy to GitHub Pages** が成功したら、Settings → Pages の URL を開きます。

ワークフローは GitHub Pages の公開 URL からドメインとベースパスを取得します。canonical、OGP 画像 URL、サイトマップは本番ビルドで生成されます。プロジェクト配下での動作は次のコマンドでも確認できます。

```sh
PAGES_ORIGIN=https://example.github.io PAGES_BASE_PATH=/homepage pnpm build
PAGES_ORIGIN=https://example.github.io PAGES_BASE_PATH=/homepage pnpm preview
```

[Astro の GitHub Pages ガイド](https://docs.astro.build/en/guides/deploy/github/)

## 日本語を追加する場合

英語の本文は `src/content/en/` にあり、英語 URL はルートに配置しています。日本語本文を `src/content/ja/` に作り、Astro の `i18n.locales` に `ja` を登録します。`src/pages/ja/` に日本語用ルートを追加し、共通レイアウトのナビゲーション、言語切替、相互の `hreflang` を登録してください。英語ページは既存の URL で維持できます。
