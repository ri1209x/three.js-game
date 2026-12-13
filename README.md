# Tokyo 2047 Nightshift

東京を舞台にしたブラウザゲーム「Nightshift」、短編映像「Before Dawn」、サウンドトラック「Night Radio」をまとめた ri1209x のサイトです。

## ローカルでの起動

リポジトリのルートで次のコマンドを実行します。Python 3 があれば起動でき、ビルドや npm パッケージの追加は不要です。

```sh
python3 -m http.server 5173 --bind 127.0.0.1 --directory public
```

WebGL 2 対応のブラウザで http://127.0.0.1:5173/ を開き、「ゲームをプレイ」を選びます。↑ キーで加速し、M キーでマップを表示できます。

## Cloudflare Pages

本番ブランチは `main`、公開ディレクトリは `public` です。ビルドコマンドは不要です。

[ゲームのクレジット](public/assets/game-credits.txt) · [フォントライセンス](public/assets/fonts.txt)
