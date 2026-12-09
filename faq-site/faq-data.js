// FAQデータ(qa.md を日本語に翻訳したもの)
// answer: ブロック配列。ブロックは { type: "p", content } または { type: "ul", items: [content, ...] }
// content: インライン要素の配列。文字列、{ text, bold: true }、{ text, code: true } のいずれか
var FAQ_DATA = [
  {
    id: "general",
    label: "一般",
    items: [
      {
        id: "what-is-bob",
        question: "Bobとは何ですか?",
        answer: [
          {
            type: "p",
            content: [
              "Bobは、コードの作成、既存コードのリファクタリング、さまざまなタスクの実行を支援するAI搭載のコーディングパートナーです。カスタムモードやカスタム指示によって、Bobの機能を拡張できます。"
            ]
          }
        ]
      },
      {
        id: "how-bob-works",
        question: "Bobはどのように動作しますか?",
        answer: [
          {
            type: "p",
            content: [
              "Bobは大規模言語モデル(LLM)を使ってリクエストを理解し、それをアクションに変換します。Bobには次のことができます。"
            ]
          },
          {
            type: "ul",
            items: [
              ["プロジェクト内のファイルを読み書きする。"],
              ["ターミナルでコマンドを実行する。"],
              ["インターネットを閲覧する(有効にしている場合)。"],
              ["Model Context Protocol(MCP)を通じて外部ツールを利用する。"]
            ]
          },
          {
            type: "p",
            content: [
              "ユーザーはチャットインターフェースを通じて指示を出し、Bobが提案するアクションを確認・承認します。"
            ]
          }
        ]
      },
      {
        id: "what-bob-can-do",
        question: "Bobには何ができますか?",
        answer: [
          {
            type: "p",
            content: ["Bobは、次のようなさまざまなコーディングタスクを支援できます。"]
          },
          {
            type: "ul",
            items: [
              ["自然言語による説明からのコード生成。"],
              ["既存コードのリファクタリング。"],
              ["バグの修正。"],
              ["ドキュメントの作成。"],
              ["コードの解説。"],
              ["コードベースに関する質問への回答。"],
              ["繰り返し作業の自動化。"],
              ["新しいファイルやプロジェクトの作成。"]
            ]
          }
        ]
      },
      {
        id: "data-restrictions",
        question: "Bobで処理してはいけないデータの種類はありますか?",
        answer: [
          {
            type: "p",
            content: ["次の種類のデータは、Bobで処理しないでください。"]
          },
          {
            type: "ul",
            items: [
              ["SPI"],
              ["個人健康情報(PHI)"],
              ["輸出規制対象データ(ITAR、APPなど)"],
              ["規制対象の金融データ(銀行口座番号、PAN、非公開の財務データ)"]
            ]
          }
        ]
      },
      {
        id: "risks",
        question: "Bobを使うことのリスクは何ですか?",
        answer: [
          {
            type: "p",
            content: [
              "Bobは強力なツールであるため、責任を持って使うことが重要です。次の点に注意してください。"
            ]
          },
          {
            type: "ul",
            items: [
              [
                { text: "Bobは間違えることがあります。", bold: true },
                "承認する前に、Bobが提案する変更を必ず注意深く確認してください。"
              ],
              [
                { text: "Bobはコマンドを実行できます。", bold: true },
                "特に自動承認を使っている場合は、Bobへのコマンド実行の依頼に注意してください。"
              ]
            ]
          }
        ]
      }
    ]
  },
  {
    id: "usage",
    label: "使い方",
    items: [
      {
        id: "start-task",
        question: "新しいタスクを開始するにはどうすればよいですか?",
        answer: [
          {
            type: "p",
            content: [
              "Bobパネルを開き、チャットボックスにタスクを入力します。Bobにやってほしいことを、明確かつ具体的に伝えてください。"
            ]
          }
        ]
      },
      {
        id: "switch-modes",
        question: "モードを切り替えるにはどうすればよいですか?",
        answer: [
          {
            type: "p",
            content: [
              "チャット入力エリアのドロップダウンメニューから別のモードを選択するか、",
              { text: "/", code: true },
              " コマンドで特定のモードに切り替えます。"
            ]
          }
        ]
      },
      {
        id: "tools",
        question: "ツールとは何ですか?どのように使いますか?",
        answer: [
          {
            type: "p",
            content: [
              "ツールは、Bobがユーザーのシステムとやり取りするための手段です。Bobはタスクを完了するために適切なツールを自動的に選択して使用するため、ユーザーがツールを直接呼び出す必要はありません。ツールが使われるたびに、承認または拒否を求められます。"
            ]
          }
        ]
      },
      {
        id: "context-mentions",
        question: "コンテキストメンションとは何ですか?",
        answer: [
          {
            type: "p",
            content: [
              "コンテキストメンションは、ファイル、フォルダー、問題など、プロジェクトに関する特定の情報をBobに伝える方法です。",
              { text: "@", code: true },
              " 記号に続けて、指定したい項目を入力します(例: ",
              { text: "@/src/file.ts", code: true },
              "、",
              { text: "@problems", code: true },
              ")。"
            ]
          }
        ]
      },
      {
        id: "run-commands",
        question: "Bobは私のターミナルでコマンドを実行できますか?",
        answer: [
          {
            type: "p",
            content: [
              "はい、Bobはコマンドを実行できます。コマンドの自動承認を有効にしていない限り、コマンドごとに承認を求められます。コマンドの自動承認は、十分に注意したうえで使ってください。"
            ]
          }
        ]
      },
      {
        id: "feedback",
        question: "Bobにフィードバックするにはどうすればよいですか?",
        answer: [
          {
            type: "p",
            content: [
              "Bobが提案したアクションを承認または拒否することでフィードバックできます。フィードバック欄を使うと、追加のフィードバックも伝えられます。"
            ]
          }
        ]
      },
      {
        id: "customize",
        question: "Bobの動作をカスタマイズできますか?",
        answer: [
          {
            type: "p",
            content: ["はい、次のような方法でBobをカスタマイズできます。"]
          },
          {
            type: "ul",
            items: [
              [
                { text: "カスタム指示:", bold: true },
                "すべてのモードに適用される一般的な指示や、モード固有の指示を設定できます。"
              ],
              [
                { text: "カスタムモード:", bold: true },
                "独自のプロンプトと一部のツール権限を持つ、オリジナルのモードを作成できます。"
              ],
              [
                { text: "Bobルール:", bold: true },
                "プロジェクトのルートにある ",
                { text: ".bob/rules/", code: true },
                " フォルダーにMarkdownのルールファイルを作成して、追加のガイドラインを設定できます。"
              ],
              [
                { text: "設定:", bold: true },
                "自動承認、差分編集など、さまざまな設定を調整できます。"
              ]
            ]
          }
        ]
      },
      {
        id: "auto-approval",
        question: "Bobには自動承認の設定はありますか?",
        answer: [
          {
            type: "p",
            content: [
              "はい、有効にするとアクションを自動的に承認する設定がいくつか用意されています。"
            ]
          }
        ]
      }
    ]
  },
  {
    id: "advanced",
    label: "高度な機能",
    items: [
      {
        id: "what-is-mcp",
        question: "MCP(Model Context Protocol)とは何ですか?",
        answer: [
          {
            type: "p",
            content: [
              "MCPは、Bobが外部サーバーと通信するためのプロトコルです。カスタムのツールやリソースによって、Bobの機能を拡張できます。"
            ]
          }
        ]
      },
      {
        id: "create-mcp",
        question: "独自のMCPサーバーを作成できますか?",
        answer: [
          {
            type: "p",
            content: [
              "はい、独自のMCPサーバーを作成して、Bobにカスタム機能を追加できます。"
            ]
          }
        ]
      }
    ]
  },
  {
    id: "troubleshooting",
    label: "トラブルシューティング",
    items: [
      {
        id: "not-responding",
        question: "Bobが応答しません。どうすればよいですか?",
        answer: [
          {
            type: "ul",
            items: [
              ["APIキーが正しく、有効期限が切れていないことを確認してください。"],
              ["インターネット接続を確認してください。"],
              ["VS Codeを再起動してみてください。"]
            ]
          }
        ]
      },
      {
        id: "undo-changes",
        question: "Bobが意図しない変更を行いました。元に戻すにはどうすればよいですか?",
        answer: [
          {
            type: "p",
            content: [
              "BobはVS Code組み込みのファイル編集機能を使用しています。標準の「元に戻す」コマンド(Ctrl/Cmd + Z)で変更を取り消せます。チェックポイントを使って、ファイルに加えられた変更を元に戻すこともできます。"
            ]
          }
        ]
      }
    ]
  }
];
