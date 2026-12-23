/* 語言切換：中文、English、日本語、한국어
   介面文字以中文為原文，畫面更新時自動換成選定的語言。
   # 代表數字，{} 代表會再翻譯一次的詞；譯文可用 $1 $2 改變順序。 */
(function(){
const D=`
寶島牌王|Formosa Card King|宝島カードキング|보물섬 카드왕
載入卡池中…|Loading cards…|カードを読み込み中…|카드를 불러오는 중…
帳號|Account|アカウント|계정
珍奶（體力）|Bubble tea (energy)|タピオカ（スタミナ）|버블티(체력)
金幣|Coins|コイン|코인
關閉聲音|Mute|音を消す|소리 끄기
開啟聲音|Unmute|音を出す|소리 켜기
聲音開關|Sound|サウンド|소리
主選單|Main menu|メインメニュー|메인 메뉴
大廳|Home|ホーム|로비
抽卡|Draw|ガチャ|뽑기
卡冊|Cards|図鑑|카드첩
合成|Fuse|合成|합성
任務|Quests|クエスト|퀘스트
有獎勵可領|Reward ready|報酬あり|보상 받기 가능
發生錯誤，請再試一次|Something went wrong. Please try again.|エラーが発生しました。もう一度お試しください。|오류가 발생했어요. 다시 시도해 주세요.
{}限定卡登場|{} cards are here|{}限定カード登場|{} 한정 카드 등장
到 #/# 為止，每張卡有 #% 機率抽到節慶卡。明年同一時間會再來。|Until #/#, each draw has a #% chance to be a festival card. They return next year.|#/#まで、#%の確率で祭りカードが出ます。来年も同じ時期に登場。|#/#까지 카드마다 #% 확률로 축제 카드가 나와요. 내년에도 돌아와요.
我的卡片|My cards|マイカード|내 카드
主題圖鑑|Collections|テーマ図鑑|테마 도감
不管哪個等級，擁有就算收集到。集滿可以得到專屬稱號，目前完成 #／# 個。|Any tier counts. Complete a set to earn its title. Finished: #/#.|どのランクでも持っていれば収集済み。全部集めると称号がもらえます。達成 #/#。|어떤 등급이든 가지고 있으면 수집 완료. 다 모으면 칭호를 받아요. 완료 #/#.
節慶活動中|Festival now on|開催中の祭り|진행 중인 축제
家鄉縣市|Hometowns|ふるさとの県市|고향 도시
寶島主題|Island themes|宝島テーマ|보물섬 테마
節慶|Festivals|祭り|축제
#／#，稱號「{}」|#/#, title "{}"|#/#、称号「{}」|#/#, 칭호 '{}'
#／#，有獎勵可領|#/#, reward ready|#/#、報酬あり|#/#, 보상 받기 가능
#／#，再 # 種領 # 金幣|#/#, # more for # coins|#/#、あと#種で#コイン|#/#, #종 더 모으면 #코인
已收集 #／# 種|Collected #/#|収集 #/#種|수집 #/#종
已收集 #／# 種。這是節慶卡，活動期間才抽得到|Collected #/#. Festival cards only appear during the event.|収集 #/#種。祭り期間だけ出るカードです。|수집 #/#종. 축제 기간에만 나오는 카드예요.
# 種|# cards|#種|#종
已領|Claimed|受取済|받음
# 金幣|# coins|#コイン|#코인
稱號|Title|称号|칭호
領取 # 金幣|Claim # coins|#コインを受け取る|#코인 받기
取下稱號|Remove title|称号を外す|칭호 해제
使用這個稱號|Use this title|この称号を使う|이 칭호 사용
去合成缺的卡|Fuse missing cards|足りないカードを合成|없는 카드 합성하기
關閉|Close|閉じる|닫기
隨機一種卡|Any card|ランダム|무작위 카드
{}（#／#）|{} (#/#)|{}（#/#）|{} (#/#)
大鼎合成|Fusion Wok|大鍋合成|큰솥 합성
# 張{}換 # 張{}|# {}s make # {}|{2}#枚→{4}#枚|{2} #장 → {4} #장
自動放入|Auto fill|自動で入れる|자동 넣기
下鍋合成|Fuse|合成する|합성하기
想要什麼卡？|Want something specific?|ほしいカードは？|어떤 카드를 원하나요?
指定主題，優先給你還沒有的那一種|Pick a theme. Cards you lack come first.|テーマを選ぶと、未所持のカードが優先されます。|테마를 고르면 없는 카드가 먼저 나와요.
用哪個等級？|Which tier to use?|どのランクを使う？|어떤 등급을 쓸까요?
自動放入會先挑重複的，再挑最弱的。放進去的卡合成後會消失。|Auto fill takes duplicates first, then the weakest. Cards used are gone for good.|自動では重複、次に弱いカードから選びます。使ったカードはなくなります。|자동 넣기는 중복 카드, 약한 카드 순으로 골라요. 사용한 카드는 사라져요.
{}，有 # 張|{}, # owned|{}、#枚所持|{}, #장 보유
上一頁|Prev|前へ|이전
下一頁|Next|次へ|다음
#／#|#/#|#/#|#/#
沒有{}可以放了。|No more {}s to add.|{}はもうありません。|넣을 {}가 없어요.
合成成功！|Fusion success!|合成成功！|합성 성공!
新卡片入手：{}|New card: {}|新カード獲得：{}|새 카드 획득: {}
又多一張：{}|One more: {}|もう1枚：{}|한 장 더: {}
繼續合成|Fuse more|続けて合成|계속 합성
分享|Share|シェア|공유
今日任務|Today's Quests|今日のクエスト|오늘의 퀘스트
今天全部領完了，明天再來。每天半夜 # 點換新任務，漏掉一天也不會損失什麼。|All done for today, see you tomorrow. New quests at midnight; missing a day costs nothing.|今日は全部達成。また明日。毎日深夜0時に更新、休んでも損はありません。|오늘은 모두 완료! 내일 또 만나요. 매일 자정에 바뀌고, 하루 빠져도 손해는 없어요.
全部完成可以拿 # 金幣，剛好抽 # 張。每天半夜 # 點換新任務，漏掉一天也不會損失什麼。|Finish them all for # coins, enough for # draws. New quests at midnight; missing a day costs nothing.|全部達成で#コイン、ちょうど#枚分。毎日深夜0時に更新、休んでも損はありません。|모두 끝내면 #코인, 딱 #장 뽑기. 매일 자정에 바뀌고, 하루 빠져도 손해는 없어요.
已領取|Claimed|受取済|받음
節慶活動|Festival Events|祭りイベント|축제 이벤트
下一個節慶：{}，#/# 到 #/#。|Next festival: {}, #/# to #/#.|次の祭り：{}、#/#から#/#まで。|다음 축제: {}, #/#~#/#.
其他金幣來源|More Ways to Earn Coins|その他のコイン入手法|다른 코인 얻는 법
配對獲勝 # 金幣。# 秒內配不到真人，會改由電腦補位，獲勝 # 金幣，今天已領 #／# 場。|Matched win: # coins. If no one is found in # seconds, a computer steps in for # coins. Claimed today: #/#.|マッチ勝利で#コイン。#秒以内に相手がいなければコンピューターが代役、勝利で#コイン。本日 #/#回。|매칭 승리 #코인. #초 안에 상대가 없으면 컴퓨터가 대신하고 승리 시 #코인. 오늘 #/#회.
主題圖鑑每個可領 # 金幣，排位每週結算最高 # 金幣。|Each collection pays # coins. Weekly rank pays up to # coins.|テーマ図鑑は1つにつき#コイン、ランクの週間報酬は最大#コイン。|테마 도감마다 #코인, 주간 랭크 보상은 최대 #코인.
分|pts|点|점
再 # 分升上「{}」|# more points to reach {}|あと#点で「{}」に昇格|#점 더 얻으면 '{}' 승급
已經是最高等級|You are at the top rank|最高ランクです|최고 랭크예요
還有 # 天 # 小時結算，每週一重新開始。|Settles in #d #h. Resets every Monday.|あと#日#時間で集計。毎週月曜にリセット。|#일 #시간 뒤 정산. 매주 월요일에 초기화돼요.
等級|Tier|ランク|등급
分數|Points|点数|점수
每週獎勵|Weekly reward|週間報酬|주간 보상
配對獲勝 +#，落敗 −#，不會低於 #。電腦補位、好友對戰、單機練習都不計分。|Matched win +#, loss −#, never below #. Computer, friend and practice games don't count.|マッチ勝利 +#、敗北 −#、#未満にはなりません。コンピューター戦・フレンド戦・練習は対象外。|매칭 승리 +#, 패배 −#, # 아래로는 안 내려가요. 컴퓨터전·친구전·연습은 제외.
本週排行榜|This Week's Leaderboard|今週のランキング|이번 주 순위
讀取中…|Loading…|読み込み中…|불러오는 중…
排行榜要正式版才有，試玩版只會記錄你自己的分數。|The leaderboard is only in the live version. The trial only tracks your own points.|ランキングは正式版のみ。体験版では自分の点数だけ記録します。|순위표는 정식판에만 있어요. 체험판은 내 점수만 기록해요.
這週還沒有人上榜，打一場配對就是第一名。|No one is ranked yet. Play one match and you're first.|まだ誰もいません。1戦すれば1位です。|아직 아무도 없어요. 한 판만 하면 1위!
讀不到排行榜：{}|Could not load the leaderboard: {}|ランキングを読み込めません：{}|순위표를 불러올 수 없어요: {}
上週排位結算|Last Week's Rank|先週のランク結果|지난주 랭크 결과
你拿到 # 分，是「{}」|You scored # points: {}|#点で「{}」でした|#점으로 '{}'였어요
獎勵 # 金幣|Reward: # coins|報酬 #コイン|보상 #코인
這週再往上爬|Climb higher this week|今週はもっと上へ|이번 주엔 더 높이!
收下|Collect|受け取る|받기
至少要有 # 張不同的卡才能出戰|You need at least # different cards to battle|対戦には#種類以上のカードが必要です|대전하려면 서로 다른 카드 #장이 필요해요
至少要有 # 張不同的卡才能出戰，先去抽卡吧|You need at least # different cards to battle. Draw some first.|対戦には#種類以上のカードが必要です。まずガチャへ。|대전하려면 서로 다른 카드 #장이 필요해요. 먼저 뽑아 보세요.
好友對戰|Play a Friend|フレンド対戦|친구 대전
開一個房間，把 # 位數房號傳給朋友就能直接對打。這個功能需要連線，正式版上線後才能用。|Open a room and send the #-digit code to a friend. This needs a connection and only works in the live version.|部屋を作り、#桁の番号を友だちに送れば対戦できます。オンライン機能のため正式版のみです。|방을 만들고 #자리 번호를 친구에게 보내면 바로 대전! 온라인 기능이라 정식판에서만 돼요.
知道了|Got it|わかりました|알겠어요
純切磋，沒有金幣也不算排位，每場一樣喝 # 杯珍奶。|Just for fun: no coins, no rank. Costs # bubble teas.|気軽な対戦。コインもランクもなし、タピオカ#杯を使います。|가볍게 한 판. 코인·랭크 없음, 버블티 #잔 소모.
開房間|Open a room|部屋を作る|방 만들기
或輸入朋友的房號|Or enter a friend's code|または友だちの部屋番号を入力|또는 친구의 방 번호 입력
# 位數字|# digits|#桁の数字|숫자 #자리
加入房間|Join room|部屋に入る|방 참가
取消|Cancel|キャンセル|취소
房號是 # 位數字|The room code has # digits|部屋番号は#桁の数字です|방 번호는 숫자 #자리예요
分享這張卡|Share this card|このカードをシェア|이 카드 공유
手機長按圖片、電腦按右鍵，就能存圖或複製。|Long-press on a phone or right-click on a computer to save or copy.|スマホは長押し、PCは右クリックで保存・コピーできます。|휴대폰은 길게 누르고, 컴퓨터는 우클릭해 저장하거나 복사하세요.
傳給朋友|Send to a friend|友だちに送る|친구에게 보내기
下載圖片|Download image|画像をダウンロード|이미지 다운로드
鎮店之寶|Your Best Cards|お店の宝|대표 카드
櫃子還空著，先去戳 # 張免費卡|Your shelf is empty. Grab # free cards!|棚は空っぽ。まず無料の#枚を引こう|진열대가 비었어요. 무료 카드 #장부터!
卡堆 # 張，平均戰力 #|# cards in deck, average power #|デッキ#枚、平均戦力#|카드 더미 #장, 평균 전투력 #
開戰時會從你所有的卡隨機發 # 張，打一張補一張。|You are dealt # random cards from all you own. Play one, draw one.|所持カードからランダムで#枚配られ、1枚出すと1枚補充。|가진 카드 중 무작위 #장을 받고, 한 장 내면 한 장 채워요.
去戳免費的 # 張|Draw your # free cards|無料の#枚を引く|무료 #장 뽑기
配對對戰|Find a Match|マッチ対戦|매칭 대전
贏一場 # 金幣、排位 +#，消耗 # 杯珍奶|Win # coins and rank +#. Uses # bubble teas.|勝利で#コイン・ランク+#、タピオカ#杯|승리 시 #코인·랭크 +#, 버블티 #잔
單機練習|Practice|ひとりで練習|혼자 연습
沒有獎勵，消耗 # 杯珍奶|No rewards. Uses # bubble teas.|報酬なし、タピオカ#杯|보상 없음, 버블티 #잔
排位：{}|Rank: {}|ランク：{}|랭크: {}
玩法規則|How to Play|遊び方|게임 방법
勝|wins|勝|승
敗|losses|敗|패
平手|draws|引き分け|무
已收集|Collected|収集|수집
／# 種|/#|/#種|/#종
珍奶補滿倒數|Tea refills in|タピオカ補充まで|버블티 충전까지
試玩版：配對的對手由電腦扮演，進度只存在這個瀏覽器。|Trial: opponents are played by the computer and progress stays in this browser.|体験版：相手はコンピューター、進行状況はこのブラウザにのみ保存されます。|체험판: 상대는 컴퓨터이고 진행 상황은 이 브라우저에만 저장돼요.
戳戳樂|Poke-a-Card|つつきくじ|콕콕 뽑기
用手指戳開每一格|Poke every hole open|指でつついて開けよう|손가락으로 콕콕 열어요
點卡片看大圖|Tap a card to enlarge|カードをタップで拡大|카드를 누르면 크게 보여요
一次 # 張，從 # 種卡隨機抽出|# at a time, from # cards|1回#枚、#種類からランダム|한 번에 #장, #종 중 무작위
第 # 格|Hole #|#番|#번 칸
戳|Poke|つつく|콕
全部戳開|Open all|全部開ける|모두 열기
免費抽 # 張|# free draws|無料で#枚引く|무료 #장 뽑기
還有 # 張免費|# free left|無料残り#枚|무료 #장 남음
抽 # 張|Draw #|#枚引く|#장 뽑기
還差 # 金幣，再贏 # 場就能抽。|# coins short. # more wins to draw.|あと#コイン。#勝すれば引けます。|#코인 부족. #승 더 하면 뽑을 수 있어요.
看今日任務|See quests|クエストを見る|퀘스트 보기
去對戰|Battle|対戦へ|대전하기
再 # 張內必得金卡以上|Gold or better within # draws|あと#枚以内に金以上確定|#장 안에 금 이상 확정
每張卡的機率|Odds per card|1枚ごとの確率|카드별 확률
先決定等級，再從 # 種卡裡平均抽一種。連續 # 張沒有金卡以上時，第 # 張保證是金卡。金幣只能靠對戰獲得，不能用錢買。|The tier is rolled first, then one of # cards evenly. After # draws without Gold or better, draw # is Gold. Coins are earned by playing, never sold.|まずランク、次に#種類から均等に決まります。#枚連続で金以上が出なければ#枚目は金確定。コインは対戦で獲得、販売はしません。|먼저 등급, 다음에 #종 중 균등하게 정해요. #장 연속 금 이상이 없으면 #번째는 금 확정. 코인은 대전으로만 얻고 판매하지 않아요.
先決定等級，再從 # 種卡裡平均抽一種。連續 # 張沒有金卡以上時，第 # 張保證是金卡。活動期間有 #% 改抽節慶卡，等級機率不變。金幣只能靠對戰獲得，不能用錢買。|The tier is rolled first, then one of # cards evenly. After # draws without Gold or better, draw # is Gold. During events #% become festival cards at the same tier odds. Coins are earned by playing, never sold.|まずランク、次に#種類から均等に決まります。#枚連続で金以上が出なければ#枚目は金確定。期間中は#%が祭りカードに（ランク確率は同じ）。コインは対戦で獲得、販売はしません。|먼저 등급, 다음에 #종 중 균등하게 정해요. #장 연속 금 이상이 없으면 #번째는 금 확정. 축제 기간엔 #%가 축제 카드(등급 확률 동일). 코인은 대전으로만 얻고 판매하지 않아요.
搜尋|Search|検索|검색
找卡名、縣市|Card or place|カード名・地名|카드명, 지역
屬性|Element|属性|속성
類別|Type|種類|분류
範圍|Show|範囲|범위
所有等級|All tiers|全ランク|모든 등급
所有屬性|All elements|全属性|모든 속성
所有類別|All types|全種類|모든 분류
我擁有的|Owned|所持カード|보유 카드
全部圖鑑|All cards|全カード|전체 도감
共 # 種|# cards|全#種|모두 #종
共 # 張不同的卡|# different cards|#種類のカード|서로 다른 카드 #장
沒有符合條件的卡，換個條件試試。|No cards match. Try other filters.|該当するカードがありません。条件を変えてみてください。|조건에 맞는 카드가 없어요. 조건을 바꿔 보세요.
還沒有卡，先去戳戳樂抽幾張吧。|No cards yet. Go draw some!|まだカードがありません。まず引いてみよう。|아직 카드가 없어요. 먼저 뽑아 보세요.
去抽卡|Go draw|ガチャへ|뽑으러 가기
金剋木、木剋土、土剋水、水剋火、火剋金|Metal beats Wood, Wood beats Earth, Earth beats Water, Water beats Fire, Fire beats Metal|金は木に、木は土に、土は水に、水は火に、火は金に強い|금은 목, 목은 토, 토는 수, 수는 화, 화는 금을 이겨요
箭頭＝剋|→ beats|→ に強い|→ 이겨요
一場怎麼打|How a Battle Works|対戦の流れ|대전 진행
不用排牌組。開戰時從你擁有的卡隨機發 # 張，每打出一張，就從卡堆再隨機補一張。用過的卡這一場不會再出現。|No deck building. You are dealt # random cards from all you own; each card you play is replaced by another random one. Used cards never return in the same battle.|デッキ編成は不要。所持カードからランダムで#枚配られ、1枚出すごとに1枚補充。使ったカードはその試合では二度と出ません。|덱을 짤 필요 없어요. 가진 카드 중 무작위 #장을 받고, 한 장 낼 때마다 한 장을 채워요. 쓴 카드는 그 판에 다시 나오지 않아요.
每回合兩邊同時選一張卡和一個戰術，再一起翻開。打到有一方血量歸零為止；同時歸零，剩比較多的人贏。|Each round both sides secretly pick a card and a tactic, then reveal. Play until someone's HP hits zero; if both do, whoever has more left wins.|毎ラウンド、両者が同時にカードと戦術を選んで公開。どちらかのHPが0になるまで続き、同時なら残りが多い方の勝ち。|매 라운드 양쪽이 동시에 카드와 전술을 고르고 함께 공개해요. 한쪽 체력이 0이 될 때까지, 동시에 0이면 더 많이 남은 쪽이 승리.
雙方起始血量相同，由兩人卡堆的平均戰力決定。對手的手牌你看得到屬性，看不到是哪一張。每回合限時 # 秒。|Both start with equal HP, set by the average power of both decks. You can see the elements in your opponent's hand, not the cards. # seconds per round.|開始HPは同じで、両者のデッキの平均戦力で決まります。相手の手札は属性だけ見えます。1ラウンド#秒。|시작 체력은 같고 두 사람 카드의 평균 전투력으로 정해져요. 상대 패는 속성만 보여요. 라운드당 #초.
同一張卡、同一個等級，不管有幾張，在卡堆裡都只算一張。|Copies of the same card and tier count once in your deck.|同じカード・同じランクは何枚あってもデッキでは1枚扱い。|같은 카드, 같은 등급은 몇 장이든 카드 더미에서 한 장으로 쳐요.
三種戰術互相剋制|Three Tactics|三つの戦術|세 가지 전술
強攻|Assault|強攻|강공
防守|Guard|防御|방어
奇襲|Ambush|奇襲|기습
攻擊力 # 倍，自己的防禦只剩 # 倍。剋奇襲。|Attack ×#, your defense drops to ×#. Beats Ambush.|攻撃力#倍、自分の防御は#倍に。奇襲に強い。|공격 #배, 내 방어는 #배로. 기습에 강해요.
防禦力 # 倍，攻擊 # 倍。遇到強攻會用 # 倍反擊。剋強攻。|Defense ×#, attack ×#. Counters Assault at ×#. Beats Assault.|防御力#倍、攻撃#倍。強攻には#倍で反撃。強攻に強い。|방어 #배, 공격 #배. 강공엔 #배로 반격. 강공에 강해요.
攻擊力 # 倍，對手若選防守，直接無視他的防禦。剋防守。|Attack ×#. Ignores defense if the opponent guards. Beats Guard.|攻撃力#倍。相手が防御なら防御力を無視。防御に強い。|공격 #배. 상대가 방어하면 방어력을 무시. 방어에 강해요.
五行相剋|Five Elements|五行の相性|오행 상성
打你剋的屬性，攻擊力變 # 倍；打剋你的屬性，只剩 # 倍。|Hit an element you beat for ×#; hit one that beats you for only ×#.|有利な属性には#倍、不利な属性には#倍になります。|유리한 속성엔 #배, 불리한 속성엔 #배.
七個等級|Seven Tiers|七つのランク|일곱 등급
能力倍率|Power|能力倍率|능력 배율
攻＋守約|ATK+DEF|攻＋守|공+방
抽中機率|Odds|確率|확률
珍奶與金幣|Bubble Tea and Coins|タピオカとコイン|버블티와 코인
珍奶就是體力，上限 # 杯，每場對戰喝掉 # 杯，每到整點自動補滿。|Bubble tea is your energy: up to # cups, # per battle, refilled every hour on the hour.|タピオカはスタミナ。上限#杯、1戦で#杯消費、毎時0分に満タン。|버블티는 체력이에요. 최대 #잔, 한 판에 #잔, 매시 정각에 가득 차요.
配對對戰獲勝拿 # 金幣，平手和落敗沒有。等 # 秒配不到真人會由電腦補位，獲勝 # 金幣，每天最多 # 場。單機練習和好友對戰沒有獎勵。|A matched win pays # coins; draws and losses pay nothing. After # seconds without a player, a computer steps in for # coins, up to # a day. Practice and friend battles have no rewards.|マッチ勝利で#コイン、引き分けと敗北はなし。#秒待っても相手がいなければコンピューターが代役、勝利で#コイン（1日#回まで）。練習とフレンド戦は報酬なし。|매칭 승리 #코인, 무승부와 패배는 없음. #초 동안 상대가 없으면 컴퓨터가 대신하고 승리 시 #코인, 하루 #회까지. 연습과 친구 대전은 보상이 없어요.
# 金幣可以抽 # 張。每日任務一天最多 # 金幣。新帳號送 # 張免費抽卡。|# coins buy # draws. Daily quests pay up to # coins. New accounts get # free draws.|#コインで#枚。デイリークエストは1日最大#コイン。新規アカウントに#枚無料。|#코인으로 #장. 일일 퀘스트는 하루 최대 #코인. 새 계정은 무료 #장.
合成與圖鑑|Fusion and Collections|合成と図鑑|합성과 도감
# 張同等級的卡可以合成 # 張高一級的卡，還能指定主題，優先拿到你沒有的那一種。|# cards of one tier make # of the next. Pick a theme to get cards you lack first.|同じランク#枚で1つ上のランク#枚に。テーマを選べば未所持が優先。|같은 등급 #장으로 한 등급 위 #장을 만들어요. 테마를 고르면 없는 카드가 먼저 나와요.
主題圖鑑有 # 個縣市、# 個寶島主題和 # 個節慶。收集到三分之一、三分之二、全部，分別拿 #、#、# 金幣，集滿再送稱號。|There are # hometowns, # island themes and # festivals. Reach one third, two thirds and all for #, # and # coins, plus a title at the end.|#県市・#テーマ・#の祭りがあります。3分の1、3分の2、全部で#・#・#コイン、全部集めると称号も。|고향 #곳, 테마 #개, 축제 #개. 3분의 1, 3분의 2, 전부 모으면 #, #, #코인, 다 모으면 칭호까지.
保底與節慶|Guarantee and Festivals|確定枠と祭り|확정과 축제
連續 # 張沒有金卡以上，第 # 張保證是金卡，隔天再抽也會接著算。|After # draws without Gold or better, draw # is Gold. The count carries over between days.|#枚連続で金以上が出なければ#枚目は金確定。回数は翌日も引き継ぎます。|#장 연속 금 이상이 없으면 #번째는 금 확정. 횟수는 다음 날에도 이어져요.
春節、元宵、媽祖遶境、端午、中元、中秋、冬至跨年期間，每張卡有 #% 機率換成節慶卡，等級機率不變。節慶卡每年都會回來。|During Lunar New Year, Lantern Festival, Mazu Pilgrimage, Dragon Boat, Ghost Month, Mid-Autumn and Winter Holidays, each draw has a #% chance to be a festival card. They return every year.|春節・元宵・媽祖巡行・端午・中元・中秋・年越しの期間は、#%の確率で祭りカードに。毎年戻ってきます。|설, 원소절, 마조 순례, 단오, 중원, 중추절, 연말 기간엔 #% 확률로 축제 카드가 나와요. 매년 돌아와요.
關於卡池|About the Cards|カードについて|카드 정보
# 種常態卡加 # 種節慶卡：|# regular cards plus # festival cards:|通常カード#種＋祭りカード#種：|일반 카드 #종 + 축제 카드 #종:
景點與鄉鎮資料取自交通部觀光署「景點－觀光資訊資料庫」，古蹟資料取自文化部文化資產局，依政府資料開放授權條款使用。|Place data: Taiwan Tourism Administration open data. Monument data: Bureau of Cultural Heritage, Ministry of Culture. Both under the Open Government Data License.|観光地データは台湾交通部観光署、古跡データは文化部文化資産局のオープンデータを利用しています。|관광지 정보는 타이완 관광서, 고적 정보는 문화부 문화자산국의 공공데이터를 사용했어요.
# 張卡使用真實照片，來自文化部文化資產局、交通部觀光署、各縣市政府與國家風景區管理處的開放資料，以及維基共享資源的自由授權照片。照片經過裁切，點開卡片會標示作者與授權；同名特產共用照片。其他卡面為本遊戲繪製的插圖；名稱中的品牌屬於各自所有人。|# cards use real photos from open data by the Bureau of Cultural Heritage, the Taiwan Tourism Administration, local governments and national scenic areas, plus freely licensed photos on Wikimedia Commons. Photos are cropped; open a card to see its author and license. Same-name specialties share a photo. The rest are illustrations made for this game. Brand names belong to their owners.|#枚のカードは実写真です。文化資産局・観光署・各県市政府・国家風景区管理処のオープンデータ、ウィキメディア・コモンズの自由利用写真を切り抜いて使用し、作者とライセンスはカードを開くと表示されます。同名の特産は写真を共用しています。その他は本作のイラストです。ブランド名は各所有者に帰属します。|카드 #장은 실제 사진이에요. 문화자산국, 관광서, 지방정부, 국가풍경구의 공공데이터, 위키미디어 공용의 자유 이용 사진을 잘라 사용했고, 카드를 열면 저작자와 라이선스가 보여요. 같은 이름의 특산물은 사진을 함께 써요. 나머지는 이 게임의 일러스트예요. 브랜드 이름은 각 소유자의 것입니다.
照片|Photo|写真|사진
彰化縣政府|Changhua County Government|彰化県政府|장화현 정부
花蓮縣政府|Hualien County Government|花蓮県政府|화롄현 정부
基隆市政府|Keelung City Government|基隆市政府|지룽시 정부
臺中市政府|Taichung City Government|台中市政府|타이중시 정부
桃園市政府|Taoyuan City Government|桃園市政府|타오위안시 정부
嘉義市政府|Chiayi City Government|嘉義市政府|자이시 정부
臺東縣政府|Taitung County Government|台東県政府|타이둥현 정부
宜蘭縣政府|Yilan County Government|宜蘭県政府|이란현 정부
南投縣政府|Nantou County Government|南投県政府|난터우현 정부
林業及自然保育署|Forestry and Nature Conservation Agency|林業・自然保育署|임업·자연보육서
日月潭國家風景區管理處|Sun Moon Lake National Scenic Area|日月潭国家風景区管理処|르웨탄 국가풍경구
參山國家風景區管理處|Tri-Mountain National Scenic Area|参山国家風景区管理処|싼산 국가풍경구
大鵬灣國家風景區管理處|Dapeng Bay National Scenic Area|大鵬湾国家風景区管理処|다펑완 국가풍경구
北海岸及觀音山國家風景區管理處|North Coast and Guanyinshan National Scenic Area|北海岸・観音山国家風景区管理処|북해안·관인산 국가풍경구
西拉雅國家風景區管理處|Siraya National Scenic Area|シラヤ国家風景区管理処|시라야 국가풍경구
茂林國家風景區管理處|Maolin National Scenic Area|茂林国家風景区管理処|마오린 국가풍경구
雲嘉南濱海國家風景區管理處|Southwest Coast National Scenic Area|雲嘉南浜海国家風景区管理処|윈자난 해안 국가풍경구
花東縱谷國家風景區管理處|East Rift Valley National Scenic Area|花東縦谷国家風景区管理処|화둥 종곡 국가풍경구
東北角及宜蘭海岸國家風景區管理處|Northeast and Yilan Coast National Scenic Area|東北角・宜蘭海岸国家風景区管理処|동북각·이란 해안 국가풍경구
苗栗縣政府|Miaoli County Government|苗栗県政府|먀오리현 정부
臺北市政府|Taipei City Government|台北市政府|타이베이시 정부
高雄市政府|Kaohsiung City Government|高雄市政府|가오슝시 정부
金門縣政府|Kinmen County Government|金門県政府|진먼현 정부
交通部觀光署|Taiwan Tourism Administration|台湾交通部観光署|타이완 관광서
維基共享資源|Wikimedia Commons|ウィキメディア・コモンズ|위키미디어 공용
照片：{}|Photo: {}|写真：{}|사진: {}
文化部文化資產局|Bureau of Cultural Heritage, Taiwan|台湾文化部文化資産局|타이완 문화부 문화자산국
{}屬性|{}|{}属性|{} 속성
擁有 # 張 {}。|You own # {}.|{2}を#枚所持。|{2} #장 보유.
還沒抽到這張的{}。|You don't have the {} version yet.|このカードの{}はまだ持っていません。|이 카드의 {}는 아직 없어요.
{}，擁有 # 張|{}, # owned|{}、#枚所持|{}, #장 보유
準備房間|Preparing room|部屋を準備中|방 준비 중
正在找對手|Finding an opponent|対戦相手を探しています|상대를 찾는 중
把房號傳給朋友，請他按「好友對戰」輸入|Send this code to a friend and have them enter it under Play a Friend|この番号を友だちに送り、「フレンド対戦」で入力してもらってください|이 번호를 친구에게 보내 '친구 대전'에서 입력하게 하세요
會先找戰力接近的人，已等待|Looking for similar power first. Waited|戦力の近い相手を優先しています。経過|전투력이 비슷한 상대부터 찾아요. 대기
已等待|Waited|経過|대기
秒|s|秒|초
# 秒內沒有真人，就由電腦補位（獎金 #）。|If no one joins in # seconds, a computer steps in (# coins).|#秒以内に相手がいなければコンピューターが代役（#コイン）。|#초 안에 상대가 없으면 컴퓨터가 대신해요(#코인).
現在沒有真人在線上，由電腦補位，獲勝 # 金幣|No players online right now, so a computer steps in. Win for # coins.|今は相手がいないためコンピューターが代役です。勝利で#コイン|지금은 상대가 없어 컴퓨터가 대신해요. 승리 시 #코인
生命 #／#|HP #/#|HP #/#|체력 #/#
對手手牌的屬性|Elements in opponent's hand|相手の手札の属性|상대 패의 속성
第 # 回合|Round #|第#ラウンド|#라운드
卡堆還有 # 張|# cards left|残り#枚|남은 카드 #장
卡堆共 # 張|# cards in deck|デッキ全#枚|카드 더미 #장
發牌中|Dealing|配布中|분배 중
等對手|Waiting|相手待ち|대기 중
出牌|Play|出す|내기
發牌|Dealing|配布|분배
對決|Clash|対決|대결
攻擊最高，但門戶大開|Most attack, wide open|攻撃最大、すきだらけ|최고 공격, 빈틈 많음
擋下傷害，並反擊強攻|Blocks and counters Assault|防いで強攻に反撃|막고 강공에 반격
無視防守，怕被強攻|Ignores Guard, fears Assault|防御無視、強攻に弱い|방어 무시, 강공에 약함
對手的資料不正常，這場不計|Bad data from the opponent. This match doesn't count.|相手のデータが不正です。この試合は無効です。|상대 데이터가 비정상이에요. 이 판은 무효예요.
剋制加成|Advantage|有利|유리
被剋減傷|Resisted|不利|불리
贏了！|You win!|勝利！|승리!
打成平手|It's a draw|引き分け|무승부
輸了|You lose|敗北|패배
對手離線超過 # 秒，算你贏。|Opponent offline for over # seconds. You win.|相手が#秒以上オフラインのため、あなたの勝ち。|상대가 #초 넘게 접속이 끊겨 승리예요.
兩邊同時倒下，血量一模一樣。|Both fell with exactly the same HP.|両者同時に倒れ、HPも同じでした。|둘이 동시에 쓰러졌고 체력도 같아요.
打了 # 回合，剩餘血量 #% 對 #%|# rounds. HP left: #% vs #%|#ラウンド、残りHP #% 対 #%|#라운드, 남은 체력 #% 대 #%
卡片打完了，打了 # 回合，剩餘血量 #% 對 #%|Out of cards after # rounds. HP left: #% vs #%|カード切れ。#ラウンド、残りHP #% 対 #%|카드 소진. #라운드, 남은 체력 #% 대 #%
正在結算獎勵…|Adding up rewards…|報酬を計算中…|보상 계산 중…
練習賽沒有獎勵|No rewards in practice|練習は報酬なし|연습은 보상이 없어요
好友切磋|Friendly match|フレンド戦|친선 대전
再約一場|Rematch|もう一戦|한 판 더
再打一場|Play again|もう一戦|한 판 더
回大廳|Home|ホームへ|로비로
排位維持 # 分|Rank stays at #|ランクは#点のまま|랭크 #점 유지
排位 +#，目前 # 分|Rank +#, now #|ランク +#、現在#点|랭크 +#, 현재 #점
排位 −#，目前 # 分|Rank −#, now #|ランク −#、現在#点|랭크 −#, 현재 #점
升上「{}」！|Promoted to {}!|「{}」に昇格！|'{}' 승급!
有任務完成了，記得去領|A quest is done. Go claim it!|クエスト達成。受け取りを忘れずに。|퀘스트를 완료했어요. 보상을 받으세요!
獲得 # 金幣|Got # coins|#コイン獲得|#코인 획득
今天的補位獎金已經領滿|Today's computer rewards are maxed out|本日のコンピューター戦報酬は上限です|오늘 컴퓨터전 보상을 모두 받았어요
這場沒有獎勵|No reward this time|今回は報酬なし|이번엔 보상이 없어요
對戰中斷了|The battle was interrupted|対戦が中断されました|대전이 중단됐어요
圖片產生失敗，請再試一次|Could not make the image. Please try again.|画像を作れませんでした。もう一度お試しください。|이미지를 만들지 못했어요. 다시 시도해 주세요.
集滿了！獲得 # 金幣和稱號「{}」|Complete! # coins and the title "{}"|コンプリート！#コインと称号「{}」|완성! #코인과 칭호 '{}'
已使用稱號「{}」|Now using "{}"|称号「{}」を使用中|칭호 '{}' 사용 중
已取下稱號|Title removed|称号を外しました|칭호를 해제했어요
已經放滿 # 張了|Already # cards in|もう#枚入っています|이미 #장을 넣었어요
刪除試玩進度？|Delete trial progress?|体験版のデータを削除しますか？|체험 진행을 삭제할까요?
卡片、金幣和暱稱都會清空，無法復原。|Cards, coins and nickname will be erased. This can't be undone.|カード・コイン・ニックネームがすべて消え、元に戻せません。|카드, 코인, 닉네임이 모두 지워지고 되돌릴 수 없어요.
保留進度|Keep it|残す|유지하기
刪除並重來|Delete and restart|削除してやり直す|삭제하고 다시 시작
累計抽了 # 張卡|# cards drawn in total|累計#枚|지금까지 #장 뽑음
稱號「{}」，累計抽了 # 張卡|Title "{}", # cards drawn in total|称号「{}」、累計#枚|칭호 '{}', 지금까지 #장 뽑음
音樂|Music|音楽|음악
音效|Sound|効果音|효과음
語言|Language|言語|언어
刪除試玩進度|Delete trial progress|体験版データを削除|체험 진행 삭제
登出|Sign out|ログアウト|로그아웃
使用 Google 帳號登入|Sign in with Google|Googleでログイン|Google로 로그인
新帳號送 # 張免費抽卡。|New accounts get # free draws.|新規アカウントに#枚無料。|새 계정은 무료 뽑기 #장.
開始試玩|Play the trial|体験版を始める|체험 시작
試玩版不需要登入，進度只存在這個瀏覽器，對手由電腦扮演。|No sign-in needed. Progress stays in this browser and the computer plays your opponents.|ログイン不要。進行状況はこのブラウザに保存、相手はコンピューターです。|로그인이 필요 없어요. 진행은 이 브라우저에 저장되고 상대는 컴퓨터예요.
幫自己取個暱稱|Choose a nickname|ニックネームを決めよう|닉네임을 정하세요
# 到 # 個字，不能跟別人重複|# to # characters, must be unique|#〜#文字、重複不可|#~#자, 중복 불가
就叫這個|That's my name|これに決定|이걸로 할게요
確認中…|Checking…|確認中…|확인 중…
連不上遊戲伺服器：{}|Can't reach the game server: {}|サーバーに接続できません：{}|게임 서버에 연결할 수 없어요: {}
重新載入|Reload|再読み込み|새로고침
路邊攤|Street Stall|屋台|길거리 노점
小吃店|Snack Shop|食堂|분식집
熱炒店|Stir-Fry Joint|熱炒店|볶음집
大排檔|Food Hall|大排檔|포장마차 거리
夜市頭家|Night Market Boss|夜市の店主|야시장 사장
夜市之王|Night Market King|夜市の王|야시장의 왕
白卡|White card|白カード|백 카드
藍卡|Blue card|青カード|청 카드
紅卡|Red card|赤カード|홍 카드
紫卡|Purple card|紫カード|자 카드
銀卡|Silver card|銀カード|은 카드
金卡|Gold card|金カード|금 카드
鑽石卡|Diamond card|ダイヤカード|다이아 카드
白|W|白|백
藍|B|青|청
紅|R|赤|홍
紫|P|紫|자
銀|S|銀|은
金＊|G|金|금
鑽|D|ダ|다
金|Metal|金|금
木|Wood|木|목
水|Water|水|수
火|Fire|火|화
土|Earth|土|토
牌|★|札|패
物品|Item|アイテム|물건
景點|Place|名所|명소
小吃|Street Food|グルメ|먹거리
茶飲|Drink|ドリンク|음료
特產|Specialty|特産|특산물
迷因|Meme|ミーム|밈
事件|Event|出来事|사건
民俗|Folklore|民俗|민속
生態|Wildlife|生き物|생태
山岳|Mountain|山岳|산
鄉鎮|Town|町|마을
古蹟|Monument|古跡|고적
三個任務都領完|Claim all three quests|3つのクエストを受け取る|퀘스트 세 개 모두 받기
配對對戰拿下首勝|Win a matched battle|マッチ対戦で1勝|매칭 대전에서 첫 승
打出 # 張{}屬性卡|Play # {} cards|{2}属性カードを#枚出す|{2} 속성 카드 #장 내기
打出 # 張景點卡|Play # Place cards|名所カードを#枚出す|명소 카드 #장 내기
打出 # 張特產卡|Play # Specialty cards|特産カードを#枚出す|특산물 카드 #장 내기
打完 # 場對戰|Finish # battles|対戦を#回終える|대전 #판 끝내기
合成 # 次卡片|Fuse cards # time|カードを#回合成|카드 #번 합성
戰術剋制對手 # 次|Beat the opponent's tactic # times|戦術で#回勝る|전술로 상대를 #번 이기기
用剋制屬性攻擊 # 次|Attack with element advantage # times|有利属性で#回攻撃|유리한 속성으로 #번 공격
用奇襲出牌 # 次|Use Ambush # times|奇襲を#回使う|기습 #번 쓰기
用強攻出牌 # 次|Use Assault # times|強攻を#回使う|강공 #번 쓰기
用防守出牌 # 次|Use Guard # times|防御を#回使う|방어 #번 쓰기
卡片太少了，合成後會不夠上場，先多抽一些|Too few cards. You couldn't battle after fusing. Draw more first.|カードが足りません。合成すると対戦できなくなります。|카드가 너무 적어요. 합성하면 대전을 못 해요. 먼저 더 뽑으세요.
手上沒有這張卡|That card isn't in your hand|手札にないカードです|손에 없는 카드예요
暱稱只能用中文、注音、英文、數字和底線|Use letters, numbers and underscores only (Chinese, Japanese and Korean are fine)|使えるのは日本語・中国語・韓国語・英数字・アンダーバーのみです|한글, 한자, 가나, 영문, 숫자, 밑줄만 쓸 수 있어요
暱稱只能用中文、英文、日文、韓文、數字和底線|Use letters, numbers and underscores only (Chinese, Japanese and Korean are fine)|使えるのは日本語・中国語・韓国語・英数字・アンダーバーのみです|한글, 한자, 가나, 영문, 숫자, 밑줄만 쓸 수 있어요
暱稱最多 # 個字|# characters at most|#文字までです|최대 #자예요
暱稱至少 # 個字|At least # characters|#文字以上にしてください|최소 #자예요
有卡片已經不在背包裡|Some cards are no longer in your bag|所持していないカードがあります|가방에 없는 카드가 있어요
珍奶不夠了，整點會補滿 # 杯|Out of bubble tea. Refills to # on the hour.|タピオカ不足です。毎時0分に#杯まで補充。|버블티가 부족해요. 정각에 #잔으로 채워져요.
要先集滿這個主題|Complete this collection first|先にこの図鑑を完成させてください|먼저 이 테마를 완성하세요
這個主題現在不能指定|That theme isn't available now|今はこのテーマを選べません|지금은 이 테마를 고를 수 없어요
這個任務還不能領|This quest isn't finished yet|まだ受け取れません|아직 받을 수 없는 퀘스트예요
還沒收集到這個階段|You haven't reached this stage yet|まだこの段階に達していません|아직 이 단계에 도달하지 못했어요
金幣不夠，去對戰或解任務賺一點吧|Not enough coins. Battle or finish quests to earn more.|コインが足りません。対戦やクエストで稼ごう。|코인이 부족해요. 대전이나 퀘스트로 모아 보세요.
鑽石卡已經是最高級|Diamond is already the top tier|ダイヤは最高ランクです|다이아가 최고 등급이에요
要放 # 張同等級的卡|Add # cards of the same tier|同じランクを#枚入れてください|같은 등급 #장을 넣으세요
好友對戰要在正式版才能用|Friend battles only work in the live version|フレンド対戦は正式版のみです|친구 대전은 정식판에서만 돼요
這個暱稱已經有人用了，換一個吧|That nickname is taken. Try another.|そのニックネームは使われています|이미 사용 중인 닉네임이에요
伺服器拒絕了這個動作，請重新整理再試|The server refused this. Reload and try again.|サーバーに拒否されました。再読み込みしてください。|서버가 거부했어요. 새로고침 후 다시 시도하세요.
找不到這個房號，請朋友確認房間還開著|Room not found. Ask your friend to check it's still open.|部屋が見つかりません。友だちに確認してください。|방을 찾을 수 없어요. 친구에게 방이 열려 있는지 확인하세요.
正在找這個房間|Looking for the room|部屋を探しています|방을 찾는 중
正在結算上一場|Settling the last match|前の試合を集計中|이전 판 정산 중
瀏覽器擋住了登入視窗，請允許彈出視窗後再試|The browser blocked the sign-in window. Allow pop-ups and try again.|ログイン画面がブロックされました。ポップアップを許可してください。|로그인 창이 차단됐어요. 팝업을 허용하고 다시 시도하세요.
登入視窗被關掉了，再按一次就可以|The sign-in window was closed. Press again.|ログイン画面が閉じられました。もう一度押してください。|로그인 창이 닫혔어요. 다시 눌러 주세요.
等朋友加入|Waiting for your friend|友だちを待っています|친구를 기다리는 중
網路不穩，請稍後再試|Unstable connection. Try again shortly.|通信が不安定です。しばらくしてからお試しください。|네트워크가 불안정해요. 잠시 후 다시 시도하세요.
這個網址還沒加到 Firebase 的授權網域|This address isn't in Firebase's authorized domains yet|このアドレスはFirebaseの承認済みドメインにありません|이 주소는 아직 Firebase 승인 도메인에 없어요
雙方戰果不一致，這場不計獎勵|Results didn't match. No reward this time.|両者の結果が一致せず、報酬はありません。|양쪽 결과가 달라 보상이 없어요.
{}（電腦）|{} (CPU)|{}（CPU）|{} (컴퓨터)
巷口阿伯|Corner Uncle|路地のおじさん|골목 아저씨
夜市小霸王|Night Market Bully|夜市の小覇王|야시장 꼬마대장
珍奶加倍甜|Extra Sweet Boba|激甘タピオカ|꿀단 버블티
廟口老大|Temple Boss|廟の親分|사당 형님
藍白拖飛俠|Slipper Hero|サンダル仮面|슬리퍼 영웅
柑仔店老闆|Corner Shop Owner|駄菓子屋の店主|구멍가게 사장
騎樓貓奴|Arcade Cat Servant|軒下の猫の下僕|처마밑 냥집사
鹽酥雞大師|Popcorn Chicken Master|塩酥鶏の達人|옌수지 달인
末班區間車|Last Local Train|終電の区間車|막차 완행열차
三缺一|One Short for Mahjong|麻雀あと一人|마작 한 명 부족
半糖去冰|Half Sugar No Ice|甘さ半分氷なし|반당 얼음빼고
颱風天泛舟|Typhoon Rafter|台風ラフティング|태풍 래프팅
補位阿伯|Stand-in Uncle|代役おじさん|대타 아저씨
臺北市|Taipei City|台北市|타이베이시
新北市|New Taipei City|新北市|신베이시
基隆市|Keelung City|基隆市|지룽시
桃園市|Taoyuan City|桃園市|타오위안시
新竹市|Hsinchu City|新竹市|신주시
新竹縣|Hsinchu County|新竹県|신주현
苗栗縣|Miaoli County|苗栗県|먀오리현
臺中市|Taichung City|台中市|타이중시
彰化縣|Changhua County|彰化県|장화현
南投縣|Nantou County|南投県|난터우현
雲林縣|Yunlin County|雲林県|윈린현
嘉義市|Chiayi City|嘉義市|자이시
嘉義縣|Chiayi County|嘉義県|자이현
臺南市|Tainan City|台南市|타이난시
高雄市|Kaohsiung City|高雄市|가오슝시
屏東縣|Pingtung County|屏東県|핑둥현
宜蘭縣|Yilan County|宜蘭県|이란현
花蓮縣|Hualien County|花蓮県|화롄현
臺東縣|Taitung County|台東県|타이둥현
澎湖縣|Penghu County|澎湖県|펑후현
金門縣|Kinmen County|金門県|진먼현
連江縣|Matsu Islands|連江県|롄장현
夜市小吃|Night Market Eats|夜市グルメ|야시장 먹거리
手搖人生|Bubble Tea Life|ドリンク人生|버블티 인생
高山十二峰|Twelve High Peaks|高山十二峰|고산 열두 봉
#年度迷因|Memes of #|#年ミーム|#년 밈
鐵道迷|Railfan|鉄道ファン|철도 마니아
柑仔店童年|Corner Shop Childhood|駄菓子屋の思い出|구멍가게 추억
伴手禮盒|Souvenir Box|お土産ギフト|기념품 상자
陣頭與神明|Parades and Gods|祭りと神々|행렬과 신들
寶島特有種|Island Natives|宝島の固有種|보물섬 고유종
國民生活用品|Everyday Icons|国民的日用品|국민 생활용품
春節|Lunar New Year|春節|설날
元宵|Lantern Festival|元宵節|원소절
媽祖遶境|Mazu Pilgrimage|媽祖巡行|마조 순례
端午|Dragon Boat Festival|端午|단오
中元|Ghost Festival|中元|중원절
中秋|Mid-Autumn|中秋|중추절
冬至跨年|Winter Holidays|冬至・年越し|동지·연말
天龍國民|Capital Citizen|天龍国の民|수도 시민
環狀線旅人|Loop Line Traveler|環状線の旅人|순환선 여행자
雨都船長|Rainy Port Captain|雨の都の船長|비의 도시 선장
埤塘守護者|Pond Guardian|ため池の守り人|저수지 수호자
風城騎士|Windy City Knight|風の城の騎士|바람도시 기사
九降風行者|Autumn Wind Walker|九降風の旅人|가을바람 나그네
山城浪人|Mountain Town Ronin|山の町の浪人|산골 떠돌이
大肚山車神|Hill Racing God|大肚山の走り屋|다두산 레이서
肉圓判官|Ba-wan Judge|バーワン審判|바완 심판관
雲海管理員|Sea of Clouds Keeper|雲海の管理人|운해 관리인
濁水溪大俠|Zhuoshui River Hero|濁水渓の大侠|줘수이강 협객
火雞肉飯通|Turkey Rice Expert|七面鳥飯の通|칠면조 덮밥 박사
神木知己|Friend of Giant Trees|神木の親友|신목의 벗
府城早餐王|Breakfast King|府城の朝食王|아침식사의 왕
港都頭家|Harbor City Boss|港町の親方|항구도시 사장
國境之南|South of the Border|国境の南|국경의 남쪽
噶瑪蘭浪花|Kavalan Wave|クバランの波|카발란 파도
縱谷逐風者|Valley Wind Chaser|縦谷の風追い人|골짜기 바람꾼
第一道曙光|First Light|最初の曙光|첫 햇살
菊島漁夫|Penghu Fisher|菊島の漁師|국화섬 어부
風獅爺之友|Friend of Wind Lions|風獅爺の友|풍사야의 친구
追淚人|Blue Tears Chaser|藍眼涙を追う人|푸른 눈물 추적자
夜市美食家|Night Market Gourmet|夜市の美食家|야시장 미식가
半糖少冰|Half Sugar Less Ice|甘さ半分氷少なめ|반당 얼음조금
百岳登頂者|Hundred Peaks Climber|百岳登頂者|백악 등정자
今年最強暗號|Code of the Year|今年最強の合言葉|올해 최강 암호
末代站長|Last Stationmaster|最後の駅長|마지막 역장
巷口孩子王|King of the Alley|路地のガキ大将|골목대장
送禮達人|Gift Master|贈り物の達人|선물의 달인
廟口總幹事|Temple Manager|廟の総幹事|사당 총무
野生代言人|Voice of the Wild|野生の代弁者|야생 대변인
藍白拖戰士|Slipper Warrior|青白サンダル戦士|슬리퍼 전사
新年頭彩|New Year Jackpot|新年の大当たり|새해 대박
花燈狀元|Lantern Champion|花灯の状元|꽃등 장원
起駕先鋒|Pilgrimage Vanguard|巡行の先鋒|순례 선봉
划龍舟舵手|Dragon Boat Helm|龍舟の舵取り|용선 키잡이
普渡主委|Ghost Feast Chair|普度の委員長|보도제 위원장
烤肉總舖師|BBQ Head Chef|焼肉の総料理長|바비큐 총주방장
跨年守夜人|New Year Night Watch|年越しの夜番|새해 파수꾼
攻|ATK|攻|공
守|DEF|守|방
{}，{}，{}屬性，攻擊#，防禦#|{}, {}, {}, attack #, defense #|{}、{}、{}属性、攻撃#、防御#|{}, {}, {} 속성, 공격 #, 방어 #
{} 的{}|{}'s {}|{}の{}|{}의 {}
`;
const LS=['zh','en','ja','ko'],TAG={zh:'zh-Hant',en:'en',ja:'ja',ko:'ko'},NAME={zh:'中文',en:'English',ja:'日本語',ko:'한국어'};
const NUM=/\d[\d,]*(?:\.\d+)?/g,exact=new Map(),pats=[];
const rx=s=>s.replace(/[.*+?^$()|[\]\\]/g,'\\$&');
for(const l of D.trim().split('\n')){const p=l.split('|');if(p[0].includes('{}'))pats.push([new RegExp('^'+rx(p[0]).replace(/#/g,'(\\d[\\d,]*(?:\\.\\d+)?)').replace(/\{\}/g,'(.+?)')+'$'),p]);else exact.set(p[0],p)}
pats.sort((a,b)=>b[1][0].length-a[1][0].length);
let li=0;const names={};
/* 把 # 和 {} 依序填回去；{2} 代表原文第 2 個佔位 */
const fill=(t,v)=>{let i=0;const used=new Set();[...t.matchAll(/\{(\d)\}/g)].forEach(m=>used.add(+m[1]-1));return t.replace(/\{(\d)\}|#|\{\}/g,(m,d)=>{if(d)return v[d-1];while(used.has(i))i++;return v[i++]??''})};
function tr(s,l=li){if(!l||s==null)return s;s=String(s);const a=s.match(/^\s*/)[0],z=s.match(/\s*$/)[0],k=s.trim();if(!k||!/[\u3000-\u9fff\uff00-\uffef]/.test(k))return s;
  const n=[],h=k.replace(NUM,m=>(n.push(m),'#')),e=exact.get(k)||exact.get(h);if(e)return a+fill(e[l],n)+z;
  const w=names[l]&&names[l].get(k);if(w)return a+w+z;
  for(const[r,p]of pats){const m=r.exec(k);if(m){const v=m.slice(1).map(x=>tr(x,l));if(p[0].startsWith('#')||p[0]!=='{} 的{}')return a+fill(p[l],v)+z;return a+fill(p[l],v)+z}}
  return s}
/* ---- 自動翻譯畫面 ---- */
const miss=new Set(),src=new WeakMap(),AT=['aria-label','title','placeholder','alt'];
const skip=e=>!e||e.closest('.card,.el,[translate=no],script,style');
function text(n){const o=src.get(n);let zh=n.data;if(o&&o.out===zh)zh=o.zh;const p=n.parentElement;if(skip(p))return;const out=tr(zh);if(li&&out===zh&&/[\u4e00-\u9fff]/.test(zh))miss.add(zh.trim());src.set(n,{zh,out});if(n.data!==out)n.data=out}
function attrs(e){for(const a of AT){if(!e.hasAttribute(a))continue;const key=a+'\u0000',m=src.get(e)||{},v=e.getAttribute(a),o=m[key],zh=o&&o.out===v?o.zh:v,out=tr(zh);if(li&&out===zh&&/[\u4e00-\u9fff]/.test(zh))miss.add(zh);m[key]={zh,out};src.set(e,m);if(v!==out)e.setAttribute(a,out)}}
function walk(r){if(r.nodeType===3)return text(r);if(r.nodeType!==1)return;const w=document.createTreeWalker(r,5);let n=r;while(n){n.nodeType===3?text(n):attrs(n);n=w.nextNode()}}
const mo=new MutationObserver(L=>{if(!li&&!mo.dirty)return;for(const m of L){if(m.type==='childList')m.addedNodes.forEach(walk);else if(m.type==='characterData')text(m.target);else attrs(m.target)}});
const watch=()=>mo.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:AT});
/* ---- 卡片 ---- */
const load=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>no(Error('網路不穩，請稍後再試'));document.head.append(s)});
const pack=()=>li?window['CARD_'+LS[li].toUpperCase()]:null;
const name=i=>{const p=pack();return p&&p[i]?p[i][0]:CARD_ROWS[i][0]},desc=i=>{const p=pack();return p&&p[i]?p[i][1]:CARD_ROWS[i][8]};
const G={en:{金:'<svg viewBox="0 0 20 20"><path d="M6 5h8l3 10H3Z" fill="#fff"/></svg>',木:'<svg viewBox="0 0 20 20"><path d="M4 16Q3 5 16 4q1 12-9 11l5-6" fill="#fff"/></svg>',水:'<svg viewBox="0 0 20 20"><path d="M10 2q7 8 5 12-2 4-5 4t-5-4q-2-4 5-12Z" fill="#fff"/></svg>',火:'<svg viewBox="0 0 20 20"><path d="M11 1q0 4 3 7t2 6q-1 5-6 5t-6-5q0-3 2-5 1 2 2 2 0-6 3-10Z" fill="#fff"/></svg>',土:'<svg viewBox="0 0 20 20"><path d="M1 16l6-10 4 5 2-3 6 8Z" fill="#fff"/></svg>'},ko:{金:'금',木:'목',水:'수',火:'화',土:'토'}};
const glyph=e=>(G[LS[li]]||{})[e]||e;
async function set(l,save=true){const i=Math.max(0,LS.indexOf(l));if(i&&!window['CARD_'+LS[i].toUpperCase()])await load(`lang-${LS[i]}.js`);
  li=i;if(i&&!names[i]){const m=new Map();window['CARD_'+LS[i].toUpperCase()].forEach((x,j)=>m.set(CARD_ROWS[j][0],x[0]));names[i]=m}
  document.documentElement.lang=TAG[LS[i]];document.title=tr('寶島牌王');if(save)try{localStorage.setItem('baodao-lang',LS[i])}catch(e){}
  mo.dirty=true;walk(document.body)}
const first=()=>{const q=new URLSearchParams(location.search).get('lang');if(LS.includes(q))return q;try{const s=localStorage.getItem('baodao-lang');if(LS.includes(s))return s}catch(e){}for(const n of navigator.languages||[navigator.language||'']){const p=n.slice(0,2).toLowerCase();if(LS.includes(p))return p}return'zh'};
window.LANG={miss,tr,set,name,desc,glyph,first,watch,list:LS,label:NAME,get now(){return LS[li]}};
})();
