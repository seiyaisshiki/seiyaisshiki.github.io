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
| SNS 共有画像 | `public/media/duck.jpg`（1170 × 640 px） |

Markdown 冒頭の `title` と `description` はページ見出しや検索・共有用メタデータに使われます。業績・発表は本文の案内文を削除して、年ごとの見出しと箇条書きで追記できます。掲載先や DOI があれば Markdown リンクで追加してください。

CV を公開するには、PDF を `public/media/` に置き、`profile.ts` に `cv: 'media/cv.pdf'` を追加します。メールは同じファイルの `email` に公開用アドレスを設定すると、Contact にメールリンクが表示されます。

研究図やスペクトログラムは `public/media/` に置き、Markdown ファイルの冒頭の `---` 内に次のように追加します。

```yaml
figures:
  - path: media/alarm-calls.png
    alt: Describe what the figure shows.
    caption: Add the caption and source here.
```

トップの顔写真と鳥の写真は、`profile.ts` の `portrait` と `birdPhoto` で差し替えられます。鳥の写真は SNS 共有画像にも使われます。差し替え時に画像の寸法が変わる場合は `src/layouts/SiteLayout.astro` の OGP 画像サイズも更新してください。

## Vlog の書き方

1. GitHub で [vlog.md](https://github.com/seiyaisshiki/seiyaisshiki.github.io/blob/main/src/content/en/vlog.md) を開き、鉛筆アイコンを押します。
2. 冒頭の `---` で囲まれた設定の下に、見出し・日付・本文を追加します。最新の記事を上に置くと見つけやすくなります。
3. **Preview** で確認し、**Commit changes…** で `main` に保存します。GitHub Actions が自動で [Vlog ページ](https://seiyaisshiki.github.io/vlog/) を更新します。

写真は `public/media/` に置きます。日英両方のギャラリーに掲載する場合は、各 Markdown の冒頭にある `figures` に画像パスと各言語の説明を追加します。本文に直接挿入する場合、英語 Vlog では `../media/`、日本語 Vlog では `../../media/` を使います。動画は公開済みの URL を Markdown リンクにします。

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

## 英語と日本語の更新

英語は `src/content/en/`、日本語は `src/content/ja/` にあります。両言語の同名ファイルを更新すると、ヘッダーの言語リンクで対応するページに移動できます。翻訳は Markdown に保存されるため、公開時に翻訳サービスや API は不要です。Vlog を両言語に載せる場合は、`en/vlog.md` と `ja/vlog.md` を編集してください。
