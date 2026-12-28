# url-shortener

`https://url.ran350.dev/<キー>` を登録先の URL にリダイレクトする。Cloudflare Workers + KV。

## 使い方

```sh
npm ci
npx cf auth login   # 初回だけ
NS=1b6f80c5001843c8bfec7d81fff53783

npx cf kv keys put <キー> --namespace-id $NS --body "<URL>"   # 登録（同じキーは上書き）
npx cf kv keys list --namespace-id $NS                        # 一覧
npx cf kv keys delete <キー> --namespace-id $NS               # 削除
```

- キー: 英数字、`-`、`_`、漢字・ひらがな・カタカナ。50 文字まで。大文字と小文字は区別する
- URL: `http` / `https` のみ

## 開発

```sh
npm run dev     # ローカルの KV を使う
npm run check   # 型チェック
```

`main` にマージすると本番にデプロイされる。
