// Explicit UI messages. Activity names, notes and backup contents are never translated.
const MESSAGES={
"任务名称重复":{"en":"Task name already exists","ja":"タスク名が重複しています"},
"{count} 次 · 共 {duration}":{"en":"{count} sessions · {duration} total","ja":"{count} 回 · 合計 {duration}"},
"专注条件": {"en": "Focus conditions", "ja": "集中条件"},
"请选择专注条件": {"en": "Choose focus conditions", "ja": "集中条件を選択"},
"不方便使用电脑": {"en": "Cannot use a computer", "ja": "パソコンが使えない"},
"不方便听音频": {"en": "Cannot listen to audio", "ja": "音声を聴けない"},
"不方便出声": {"en": "Cannot speak aloud", "ja": "声を出せない"},
"请输入 5–180 的整数": {"en": "Enter a whole number from 5 to 180", "ja": "5〜180 の整数を入力してください"},

"共 {count} 项":{"en":"{count} activities","ja":"{count} 件"},
"电脑":{"en":"PC","ja":"PC"},
"音频":{"en":"Audio","ja":"音声"},
"出声":{"en":"Speak","ja":"発声"},
"不中断":{"en":"Focus","ja":"集中"},
"系统通知未开启。":{"en": "System notifications are off.", "ja": "システム通知がオフです。"},
"锁屏提醒可能延迟；可在系统设置允许准时提醒。":{"en": "Lock-screen reminders may be delayed. Allow exact alarms in system settings.", "ja": "ロック中の通知が遅れる場合があります。システム設定で正確なアラームを許可できます。"},
"通知受系统权限与免打扰设置影响。":{"en": "System permissions and Do Not Disturb apply.", "ja": "通知はシステムの権限と集中モード設定に従います。"},
"网页关闭后不发送系统通知。":{"en": "No system notification after this web page is closed.", "ja": "このページを閉じるとシステム通知は届きません。"},

"提醒偏好无效。":{"en": "Invalid reminder preferences.", "ja": "通知設定が無効です。"},
"这一轮时间到了":{"en": "Time is up for this round", "ja": "今回の時間になりました"},
"继续，或结束并记录。":{"en": "Continue, or finish and record.", "ja": "続ける、または終了して記録。"},
"到点提醒":{"en": "Timer reminders", "ja": "時間の通知"},
"声音":{"en": "Sound", "ja": "サウンド"},
"振动":{"en": "Vibration", "ja": "振動"},
"系统通知设置":{"en": "Notification settings", "ja": "システム通知設定"},
"到点只提醒一次，不会自动继续。":{"en": "One reminder. No automatic continuation.", "ja": "通知は一度だけ。自動延長はしません。"},

  "任务排序数据无效。": {"en":"Invalid task order.","ja":"活動の並び順が無効です。"},
  "拖拽排序，或用 ↑ ↓ 调整": {"en":"Drag to reorder, or use ↑ ↓","ja":"ドラッグ、または ↑ ↓ で並べ替え"},
  "排序：{name}": {"en":"Reorder: {name}","ja":"並べ替え：{name}"},
  "任务顺序已保存。": {"en":"Task order saved.","ja":"活動の並び順を保存しました。"},
  "请在同一置顶分组内排序。": {"en":"Reorder within the same pinned or unpinned group.","ja":"固定済み・未固定の同じグループ内で並べ替えてください。"},
  "置顶": {"en":"Pin","ja":"固定"},
  "取消置顶": {"en":"Unpin","ja":"固定を解除"},
  "置顶：{name}": {"en":"Pin: {name}","ja":"固定：{name}"},
  "取消置顶：{name}": {"en":"Unpin: {name}","ja":"固定を解除：{name}"},
  "任务置顶状态无效。": {"en":"Invalid task pin status.","ja":"活動の固定状態が無効です。"},
  "你想做什么": {"en":"What would you like to do?","ja":"何をしたい？"},
  "关闭": {"en":"Close","ja":"閉じる"},
  "确定": {"en":"Done","ja":"確定"},
  "任务": {"en":"Tasks","ja":"活動"},
  "本地数据已在其他窗口更改，请重新加载。": {"en":"Local data changed in another window. Reload to continue.","ja":"別のウィンドウでデータが変更されました。再読み込みしてください。"},
  "记录已保存，请重试清理会话。": {"en":"Your record is saved. Retry to close this session.","ja":"記録は保存済みです。再試行して今回を終了してください。"},
  "重试完成": {"en":"Retry completion","ja":"終了を再試行"},
  "现在做": {"en":"Start","ja":"今やる"},
  "日历": {"en":"Journal","ja":"記録"},
  "今日篇章": {"en":"Today's chapter","ja":"今日の章"},
  "从这一页开始。": {"en":"Begin on this page.","ja":"この一頁から。"},
  "备份与恢复": {"en":"Backup & restore","ja":"バックアップと復元"},
  "放弃本次": {"en":"Discard session","ja":"今回は記録しない"},
  "本次用时不会计入今天": {"en":"This session will not count toward today.","ja":"今回の時間は今日の記録に含まれません。"},
  "这项活动已不存在，请重新选择。": {"en":"This activity no longer exists. Choose another.","ja":"この活動は削除されました。別の活動を選んでください。"},
  "清空说明": {"en":"Clear description","ja":"説明を消去"},
  "翻页": {"en":"Pages","ja":"ページ"},
  "上一页": {"en":"Previous","ja":"前へ"},
  "下一页": {"en":"Next","ja":"次へ"},
  "已记录 · {name}": {"en":"Recorded · {name}","ja":"記録済み · {name}"},
  "本次已记录": {"en":"Session recorded","ja":"今回の記録を保存しました"},
  "记下次起点": {"en":"Note where to resume","ja":"次の開始点をメモ"},
  "为「{name}」记录下次起点": {"en":"Note where to resume {name}","ja":"「{name}」の次の開始点をメモ"},
  "{name}：下次从哪继续？": {"en":"{name}: where will you resume?","ja":"{name}：次はどこから続けますか？"},
  "编辑：{name}": {"en":"Edit: {name}","ja":"編集：{name}"},
  "共 {count} 项 · {time}": {"en":"{count} activities · {time}","ja":"{count} 件 · {time}"},
  "任务 · 续页": {"en":"Activities · continued","ja":"活動 · 続き"},
  "＋ 添加任务": {"en":"＋ Add activity","ja":"＋ 活動を追加"},
  "点击任务编辑，点击 ▶ 开始": {"en":"Select to edit; press ▶ to start","ja":"活動を選んで編集、▶ で開始"},
  "{count} 次 · {duration}": {"en":"{count} sessions · {duration}","ja":"{count} 回 · {duration}"},
  "记录明细": {"en":"Session details","ja":"記録の詳細"},
  "点击左页任务，翻阅每次记录。": {"en":"Choose an activity on the left to view its sessions.","ja":"左の活動を選んで各回の記録を見る。"},
  "计划 {plan} · 暂停 {pause} · 追加 {extension}": {"en":"Planned {plan} · Paused {pause} · Added {extension}","ja":"予定 {plan} · 一時停止 {pause} · 追加 {extension}"},
  "结束并记录": {"en":"End and save","ja":"終了して記録"},
  "本轮已投入 {duration}": {"en":"Time spent this round: {duration}","ja":"今回使った時間：{duration}"},
  "等待期间不计时": {"en":"Time is stopped while waiting","ja":"待機中は計時しません"},
  "上次的活动还没结束": {"en":"Your previous activity is unfinished","ja":"前回の活動がまだ終了していません"},
  "保留上次进度": {"en":"Previous progress saved","ja":"前回の進み具合を保持"},
  "等待恢复": {"en":"Ready to resume","ja":"再開待ち"},
  "已暂停很久": {"en":"Paused for a while","ja":"長い一時停止"},
  "计时已中断": {"en":"Timer interrupted","ja":"計時が中断されました"},
  "已投入": {"en":"Time spent","ja":"使った時間"},
  "上次已投入": {"en":"Time spent last time","ja":"前回使った時間"},
  "继续本次": {"en":"Resume session","ja":"今回を再開"},
  "接着做": {"en":"Start a new session","ja":"新しい回で続ける"},
  "离开期间未计入用时。": {"en":"Time away has not been counted.","ja":"離れていた間の時間は含まれていません。"},
  "接着做时，上次用时会单独记录。新的这一段重新计时。": {"en":"Continuing saves the previous time separately and starts a new session.","ja":"続けると前回の時間を別に記録し、新しい回を始めます。"},
  "旧计时缺少可靠进度，请确认实际用时。": {"en":"The older timer has no reliable checkpoint. Confirm the time you actually spent.","ja":"旧タイマーに確かな進み具合がありません。実際に使った時間を確認してください。"},
  "实际用时（分钟）": {"en":"Actual time spent (minutes)","ja":"実際に使った時間（分）"},
  "不记录这次": {"en":"Discard this session","ja":"今回は記録しない"},
  "例如 8": {"en":"For example, 8","ja":"例：8"},
  "请输入 0–1440 分钟的实际用时。": {"en":"Enter the actual time spent, from 0 to 1440 minutes.","ja":"実際に使った時間を0〜1440分で入力してください。"},
  "这项活动已不存在，请结束并记录。": {"en":"This activity is no longer available. End and save this session.","ja":"この活動は利用できません。今回を終了して記録してください。"},
  "自己选": {"en":"Choose","ja":"選ぶ"},
  "自己选一件": {"en":"Choose an activity","ja":"自分で選ぶ"},
  "推荐操作": {"en":"Recommendation options","ja":"おすすめの操作"},
  "下一步": {"en":"Next step","ja":"次の一歩"},
  "下一步（可选）": {"en":"Next step (optional)","ja":"次の一歩（任意）"},
  "下一步：{step}": {"en":"Next step: {step}","ja":"次の一歩：{step}"},
  "修改下一步": {"en":"Edit next step","ja":"次の一歩を編集"},
  "从哪一小步开始？": {"en":"What's one small step to start?","ja":"どんな小さな一歩から始める？"},
  "下一步最多 200 个字符。": {"en":"Keep the next step within 200 characters.","ja":"次の一歩は200文字以内で入力してください。"},
  "这轮先到这里": {"en":"That's this round","ja":"今回はここまで"},
  "暂时没有想做的，也没关系。": {"en":"It's okay if nothing feels right now.","ja":"今やりたいことがなくても、大丈夫。"},
  "重新看看": {"en":"Look again","ja":"もう一度見る"},
  "活动下一步无效。": {"en":"Invalid next step.","ja":"次の一歩が無効です。"},
  "计划 {duration}": {"en":"Planned {duration}","ja":"予定 {duration}"},
  "追加 {duration}": {"en":"Added {duration}","ja":"追加 {duration}"},
  "暂停 {duration}": {"en":"Paused {duration}","ja":"一時停止 {duration}"},
  "更多信息：{time}": {"en":"More information: {time}","ja":"詳細：{time}"},
  "{count} 次": {"en":"{count} sessions","ja":"{count}回"},
  "{count} 次记录": {"en":"{count} session records","ja":"{count}回の記録"},
  "最近一次 {time}": {"en":"Latest {time}","ja":"直近 {time}"},
  "详情 10 秒后收起": {"en":"Details close after 10 sec","ja":"詳細は10秒後に閉じます"},
  "已记录 {duration}": {"en":"Recorded {duration}","ja":"{duration}を記録しました"},
  "做了 1 次，共 {duration}": {"en":"1 session · {duration} total","ja":"1回、合計{duration}"},
  "返回当前计时": {"en":"Return to the current timer","ja":"現在のタイマーに戻る"},
  "现在做什么": {
    "en": "Now What?",
    "ja": "今、何する？"
  },
  "现在做什么，返回开始": {
    "en": "Now What? — Home",
    "ja": "今、何する？ — ホームへ"
  },
  "主导航": {
    "en": "Main navigation",
    "ja": "メインナビゲーション"
  },
  "开始": {
    "en": "Start",
    "ja": "はじめる"
  },
  "我的活动": {
    "en": "My activities",
    "ja": "やりたいこと"
  },
  "今天": {
    "en": "Today",
    "ja": "今日"
  },
  "设置": {
    "en": "Settings",
    "ja": "設定"
  },
  "有什么事，你一直想做？": {
    "en": "What have you been wanting to do?",
    "ja": "ずっとやりたかったことは？"
  },
  "活动名称": {
    "en": "Activity name",
    "ja": "活動名"
  },
  "例如：读书": {
    "en": "E.g. reading",
    "ja": "例：読書"
  },
  "活动": {
    "en": "Activity",
    "ja": "活動"
  },
  "添加活动": {
    "en": "Add activity",
    "ja": "活動を追加"
  },
  "可用时间": {
    "en": "Time available",
    "ja": "使える時間"
  },
  "自定义": {
    "en": "Custom",
    "ja": "その他"
  },
  "自定义可用时间（分钟）": {
    "en": "Available time in minutes",
    "ja": "使える時間（分）"
  },
  "例如 25": {
    "en": "E.g. 25",
    "ja": "例：25"
  },
  "分钟": {
    "en": "min",
    "ja": "分"
  },
  "当前条件": {
    "en": "Conditions",
    "ja": "今の状況"
  },
  "方便使用电脑": {
    "en": "Can use a computer",
    "ja": "パソコンを使える"
  },
  "方便听音频": {
    "en": "Can listen to audio",
    "ja": "音声を聞ける"
  },
  "方便出声": {
    "en": "Can speak aloud",
    "ja": "声を出せる"
  },
  "可能随时被打断": {
    "en": "May be interrupted",
    "ja": "途中で中断するかも"
  },
  "推荐活动": {
    "en": "Suggested activity",
    "ja": "おすすめの活動"
  },
  "换一件": {
    "en": "Try another",
    "ja": "ほかのこと"
  },
  "自己选择活动": {
    "en": "Choose an activity",
    "ja": "自分で選ぶ"
  },
  "搜索活动": {
    "en": "Search activities",
    "ja": "活動を検索"
  },
  "＋ 添加": {
    "en": "＋ Add",
    "ja": "＋ 追加"
  },
  "搜索活动…": {
    "en": "Search activities…",
    "ja": "活動を検索…"
  },
  "关闭搜索并显示全部活动": {
    "en": "Close search and show all activities",
    "ja": "検索を閉じてすべて表示"
  },
  "关闭搜索": {
    "en": "Close search",
    "ja": "検索を閉じる"
  },
  "返回": {
    "en": "Back",
    "ja": "戻る"
  },
  "外观与数据管理": {
    "en": "Appearance, language and data",
    "ja": "表示・言語・データ"
  },
  "语言": {
    "en": "Language",
    "ja": "言語"
  },
  "外观": {
    "en": "Appearance",
    "ja": "外観"
  },
  "浅色": {
    "en": "Light",
    "ja": "ライト"
  },
  "深色": {
    "en": "Dark",
    "ja": "ダーク"
  },
  "备份数据": {
    "en": "Back up data",
    "ja": "バックアップ"
  },
  "下载备份文件": {
    "en": "Download a backup file",
    "ja": "バックアップを保存"
  },
  "导出": {
    "en": "Export",
    "ja": "書き出す"
  },
  "恢复备份": {
    "en": "Restore backup",
    "ja": "バックアップを復元"
  },
  "恢复后替换当前内容": {
    "en": "Replaces your current data",
    "ja": "現在のデータを置き換えます"
  },
  "导入": {
    "en": "Import",
    "ja": "読み込む"
  },
  "数据不同步": {
    "en": "No data sync",
    "ja": "データ同期なし"
  },
  "活动操作": {
    "en": "Activity actions",
    "ja": "活動の操作"
  },
  "编辑": {
    "en": "Edit",
    "ja": "編集"
  },
  "删除": {
    "en": "Delete",
    "ja": "削除"
  },
  "请确认": {
    "en": "Please confirm",
    "ja": "確認"
  },
  "取消": {
    "en": "Cancel",
    "ja": "キャンセル"
  },
  "放弃本次": {
    "en": "Discard session",
    "ja": "今回は破棄"
  },
  "确认": {
    "en": "Confirm",
    "ja": "確認する"
  },
  "返回开始页的当前计时": {
    "en": "Return to the current timer",
    "ja": "現在のタイマーに戻る"
  },
  "活动计时": {
    "en": "Activity timer",
    "ja": "活動タイマー"
  },
  "正在专注": {
    "en": "In progress",
    "ja": "取り組み中"
  },
  "活动说明": {
    "en": "Activity notes",
    "ja": "活動のメモ"
  },
  "关闭活动编辑": {
    "en": "Close activity editor",
    "ja": "活動の編集を閉じる"
  },
  "想做什么？例如：读书": {
    "en": "What would you like to do? E.g. reading",
    "ja": "何をしたい？ 例：読書"
  },
  "需要的条件（可选）": {
    "en": "Requirements (optional)",
    "ja": "必要な条件（任意）"
  },
  "任务要求": {
    "en": "Task requirements",
    "ja": "タスクの要件"
  },
  "需要用电脑": {
    "en": "Requires a computer",
    "ja": "パソコンが必要"
  },
  "需要不被打断": {
    "en": "Requires uninterrupted time",
    "ja": "中断されない時間が必要"
  },
  "必须用电脑": {
    "en": "Requires a computer",
    "ja": "パソコンが必要"
  },
  "必须听音频": {
    "en": "Requires audio",
    "ja": "音声を聞く必要あり"
  },
  "需要出声": {
    "en": "Requires speaking aloud",
    "ja": "声を出す必要あり"
  },
  "不便中断": {
    "en": "Hard to pause",
    "ja": "中断しにくい"
  },
  "＋ 添加说明": {
    "en": "＋ Add notes",
    "ja": "＋ メモを追加"
  },
  "添加一句说明（可选）": {
    "en": "Add a note (optional)",
    "ja": "メモを追加（任意）"
  },
  "添加": {
    "en": "Add",
    "ja": "追加"
  },
  "保存": {
    "en": "Save",
    "ja": "保存"
  },
  "编辑活动": {
    "en": "Edit activity",
    "ja": "活動を編集"
  },
  "查看说明": {
    "en": "View notes",
    "ja": "メモを見る"
  },
  "需要电脑": {
    "en": "Requires a computer",
    "ja": "パソコンが必要"
  },
  "需要听音频": {
    "en": "Requires audio",
    "ja": "音声を聞く必要あり"
  },
  "该记录没有保存时间": {
    "en": "No time saved for this record",
    "ja": "時刻の記録なし"
  },
  "未知": {
    "en": "Unknown",
    "ja": "不明"
  },
  "数据必须包含任务和完成记录数组，且版本为 v1 或 v2；旧目标如有保存，必须为数组。": {
    "en": "The backup must contain activity and session arrays in v1 or v2 format. Legacy goals, if present, must be an array.",
    "ja": "v1またはv2形式の活動・実行記録の配列が必要です。旧目標データがある場合も配列である必要があります。"
  },
  "目标数据无效：名称不能为空，ID 必须唯一。": {
    "en": "Invalid goal: names are required and IDs must be unique.",
    "ja": "目標データが無効です。名前は必須で、IDは重複できません。"
  },
  "目标图标或说明无效。": {
    "en": "Invalid goal icon or description.",
    "ja": "目標のアイコンまたは説明が無効です。"
  },
  "活动数据无效：请检查 ID、名称及旧目标关联字段。": {
    "en": "Invalid activity: check its ID, name and legacy goal reference.",
    "ja": "活動データが無効です。ID、名前、旧目標への参照を確認してください。"
  },
  "旧活动的时长、环境或电脑条件无效。": {
    "en": "Invalid duration, environment or computer requirement in a legacy activity.",
    "ja": "旧活動の時間・環境・パソコン条件が無効です。"
  },
  "活动条件必须为布尔值。": {
    "en": "Activity requirements must be true or false.",
    "ja": "活動の条件は真偽値で指定してください。"
  },
  "旧活动字段无效。": {
    "en": "Invalid legacy activity fields.",
    "ja": "旧活動の項目が無効です。"
  },
  "任务说明或启用状态无效。": {
    "en": "Invalid activity notes or enabled state.",
    "ja": "活動のメモまたは有効状態が無効です。"
  },
  "活动分类无效。": {
    "en": "Invalid activity category.",
    "ja": "活動の分類が無効です。"
  },
  "偏好数据无效。": {
    "en": "Invalid preferences.",
    "ja": "設定データが無効です。"
  },
  "时间或旧环境偏好无效。": {
    "en": "Invalid time or legacy environment preference.",
    "ja": "時間または旧環境の設定が無効です。"
  },
  "当前条件必须为布尔值。": {
    "en": "Current conditions must be true or false.",
    "ja": "今の状況は真偽値で指定してください。"
  },
  "语言设置无效。": {
    "en": "Invalid language preference.",
    "ja": "言語設定が無効です。"
  },
  "主题数据无效。": {
    "en": "Invalid appearance setting.",
    "ja": "外観設定が無効です。"
  },
  "默认任务迁移标记无效。": {
    "en": "Invalid legacy activity migration flag.",
    "ja": "旧活動の移行フラグが無効です。"
  },
  "完成记录的任务 ID 或有效用时无效。": {
    "en": "Invalid activity ID or duration in a session record.",
    "ja": "実行記録の活動IDまたは実行時間が無効です。"
  },
  "完成记录的时间字段无效。": {
    "en": "Invalid timestamp in a session record.",
    "ja": "実行記録の時刻が無効です。"
  },
  "完成记录 ID 无效。": {
    "en": "Invalid session record ID.",
    "ja": "実行記録のIDが無効です。"
  },
  "完成记录的时长字段无效。": {
    "en": "Invalid duration in a session record.",
    "ja": "実行記録の時間が無効です。"
  },
  "完成记录的名称无效。": {
    "en": "Invalid name in a session record.",
    "ja": "実行記録の名前が無効です。"
  },
  "导出失败，请检查浏览器下载权限后重试。": {
    "en": "Export failed. Check your browser's download permissions and try again.",
    "ja": "書き出せませんでした。ブラウザのダウンロード権限を確認して再試行してください。"
  },
  "本地数据已保护": {
    "en": "Your local data is protected",
    "ja": "ローカルデータを保護しました"
  },
  "已停止保存和计时操作，不会自动重置或覆盖数据。请先导出原始内容留存。存储权限恢复或损坏数据经人工修复后，可重新加载尝试读取；应用不会自动重置数据。": {
    "en": "Saving and timing are paused to protect your data. Export the original data first. Reload after storage access is restored or the data is repaired. Nothing will be reset automatically.",
    "ja": "データ保護のため保存と計時を停止しました。まず元のデータを書き出してください。保存権限の復旧またはデータ修復後に再読み込みしてください。自動でリセットされることはありません。"
  },
  "导出主数据原文": {
    "en": "Export original data",
    "ja": "元のデータを書き出す"
  },
  "导出计时原文": {
    "en": "Export original timer data",
    "ja": "元のタイマーデータを書き出す"
  },
  "重新加载": {
    "en": "Reload",
    "ja": "再読み込み"
  },
  "读取或迁移失败：{error}。原有本地内容未更改；若浏览器禁止读取，需先恢复存储权限才能导出。": {
    "en": "Could not load or migrate data: {error}. Local data is unchanged. If storage access is blocked, restore access before exporting.",
    "ja": "データの読み込み・移行に失敗しました：{error}。元のデータは変更していません。保存領域へのアクセスが禁止されている場合、権限を復旧してから書き出してください。"
  },
  "主数据": {
    "en": "Main data",
    "ja": "メインデータ"
  },
  "计时状态": {
    "en": "Timer state",
    "ja": "タイマーの状態"
  },
  "存储错误": {
    "en": "Storage error",
    "ja": "保存エラー"
  },
  "{kind}保存失败（{error}）。本次操作未保存，原有本地数据未清空；请检查空间和存储权限后重试原操作；初始化或计时清理失败时，可重新加载后重试。": {
    "en": "Could not save {kind} ({error}). This change was not saved; existing data is intact. Check storage space and permissions, then retry. Reload if initialization or timer cleanup failed.",
    "ja": "{kind}を保存できませんでした（{error}）。今回の変更は未保存ですが、既存データは残っています。空き容量と保存権限を確認して再試行してください。初期化やタイマー終了処理に失敗した場合は再読み込みしてください。"
  },
  "导出当前数据备份": {
    "en": "Export a backup",
    "ja": "現在のデータをバックアップ"
  },
  "请输入 1–1440 的整数": {
    "en": "Enter a whole number from 1 to 1440",
    "ja": "1〜1440の整数を入力してください"
  },
  "1–1440 分钟，整数": {
    "en": "1–1440 minutes, whole numbers",
    "ja": "1〜1440分（整数）"
  },
  "自定义时间": {
    "en": "Custom time",
    "ja": "時間を指定"
  },
  "{n} 分钟": {
    "en": "{n} min",
    "ja": "{n}分"
  },
  "{n} 秒": {
    "en": "{n} sec",
    "ja": "{n}秒"
  },
  "{minutes} 分钟 {seconds} 秒": {
    "en": "{minutes} min {seconds} sec",
    "ja": "{minutes}分{seconds}秒"
  },
  "可用电脑": {
    "en": "Computer available",
    "ja": "パソコン利用可"
  },
  "不便用电脑": {
    "en": "No computer",
    "ja": "パソコン利用不可"
  },
  "可听音频": {
    "en": "Can listen",
    "ja": "音声を聞ける"
  },
  "不便听音频": {
    "en": "Cannot listen",
    "ja": "音声を聞けない"
  },
  "可出声": {
    "en": "Can speak aloud",
    "ja": "声を出せる"
  },
  "不便出声": {
    "en": "Cannot speak aloud",
    "ja": "声を出せない"
  },
  "可能被打断": {
    "en": "May be interrupted",
    "ja": "中断の可能性あり"
  },
  "当前条件：{conditions}": {
    "en": "Current conditions: {conditions}",
    "ja": "今の状況：{conditions}"
  },
  "没有符合当前条件的活动。": {
    "en": "No activities match your current conditions.",
    "ja": "今の状況に合う活動がありません。"
  },
  "调整条件": {
    "en": "Adjust conditions",
    "ja": "状況を変更"
  },
  "请先选择本次可用时间。": {
    "en": "Choose how much time you have first.",
    "ja": "まず使える時間を選んでください。"
  },
  "进行中的计时数据无效": {
    "en": "Invalid active timer data",
    "ja": "実行中のタイマーデータが無効です"
  },
  "计时任务快照无效": {
    "en": "Invalid timer activity snapshot",
    "ja": "タイマーの活動情報が無効です"
  },
  "无法读取活动计时：{error}。原始计时数据未更改。": {
    "en": "Could not read the timer: {error}. Original timer data is unchanged.",
    "ja": "タイマーを読み込めません：{error}。元のタイマーデータは変更していません。"
  },
  "时间到了，检测到你还没有结束任务，已自动追加 {duration}{details}": {
    "en": "Time is up. Your session is still running, so {duration} was added automatically{details}.",
    "ja": "時間になりました。活動が続いているため、{duration}延長しました{details}。"
  },
  "（{count} 次，每次 {duration}）": {
    "en": " ({count} extensions of {duration} each)",
    "ja": "（{duration}ずつ、{count}回）"
  },
  "活动计时关联的任务信息缺失。原始计时已保留，请导出计时原文后检查。": {
    "en": "The timer's activity information is missing. Original timer data is preserved; export it for review.",
    "ja": "タイマーに紐づく活動情報がありません。元のタイマーデータは保持しています。書き出して確認してください。"
  },
  "计划 {duration}": {
    "en": "Planned {duration}",
    "ja": "予定 {duration}"
  },
  " · 已追加 {duration}": {
    "en": " · Added {duration}",
    "ja": " · 延長 {duration}"
  },
  "时间到了": {
    "en": "Time is up",
    "ja": "時間になりました"
  },
  "已暂停": {
    "en": "Paused",
    "ja": "一時停止中"
  },
  "剩余时间": {
    "en": "Time remaining",
    "ja": "残り時間"
  },
  "{status} {time}，返回开始页的当前计时": {
    "en": "{status} {time}. Return to the current timer",
    "ja": "{status} {time}。現在のタイマーに戻る"
  },
  "继续": {
    "en": "Resume",
    "ja": "再開"
  },
  "暂停": {
    "en": "Pause",
    "ja": "一時停止"
  },
  "结束": {
    "en": "End",
    "ja": "終了"
  },
  "继续 {duration}": {
    "en": "Continue for {duration}",
    "ja": "{duration}続ける"
  },
  "本次活动": {
    "en": "This session",
    "ja": "今回の活動"
  },
  "结束并保存这次记录？": {
    "en": "End and save this session?",
    "ja": "終了して今回の記録を保存しますか？"
  },
  "记录实际投入的时间，活动仍保留，下次可以继续。选择放弃则不保存记录。": {
    "en": "Save the time you spent and keep the activity for next time. Discarding saves no session record.",
    "ja": "実際に取り組んだ時間を保存します。活動は残るので、次回も続けられます。破棄すると記録は保存されません。"
  },
  "删除任务？": {
    "en": "Delete activity?",
    "ja": "活動を削除しますか？"
  },
  "结束本次执行？": {
    "en": "End this session?",
    "ja": "今回の活動を終了しますか？"
  },
  "导入备份？": {
    "en": "Restore a backup?",
    "ja": "バックアップを復元しますか？"
  },
  "放弃本次执行？": {
    "en": "Discard this session?",
    "ja": "今回の活動を破棄しますか？"
  },
  "确定删除这个任务吗？": {
    "en": "Delete this activity?",
    "ja": "この活動を削除しますか？"
  },
  "已经完成本次执行了吗？": {
    "en": "Finished for now?",
    "ja": "今回はここまでにしますか？"
  },
  "用备份替换当前任务、记录和设置？": {
    "en": "Replace activities, history and settings with this backup?",
    "ja": "バックアップで活動・記録・設定を置き換えますか？"
  },
  "确定放弃本次执行吗？": {
    "en": "Discard this session without saving?",
    "ja": "記録を保存せずに破棄しますか？"
  },
  "删除后任务将不再出现在任务库中，已有学习记录仍会保留。建议先导出数据备份。": {
    "en": "The activity will be removed from your library. Past sessions will remain. Consider exporting a backup first.",
    "ja": "活動一覧から削除されますが、過去の記録は残ります。先にバックアップを書き出すことをおすすめします。"
  },
  "确认后记录本次实际用时，任务仍会保留，可以再次执行。": {
    "en": "Save the time you spent. The activity stays in your library for next time.",
    "ja": "実際に取り組んだ時間を保存します。活動は残るので、また取り組めます。"
  },
  "导入前已校验备份结构；现有任务、完成记录、偏好、主题及其他主数据将被替换，兼容保留的旧目标数据也将被替换。当前活动计时保持不变，不随备份导入。": {
    "en": "The backup has been validated. It will replace activities, session history, preferences, appearance and other saved data, including legacy goals. Your current timer will stay unchanged and is not part of the backup.",
    "ja": "バックアップの形式は確認済みです。活動、記録、設定、外観、旧目標を含む保存データを置き換えます。実行中のタイマーはバックアップに含まれず、変更されません。"
  },
  "当前计时不会计入完成记录，任务仍会保留。": {
    "en": "This session will not be recorded. The activity will remain.",
    "ja": "今回の時間は記録されません。活動は残ります。"
  },
  "备份数据将替换当前本地数据。": {
    "en": "The backup will replace your current local data.",
    "ja": "バックアップで現在のローカルデータを置き換えます。"
  },
  "继续计时": {
    "en": "Keep going",
    "ja": "計時を続ける"
  },
  "删除任务": {
    "en": "Delete activity",
    "ja": "活動を削除"
  },
  "✓ 完成本次执行": {
    "en": "✓ Save session",
    "ja": "✓ 今回の記録を保存"
  },
  "确认导入": {
    "en": "Restore backup",
    "ja": "復元する"
  },
  "放弃本次执行": {
    "en": "Discard session",
    "ja": "今回の活動を破棄"
  },
  "导入未完成，原数据未更改：{error}": {
    "en": "Import failed. Original data is unchanged: {error}",
    "ja": "読み込みに失敗しました。元のデータは変更していません：{error}"
  },
  "备份数据已导入。": {
    "en": "Backup restored.",
    "ja": "バックアップを復元しました。"
  },
  "导入未完成，已恢复导入前的数据。": {
    "en": "Import failed. Your previous data has been restored.",
    "ja": "読み込みに失敗しました。読み込み前のデータに戻しました。"
  },
  "导入后的界面同步失败，恢复操作也遇到错误。已停止后续写入；请导出原始主数据并重新加载检查。": {
    "en": "The imported view could not be updated and rollback also failed. Saving is stopped. Export the original data and reload to review it.",
    "ja": "読み込み後の画面更新と復旧に失敗しました。保存を停止しています。元のデータを書き出し、再読み込みして確認してください。"
  },
  "JSON 格式不正确，现有数据未更改。": {
    "en": "Invalid JSON. Existing data is unchanged.",
    "ja": "JSON形式が無効です。既存データは変更していません。"
  },
  "无法读取文件，现有数据未更改。": {
    "en": "Could not read the file. Existing data is unchanged.",
    "ja": "ファイルを読み込めません。既存データは変更していません。"
  },
  "请填写活动名称并检查需要的条件。": {
    "en": "Enter an activity name and check its requirements.",
    "ja": "活動名を入力し、必要な条件を確認してください。"
  },
  "这项活动已不存在，请重新选择。": {
    "en": "This activity no longer exists. Choose another.",
    "ja": "この活動は存在しません。選び直してください。"
  },
  "活动已保存。": {
    "en": "Activity saved.",
    "ja": "活動を保存しました。"
  },
  "开始：{name}": {
    "en": "Start: {name}",
    "ja": "はじめる：{name}"
  },
  "{name}，更多操作": {
    "en": "More actions for {name}",
    "ja": "{name}のその他の操作"
  },
  "未添加说明": {
    "en": "No notes added",
    "ja": "メモはありません"
  },
  "没有找到这项活动。": {
    "en": "No matching activities.",
    "ja": "一致する活動がありません。"
  },
  "显示全部活动": {
    "en": "Show all activities",
    "ja": "すべての活動を表示"
  },
  "开始时间未记录": {
    "en": "Start time not recorded",
    "ja": "開始時刻の記録なし"
  },
  "结束时间未记录": {
    "en": "End time not recorded",
    "ja": "終了時刻の記録なし"
  },
  "已删除任务": {
    "en": "Deleted activity",
    "ja": "削除済みの活動"
  },
  "开始时间": {
    "en": "Started at",
    "ja": "開始時刻"
  },
  "结束时间": {
    "en": "Ended at",
    "ja": "終了時刻"
  },
  "原始计划时长": {
    "en": "Original planned time",
    "ja": "当初の予定時間"
  },
  "累计追加时长": {
    "en": "Total added time",
    "ja": "延長時間の合計"
  },
  "未记录": {
    "en": "Not recorded",
    "ja": "記録なし"
  },
  "实际有效用时": {
    "en": "Time spent",
    "ja": "実際の取り組み時間"
  },
  "累计暂停时长": {
    "en": "Total paused time",
    "ja": "一時停止時間の合計"
  },
  "做了 {count} 次，共 {duration}": {
    "en": "{count} sessions · {duration} total",
    "ja": "{count}回、合計{duration}"
  },
  "今天还没开始。": {
    "en": "Nothing started today yet.",
    "ja": "今日はまだ始めていません。"
  },
  "去开始": {
    "en": "Get started",
    "ja": "はじめる"
  },
  "暂无活动": {
    "en": "No activities yet",
    "ja": "活動はまだありません"
  },
  "语言已切换。": {
    "en": "Language updated.",
    "ja": "言語を変更しました。"
  }
};

const SUPPORTED_LANGUAGES=['zh-CN','en','ja'];
function detectLanguage(languages){
  for(const tag of languages||[]){const base=String(tag).toLowerCase().split('-')[0];if(base==='zh')return 'zh-CN';if(base==='en'||base==='ja')return base}
  return 'en';
}
const browserLanguage=detectLanguage(globalThis.navigator?.languages?.length?navigator.languages:[globalThis.navigator?.language||'zh-CN']);
const defaultLanguage=SUPPORTED_LANGUAGES.includes(globalThis.nativeApp?.defaultLanguage)?globalThis.nativeApp.defaultLanguage:browserLanguage;
let language=defaultLanguage,appliedLanguage=null;
function tr(key,values={}){
  let message=language==='zh-CN'?key:MESSAGES[key]?.[language]??key;
  if(globalThis.nativeApp?.productName&&(key==='现在做什么'||key==='现在做什么，返回开始')){
    const translatedName=language==='zh-CN'?'现在做什么':MESSAGES['现在做什么'][language];
    message=message.replace(translatedName,globalThis.nativeApp.productName);
  }
  return message.replace(/\{(\w+)\}/g,(match,name)=>Object.hasOwn(values,name)?String(values[name]):match);
}
function translateStatic(root=document){
  root.querySelectorAll('[data-i18n]').forEach(el=>el.textContent=tr(el.dataset.i18n));
  for(const attr of ['placeholder','aria-label','title'])root.querySelectorAll('[data-i18n-'+attr+']').forEach(el=>el.setAttribute(attr,tr(el.getAttribute('data-i18n-'+attr))));
}
function applyLanguage(preferred){
  language=SUPPORTED_LANGUAGES.includes(preferred)?preferred:defaultLanguage;
  if(appliedLanguage!==language){translateStatic();document.documentElement.lang=language;document.title=tr('现在做什么');appliedLanguage=language;return true}
  return false;
}
