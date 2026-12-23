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
鎮店之寶|Star Picks|看板カード|간판 카드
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
要先集滿這個主題|Complete this set first|先にこのテーマを集めてください|먼저 이 테마를 완성하세요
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
挑戰|Play|挑戦|도전
吃飽|Full Belly|満腹|든든함
出牌後回復血量，等於這張卡防禦力的 #%|After playing, heal #% of this card's DEF|出した後、このカードの防御の#%ぶんHP回復|낸 뒤 이 카드 방어력의 #%만큼 체력 회복
提神|Pick-Me-Up|シャキッと|정신 번쩍
下一張卡的攻擊力 +#%|Your next card gets ATK +#%|次のカードの攻撃力+#%|다음 카드 공격력 +#%
產地直送|Farm Fresh|産地直送|산지 직송
攻擊力 +#%|ATK +#%|攻撃力+#%|공격력 +#%
順手|Handy|お手軽|손에 착
攻擊力 +#%，被對手的屬性剋制時，攻擊力不會變低|ATK +#%, and no ATK loss when your element is countered|攻撃力+#%。属性で不利でも攻撃力が下がらない|공격력 +#%, 속성이 불리해도 공격력이 줄지 않음
美景|Fine View|絶景|절경
受到的傷害 −#%|Damage taken −#%|受けるダメージ−#%|받는 피해 −#%
百年不倒|Unshaken|百年不倒|백년 불변
防禦力 +#%|DEF +#%|防御力+#%|방어력 +#%
靠山|Bedrock|後ろ盾|든든한 산
防禦力 +#%，防守時把受到傷害的 #% 還給對手|DEF +#%. When guarding, return #% of damage taken|防御力+#%。防御時、受けたダメージの#%を返す|방어력 +#%, 방어 시 받은 피해의 #%를 되돌려 줌
禁止打擾|Do Not Disturb|お静かに|방해 금지
讓對手這張卡的技能失效，防禦力 +#%|Cancels the opposing card's skill, DEF +#%|相手のこのカードのスキルを無効化、防御力+#%|상대 카드의 스킬을 무효화, 방어력 +#%
鄉親|Neighbors|ご近所さん|동네 사람
攻擊力 +#%，同鄉連線的加成變成 # 倍|ATK +#%, Hometown Link bonus ×#|攻撃力+#%、同郷コンボの効果が#倍|공격력 +#%, 동향 연계 보너스 #배
有拜有保佑|Blessed|ご加護|신령의 가호
血量剩一半以下時，攻擊力 +#%|At half HP or less, ATK +#%|HPが半分以下のとき攻撃力+#%|체력이 절반 이하면 공격력 +#%
上頭條|Headline|トップ記事|헤드라인
奇襲時，攻擊力 +#%|When ambushing, ATK +#%|奇襲のとき攻撃力+#%|기습일 때 공격력 +#%
暴走|Gone Wild|暴走|폭주
攻擊力隨機變成 # 到 # 倍|ATK randomly becomes ×# to ×#|攻撃力がランダムで#〜#倍になる|공격력이 무작위로 #~#배가 됨
過節|Holiday|お祭り気分|명절 기분
攻擊力 +#%，並回復血量，等於防禦力的 #%|ATK +#%, and heal #% of DEF|攻撃力+#%、防御の#%ぶんHP回復|공격력 +#%, 방어력의 #%만큼 체력 회복
觸發同鄉連線 # 次|Trigger Hometown Link # times|同郷コンボを#回発動|동향 연계 #번 발동
夜市不歸路打贏 # 攤|Beat # stalls in Night Market Run|夜市サバイバルで#屋台に勝つ|야시장 서바이벌에서 #판 승리
{}屬性的攻擊力 +#%|{} cards: ATK +#%|{}属性の攻撃力+#%|{} 속성 공격력 +#%
{}的攻擊力 +#%|{}: ATK +#%|{}の攻撃力+#%|{} 공격력 +#%
{}卡的攻擊力 +#%|{} cards: ATK +#%|{}カードの攻撃力+#%|{} 카드 공격력 +#%
每回合雙方各失去 #% 血量|Both sides lose #% HP each round|毎ラウンド両者ともHPを#%失う|매 라운드 양쪽 모두 체력 #% 감소
同鄉連線的加成變成 # 倍|Hometown Link bonus ×#|同郷コンボの効果が#倍|동향 연계 보너스 #배
關主每回合回復 #% 血量|The boss heals #% HP each round|ボスは毎ラウンドHPを#%回復|보스가 매 라운드 체력 #% 회복
關主的血量 +#%|Boss HP +#%|ボスのHP+#%|보스 체력 +#%
關主的攻擊力 +#%|Boss ATK +#%|ボスの攻撃力+#%|보스 공격력 +#%
關主的防禦力 +#%|Boss DEF +#%|ボスの防御力+#%|보스 방어력 +#%
# 回合內沒打倒關主就算輸|You lose if the boss stands after # rounds|#ラウンド以内に倒せないと負け|#라운드 안에 못 이기면 패배
雙方的卡片技能都失效|All card skills are disabled|両者のカードスキルが無効|양쪽 카드 스킬 모두 무효
關主會摸清你常用的戰術|The boss learns your favorite tactics|ボスがあなたの得意な戦術を読んでくる|보스가 자주 쓰는 전술을 읽어냄
雙方的技能效果變成 # 倍|All skill effects ×#|両者のスキル効果が#倍|양쪽 스킬 효과 #배
雨傘大隊長|Captain Umbrella|雨傘大隊長|우산 대장
捷運站長|Metro Stationmaster|MRTの駅長|지하철 역장
天燈師傅|Sky Lantern Master|ランタン職人|천등 장인
埤塘守門員|Pond Keeper|ため池の番人|저수지 지킴이
擂茶阿婆|Lei Cha Granny|擂茶おばあちゃん|레이차 할머니
九降風先生|Mr. Autumn Gale|九降風さん|가을바람 선생
草莓園主|Strawberry Farmer|いちご園の主|딸기밭 주인
糕餅掌櫃|Pastry Shopkeeper|菓子屋の番頭|과자점 주인장
肉圓老闆娘|Meatball Boss Lady|肉圓屋の女将|러우위안 사장님
茶山達人|Tea Hill Expert|茶山の達人|차밭 달인
布袋戲班主|Puppet Troupe Head|布袋劇の座長|인형극 단장
火雞肉飯頭手|Turkey Rice Chef|七面鳥飯の料理長|칠면조덮밥 주방장
阿里山站長|Alishan Stationmaster|阿里山の駅長|아리산 역장
府城總舖師|Tainan Banquet Chef|台南の宴席料理長|타이난 잔치 요리사
港都船長|Harbor Captain|港町の船長|항구 선장
黑鮪魚漁夫|Bluefin Fisherman|クロマグロ漁師|참다랑어 어부
熱氣球駕駛|Balloon Pilot|熱気球パイロット|열기구 조종사
太魯閣嚮導|Taroko Guide|タロコの案内人|타이루거 가이드
三星蔥農|Sanxing Scallion Farmer|三星ネギ農家|싼싱 파 농부
仙人掌冰頭家|Cactus Ice Boss|サボテンアイス屋の主|선인장 아이스크림 사장
坑道守衛|Tunnel Guard|坑道の衛兵|갱도 수비대
風獅爺|Wind Lion God|風獅爺|풍사야
大火快炒|High Heat|強火で一気に|센 불 볶음
加厚鐵板|Thick Griddle|厚い鉄板|두꺼운 철판
帆布雨棚|Canvas Awning|テントの屋根|천막 지붕
來碗熱湯|Hot Soup|熱いスープ|뜨끈한 국물
馬上回復 #% 血量|Heal #% HP now|すぐにHPを#%回復|즉시 체력 #% 회복
加大份量|Supersize|大盛り|곱빼기
血量上限 +#%，並回復同樣的量|Max HP +#%, and heal that much|最大HP+#%、同じ量を回復|최대 체력 +#%, 같은 양 회복
插上大吸管|Big Straw|極太ストロー|왕빨대
造成傷害的 #% 變成回血|Heal #% of damage dealt|与えたダメージの#%を回復|준 피해의 #%만큼 회복
免費續杯|Free Refill|おかわり無料|무료 리필
每回合回復 #% 血量|Heal #% HP each round|毎ラウンドHPを#%回復|매 라운드 체력 #% 회복
搶頭香|First in Line|一番乗り|첫 손님
每攤第一回合攻擊力 +#%|First round of each stall: ATK +#%|各屋台の1ラウンド目、攻撃力+#%|판마다 첫 라운드 공격력 +#%
大聲吆喝|Loud Pitch|呼び込み|호객 소리
穩住攤位|Hold the Stall|屋台を守れ|자리 지키기
鑽小巷|Back Alley|裏路地|골목길
獨門醬料|Secret Sauce|秘伝のタレ|비법 소스
卡片技能效果 +#%|Skill effects +#%|スキル効果+#%|스킬 효과 +#%
老鄉相挺|Hometown Pals|同郷の絆|고향 친구
同鄉連線的加成 +#%|Hometown Link bonus +#%|同郷コンボの効果+#%|동향 연계 보너스 +#%
金字招牌|Golden Sign|金看板|금간판
免洗筷|Chopsticks|割り箸|나무젓가락
冰塊加滿|Extra Ice|氷たっぷり|얼음 가득
炭火全開|Full Charcoal|炭火全開|숯불 활활
陶鍋慢燉|Clay Pot|土鍋でじっくり|뚝배기 끓이기
套圈圈阿姨|Ring Toss Auntie|輪投げおばさん|고리 던지기 아줌마
射氣球少年|Balloon Dart Kid|風船ダーツ少年|풍선 다트 소년
臭豆腐伯|Uncle Stinky Tofu|臭豆腐おじさん|취두부 아저씨
撈魚小弟|Goldfish Boy|金魚すくいの少年|금붕어 뜨기 소년
彈珠台高手|Pinball Ace|パチンコ名人|핀볼 고수
地瓜球姐姐|Sweet Potato Ball Sis|さつまいもボールのお姉さん|고구마볼 누나
牛排鐵板哥|Steak Griddle Guy|鉄板ステーキ兄さん|철판 스테이크 형
木瓜牛奶嬸|Papaya Milk Aunt|パパイヤミルクおばさん|파파야우유 이모
香腸骰子王|Sausage Dice King|ソーセージ賭けの王|소시지 주사위왕
夜市管委會主委|Market Committee Chair|夜市管理委員長|야시장 관리위원장
第 # 攤|Stall #|#軒目|#번째 판
環島冠軍|Island Champion|一周チャンピオン|일주 챔피언
夜市傳說|Night Market Legend|夜市の伝説|야시장의 전설
全勤里長|Perfect Attendance Chief|皆勤の里長|개근 이장
環島闖關全部過關|Clear every stage of Island Tour|島一周ツアーを全クリア|섬 일주 스테이지 전부 클리어
累計簽到 # 天|Check in # days total|累計#日ログイン|누적 출석 #일
今天已經簽到了|Already checked in today|今日はもう押しました|오늘은 이미 출석했어요
今天的殘局已經解過了|Today's puzzle is already done|今日の問題は解答済みです|오늘의 퍼즐은 이미 풀었어요
這週已經幫縣市加過分，下週一才能換|You already scored for a county this week. Switch on Monday.|今週はもう得点済み。変更は月曜から。|이번 주엔 이미 점수를 냈어요. 월요일부터 바꿀 수 있어요.
已經是最高星數|Already at max stars|すでに最大の星です|이미 최고 별이에요
材料還不夠|Not enough material|素材が足りません|재료가 부족해요
找朋友的影子要在正式版才能用|Finding a friend's shadow needs the full version|友だちの影さがしは正式版で使えます|친구 그림자 찾기는 정식판에서 쓸 수 있어요
找不到這個暱稱|No player with that name|その名前は見つかりません|그 닉네임을 찾을 수 없어요
這是你自己|That's you|それはあなたです|본인이에요
他還沒有影子，請他上線一次|No shadow yet. Ask them to log in once.|まだ影がありません。一度ログインしてもらってください。|아직 그림자가 없어요. 한 번 접속해 달라고 하세요.
自動放入會先挑重複的，再挑最弱的。放進去的卡合成後會消失。鎮店之寶和升過星的卡不會出現在這裡。|Auto fill takes duplicates first, then the weakest. Cards used are gone for good. Star Picks and starred cards are not listed.|自動では重複、次に弱いカードから選びます。使ったカードはなくなります。看板カードと星つきカードは出ません。|자동 넣기는 중복, 약한 카드 순으로 골라요. 사용한 카드는 사라져요. 간판 카드와 별 단 카드는 나오지 않아요.
上週縣市對抗結算|Last Week's County Battle|先週の県市対抗の結果|지난주 고향 대항전 결과
{}第 # 名，你貢獻了 # 分|{} ranked #. You gave # pts.|{}は#位、あなたの貢献は#点|{} #위, 내 기여 #점
這週再一起衝|Go again this week|今週もがんばろう|이번 주도 함께해요
環島集章|Island Stamps|島一周スタンプ|섬 일주 도장
累計簽到 # 天，今天已經蓋章了|# days total. Stamped today.|累計#日。今日は押しました|누적 #일. 오늘은 찍었어요
累計簽到 # 天，今天已經蓋章了，第 # 圈|# days total. Stamped today. Lap #|累計#日。今日は押しました。#周目|누적 #일. 오늘은 찍었어요. #바퀴째
今天是第 # 天|Today is day #|今日は#日目|오늘은 #일째
今天是第 # 天，第 # 圈|Today is day #, lap #|今日は#日目、#周目|오늘은 #일째, #바퀴째
+# 抽|+# draws|+#回|+#뽑기
每天的金幣越來越多，環島一圈後再往上加。漏簽只會晚一天到，不會歸零。|Coins grow every day, and again after each lap. Missing a day only delays you. It never resets.|コインは毎日増え、一周するとさらにアップ。休んでも遅れるだけで、リセットされません。|코인은 매일 늘고 한 바퀴 돌면 더 올라요. 빠져도 하루 늦어질 뿐 초기화되지 않아요.
蓋章，領 # 金幣|Stamp for # coins|押して#コイン|도장 찍고 #코인 받기
晚點再說|Later|あとで|나중에
第 # 天，獲得 # 金幣和 # 張免費抽卡|Day #: # coins and # free draws|#日目：#コインと無料ガチャ#枚|#일째: #코인과 무료 뽑기 #장
第 # 天，獲得 # 金幣|Day #: # coins|#日目：#コイン|#일째: #코인
基隆|Keelung|基隆|지룽
臺北|Taipei|台北|타이베이
新北|New Taipei|新北|신베이
桃園|Taoyuan|桃園|타오위안
苗栗|Miaoli|苗栗|먀오리
臺中|Taichung|台中|타이중
彰化|Changhua|彰化|장화
南投|Nantou|南投|난터우
雲林|Yunlin|雲林|윈린
臺南|Tainan|台南|타이난
高雄|Kaohsiung|高雄|가오슝
屏東|Pingtung|屏東|핑둥
臺東|Taitung|台東|타이둥
花蓮|Hualien|花蓮|화롄
宜蘭|Yilan|宜蘭|이란
澎湖|Penghu|澎湖|펑후
連江|Lienchiang|連江|롄장
金門|Kinmen|金門|진먼
竹市|Hsinchu C.|竹市|신주시
竹縣|Hsinchu Co.|竹県|신주현
嘉市|Chiayi C.|嘉市|자이시
嘉縣|Chiayi Co.|嘉県|자이현
選一個縣市|Pick a county|県市を選ぶ|고향 선택
縣市對抗賽|County Battle|県市対抗戦|고향 대항전
選一個縣市代表出戰，每週一結算。|Pick a county to represent. Results every Monday.|代表する県市を選ぼう。毎週月曜に結果発表。|대표할 고향을 고르세요. 매주 월요일 결산.
你代表{}，這週貢獻 # 分，今天 #／#|You represent {}. This week # pts, today #/#|{}代表。今週#点、今日#/#|{} 대표. 이번 주 #점, 오늘 #/#
代表縣市（開始得分後，這週就不能換）|County (locked for the week once you score)|代表する県市（得点すると今週は変更不可）|대표 고향(점수를 내면 이번 주엔 변경 불가)
配對獲勝 # 分、落敗 # 分，補位、影子、闖關獲勝和殘局、簽到各 # 分，夜市每攤 # 分。前三名縣市裡貢獻滿 # 分的人，各得 #、#、# 金幣。|Match win # pts, loss #. CPU, shadow or stage wins, puzzle and check-in # each, each night stall #. In the top three counties, players with # pts or more get #, # or # coins.|対戦の勝利#点、敗北#点。CPU・影・ステージの勝利、詰めカード、ログインは各#点、夜市は1軒#点。上位3県市で#点以上貢献した人に#、#、#コイン。|매칭 승리 #점, 패배 #점. 컴퓨터·그림자·스테이지 승리, 퍼즐, 출석은 각 #점, 야시장은 판마다 #점. 상위 세 고향에서 #점 이상 기여하면 #, #, #코인.
各縣市排名要正式版才有，試玩版只會記錄你自己的分數。|County rankings need the full version. The trial only tracks your own points.|県市ランキングは正式版のみ。体験版は自分の点数だけ記録します。|고향 순위는 정식판에만 있어요. 체험판은 내 점수만 기록해요.
這週還沒有縣市得分，第一分等你來拿。|No county has scored yet. Be the first.|今週はまだ得点なし。最初の1点を取ろう。|아직 점수를 낸 고향이 없어요. 첫 점수를 내 보세요.
讀不到排名：{}|Couldn't load rankings: {}|ランキングを読み込めません：{}|순위를 불러올 수 없어요: {}
這週代表{}出戰|Representing {} this week|今週は{}代表です|이번 주는 {} 대표예요
卡堆 # 張，戰力 #|# cards, power #|カード#枚、戦力#|카드 #장, 전투력 #
每場開局保證摸到一張有「寶」字的卡，其他隨機發。|You always open with one of the marked cards. The rest are random.|開始時、「寶」マークのカードが必ず1枚来ます。残りはランダム。|시작할 때 ★ 표시 카드가 반드시 한 장 나와요. 나머지는 무작위.
寶|★|寶|★
更換鎮店之寶|Change Star Picks|看板カードを変える|간판 카드 바꾸기
每日簽到|Daily Check-in|毎日ログイン|매일 출석
第 # 天完成|Day # done|#日目 完了|#일째 완료
領 # 金幣|Get # coins|#コイン|#코인 받기
每日殘局|Daily Puzzle|今日の詰めカード|오늘의 퍼즐
今天解過了|Done today|今日は解答済み|오늘 완료
最高 # 金幣|Up to # coins|最大#コイン|최대 #코인
夜市不歸路|Night Market Run|夜市サバイバル|야시장 서바이벌
今天 #／# 金幣|Today #/# coins|今日 #/#コイン|오늘 #/#코인
環島闖關|Island Tour|島一周ツアー|섬 일주 도전
#／# 關|#/# stages|#/#ステージ|#/# 스테이지
排位與縣市對抗|Ranks & Counties|ランクと県市対抗|랭크·고향 대항전
升星|Add Star|星アップ|별 올리기
設為鎮店之寶|Set as Star Pick|看板カードにする|간판 카드로 설정
取下鎮店之寶|Remove Star Pick|看板カードから外す|간판 카드 해제
已設為鎮店之寶，開局有機會摸到|Set as a Star Pick|看板カードに設定しました|간판 카드로 설정했어요
已取下|Removed|外しました|해제했어요
最多 # 張，每場開局保證摸到其中一張。沒有自己選，就用戰力最高的 # 張。|Up to #. You always open with one of them. If you pick none, your # strongest are used.|最大#枚。開始時に必ず1枚来ます。選ばない場合は戦力の高い#枚になります。|최대 #장. 시작할 때 한 장이 반드시 나와요. 고르지 않으면 가장 강한 #장을 써요.
點上面的卡取下，點下面的卡換上。想用的不在這裡，可以到卡冊點開那張卡設定。|Tap a card above to remove it, or below to add it. For other cards, open them in Cards.|上のカードをタップで外す、下をタップで追加。ほかのカードは図鑑から設定できます。|위 카드를 누르면 빼고, 아래를 누르면 넣어요. 다른 카드는 카드첩에서 설정하세요.
完成|Done|完了|완료
升到 # 星|Upgrade to +#|星#にする|별 #개로 올리기
攻擊 # →|ATK # →|攻撃 # →|공격 # →
防禦 # →|DEF # →|防御 # →|방어 # →
材料 #／#|Material #/#|素材 #/#|재료 #/#
等級越高的材料點數越多，同名的卡算 # 倍。用掉的卡會消失，鎮店之寶和升過星的卡不會列出來。|Higher tiers give more points, and the same card counts ×#. Used cards are gone. Star Picks and starred cards are not listed.|高ランクほど点数が高く、同じカードは#倍。使ったカードは消えます。看板カードと星つきは表示されません。|등급이 높을수록 점수가 크고 같은 카드는 #배. 쓴 카드는 사라져요. 간판·별 카드는 나오지 않아요.
沒有可以當材料的卡。|No cards to use as material.|素材にできるカードがありません。|재료로 쓸 카드가 없어요.
材料還不夠，先多抽一些卡|Not enough material. Draw more cards first.|素材が足りません。先にカードを引きましょう。|재료가 부족해요. 카드를 더 뽑아 보세요.
升星成功！|Star added!|星アップ成功！|별 올리기 성공!
現在是 # 星，攻守各多 #%|Now +#: ATK and DEF up #%|星#つ、攻守とも+#%|별 #개, 공격·방어 +#%
繼續升星|Add another|さらに星アップ|계속 올리기
同鄉連線|Hometown Link|同郷コンボ|동향 연계
接著打{}的卡會同鄉連線|Next card from {} triggers Hometown Link|次に{}のカードで同郷コンボ|다음에 {} 카드를 내면 동향 연계
技能失效|Skill cancelled|スキル無効|스킬 무효
再挑戰一次|Challenge again|もう一度挑戦|다시 도전
回影子清單|Back to shadows|影の一覧へ|그림자 목록으로
今天還沒簽到，可以領 # 金幣|Not checked in yet: # coins waiting|今日はまだです。#コインもらえます|아직 출석 전이에요. #코인을 받을 수 있어요
累計簽到 # 天，明天可以領 # 金幣|# days total. Tomorrow: # coins|累計#日。明日は#コイン|누적 #일. 내일은 #코인
# 縣市各有一位關主和特殊規則。目前 #／# 關，#／# 顆星。|# counties, each with a boss and special rules. Now #/# stages, #/# stars.|#県市それぞれにボスと特別ルール。現在#/#ステージ、星#/#。|#개 고향마다 보스와 특별 규칙이 있어요. 현재 #/# 스테이지, 별 #/#.
前往第 # 關|Go to stage #|ステージ#へ|#스테이지로
挑戰三顆星|Go for three stars|星3つに挑戦|별 3개 도전
血量不回滿，一攤一攤打下去，每贏一攤選一個強化。最高紀錄 # 攤，今天已領 #／# 金幣。|Your HP carries over from stall to stall. Pick a boost after each win. Best: # stalls. Today #/# coins.|HPは持ち越し。1軒勝つごとに強化を選びます。最高#軒、今日#/#コイン。|체력이 이어져요. 이길 때마다 강화를 하나 골라요. 최고 #판, 오늘 #/#코인.
繼續第 # 攤|Continue at stall #|#軒目から続ける|#번째 판부터 계속
開始擺攤|Start the run|はじめる|시작하기
全台玩家今天面對同一副牌，只有一次機會。對手的牌全部攤開，看你怎麼解。|Everyone gets the same hand today, with one try. The opponent's plays are all shown. How will you solve it?|今日は全員が同じ手札で一発勝負。相手の手はすべて公開。どう解く？|오늘은 모두 같은 패로 단 한 번 도전해요. 상대 수는 전부 공개. 어떻게 풀까요?
開始解題|Solve it|問題を解く|문제 풀기
開打|Fight|対戦|대결
影子對戰|Shadow Duel|影バトル|그림자 대전
挑戰其他玩家的卡堆，由電腦代打，對方不用在線上。|Face other players' cards, played by the computer. They don't need to be online.|ほかのプレイヤーのカードにCPU操作で挑戦。相手がオフラインでもOK。|다른 플레이어의 카드에 도전해요. 컴퓨터가 대신 플레이해서 상대가 없어도 돼요.
挑選對手|Pick an opponent|相手を選ぶ|상대 고르기
至少要有 # 張不同的卡才能挑戰，先去抽卡吧。|You need at least # different cards. Draw some first.|#種類以上のカードが必要です。先にガチャへ。|서로 다른 카드가 #장 이상 필요해요. 먼저 뽑으러 가요.
挑戰稱號|Challenge titles|チャレンジ称号|도전 칭호
# 顆星|# stars|星#つ|별 #개
從基隆出發繞一圈，再跳島到金門。每拿到一顆新的星，領 # 金幣。|Start in Keelung, circle the island, then hop to Kinmen. Each new star pays # coins.|基隆から島を一周し、最後は金門へ。新しい星1つにつき#コイン。|지룽에서 출발해 섬을 돌고 진먼까지. 새 별 하나마다 #코인.
第 # 關|Stage #|ステージ#|#스테이지
過前一關才能挑戰|Clear the previous stage first|前のステージをクリアしてください|이전 스테이지를 먼저 깨세요
回挑戰|Back to Play|チャレンジへ|도전으로
★ 打倒關主|★ Beat the boss|★ ボスを倒す|★ 보스 쓰러뜨리기
★ 剩下一半以上的血量|★ Finish with half your HP or more|★ HPを半分以上残す|★ 체력 절반 이상 남기기
★ # 回合內獲勝|★ Win within # rounds|★ #ラウンド以内に勝つ|★ #라운드 안에 승리
關主的卡有一半來自{}，容易同鄉連線。你收集的卡越多，闖關血量越高，目前 +#%。|Half the boss's cards are from {}, so expect Hometown Links. The more cards you collect, the more HP you get here. Now +#%.|ボスのカードの半分は{}産で、同郷コンボが出やすいです。集めたカードが多いほどHPアップ、現在+#%。|보스 카드의 절반은 {} 출신이라 동향 연계가 잘 나와요. 카드를 많이 모을수록 체력이 늘어요. 현재 +#%.
出發|Go|出発|출발
消耗 # 杯珍奶|Costs # teas|タピオカ#杯|버블티 #잔
過關！|Cleared!|クリア！|클리어!
沒過關|Not this time|クリアならず|실패
回合到了，關主還站著。|Time's up and the boss still stands.|時間切れ。ボスはまだ立っています。|라운드 종료. 보스가 아직 서 있어요.
打了 # 回合|# rounds|#ラウンド|#라운드
這關的星星之前拿過了|You already had these stars|この星は獲得済みです|이미 받은 별이에요
換個戰術或先把卡升級再來|Try other tactics, or level up your cards first|戦術を変えるか、カードを強化してから再挑戦|전술을 바꾸거나 카드를 강화해서 다시 와요
環島完成！可以到挑戰頁換上稱號「環島冠軍」|Tour complete! Wear the title "Island Champion" from the Play page.|島一周達成！チャレンジ画面で称号「一周チャンピオン」が使えます。|섬 일주 완료! 도전 화면에서 칭호 '일주 챔피언'을 쓸 수 있어요.
下一關|Next stage|次のステージ|다음 스테이지
再打一次|Try again|もう一度|다시 하기
回地圖|Back to map|マップへ|지도로
血量一路帶下去，不會自動回滿|HP carries over and does not refill|HPは持ち越し、自動回復なし|체력은 이어지고 저절로 차지 않아요
每贏一攤，三個強化選一個|Pick one of three boosts after each win|1軒勝つごとに3つから強化を選ぶ|이길 때마다 강화 셋 중 하나 선택
隨時可以收攤領錢，打輸只拿一半|Cash out any time. Lose and you keep half.|いつでも終了してコイン獲得。負けると半分|언제든 접고 코인을 받아요. 지면 절반만
越後面的攤越強，每 # 攤有一個大魔王|Stalls get tougher, with a big boss every #|進むほど強くなり、#軒ごとに大ボス|갈수록 강해지고 #판마다 대마왕 등장
出發時喝 # 杯珍奶，之後每攤都不用。今天還能領 # 金幣，領滿後仍可以挑戰紀錄。|A run costs # teas in total. You can still earn # coins today, and chase records after that.|開始時にタピオカ#杯、その後は不要。今日はあと#コイン。上限後も記録に挑戦できます。|시작할 때 버블티 #잔, 이후엔 무료. 오늘 #코인 더 받을 수 있고, 다 받아도 기록 도전은 가능해요.
贏了 +# 金幣|Win: +# coins|勝てば+#コイン|이기면 +#코인
第 # 攤打贏了|Stall # cleared|#軒目に勝利|#번째 판 승리
累積 # 金幣，血量 #／#|# coins so far, HP #/#|合計#コイン、HP #/#|누적 #코인, 체력 #/#
選一個強化，繼續第 # 攤|Pick a boost for stall #|強化を選んで#軒目へ|강화를 골라 #번째 판으로
選一個強化，繼續第 # 攤（大魔王）|Pick a boost for stall # (big boss)|強化を選んで#軒目へ（大ボス）|강화를 골라 #번째 판으로(대마왕)
收攤，領 # 金幣|Cash out # coins|ここで終了、#コイン|접고 #코인 받기
這攤沒撐住|Knocked out|ここまで|여기까지
收攤|Closed up|店じまい|장사 끝
今晚打贏 # 攤|# stalls won tonight|今夜は#軒に勝利|오늘 밤 #판 승리
刷新個人紀錄！|New personal best!|自己ベスト更新！|개인 신기록!
最高紀錄 # 攤|Best: # stalls|最高記録 #軒|최고 기록 #판
今天的夜市金幣已經領滿|You've earned all of today's night market coins|今日の夜市コインは上限です|오늘 야시장 코인은 다 받았어요
沒有金幣，下次早點收攤|No coins. Cash out sooner next time.|コインなし。次は早めに終了を。|코인이 없어요. 다음엔 일찍 접어요.
解鎖稱號「夜市傳說」，可以到挑戰頁換上。|Title "Night Market Legend" unlocked. Wear it from the Play page.|称号「夜市の伝説」を獲得。チャレンジ画面で使えます。|칭호 '야시장의 전설' 획득. 도전 화면에서 쓸 수 있어요.
再擺一次|Run again|もう一度|한 번 더
每日殘局 ##|Daily Puzzle No. #|今日の詰めカード 第#問|오늘의 퍼즐 #번
今天解過了，半夜 # 點換新題目。|Done for today. New puzzle at midnight.|今日は解答済み。深夜0時に新しい問題。|오늘은 완료. 자정에 새 문제가 나와요.
把 # 張卡排好順序，再決定每張的戰術。打完 # 回合，剩餘血量贏越多越好。|Order your # cards and pick a tactic for each. After # rounds, win by as much HP as you can.|#枚のカードの順番と戦術を決めます。#ラウンド後のHP差が大きいほど高評価。|카드 #장의 순서와 전술을 정하세요. #라운드 뒤 체력 차이가 클수록 좋아요.
對手會這樣出|The opponent will play|相手の手|상대가 낼 카드
你的出牌順序|Your order|あなたの順番|내 순서
戰術|Tactic|戦術|전술
切換戰術|Change tactic|戦術を切り替え|전술 바꾸기
手牌|Hand|手札|손패
攤牌|Reveal|勝負|공개
一天只有一次機會|One try per day|1日1回だけ|하루 한 번뿐
這題用到的技能|Skills in this puzzle|この問題のスキル|이 문제에 나온 스킬
雙方血量都是 #。連續打同縣市的卡會同鄉連線，攻擊力 +#%。血量歸零也會打完 # 回合。|Both sides have # HP. Two cards in a row from one county trigger Hometown Link, ATK +#%. All # rounds are played even at zero HP.|両者のHPは#。同じ県市のカードを続けると同郷コンボで攻撃力+#%。HPが0でも#ラウンド続きます。|양쪽 체력은 #. 같은 고향 카드를 연달아 내면 동향 연계로 공격력 +#%. 체력이 0이어도 #라운드까지 진행해요.
{} 級，最佳解！|Grade {}: best solution!|{}ランク、最適解！|{}등급, 최적의 답!
{} 級，贏過 #% 的打法|Grade {}: better than #% of all plays|{}ランク、全手順の#%を上回る|{}등급, 모든 수의 #%보다 좋음
最佳解！沒有更好的打法了|Best solution! Nothing beats it.|最適解！これ以上の手はありません|최적의 답! 더 좋은 수는 없어요
贏過 #% 的打法|Better than #% of all plays|全手順の#%を上回る|모든 수의 #%보다 좋음
你領先 # 血量，最佳解領先 #|You led by # HP. The best leads by #.|あなたのリードは#、最適解は#|내 리드 #, 최적의 답은 #
你落後 # 血量，最佳解領先 #|You trailed by # HP. The best leads by #.|あなたは#の負け越し、最適解は#リード|내가 # 뒤졌고, 최적의 답은 # 리드
分享文字|Text to share|共有テキスト|공유할 글
複製結果給朋友|Copy result|結果をコピー|결과 복사
已經複製，貼到 LINE 或 Threads 就能分享|Copied. Paste it anywhere to share.|コピーしました。LINEやThreadsに貼って共有できます。|복사했어요. LINE이나 Threads에 붙여 넣어 공유하세요.
請長按上面的文字複製|Press and hold the text above to copy|上の文字を長押ししてコピーしてください|위 글을 길게 눌러 복사하세요
影子是其他玩家公開的一部分卡片。打贏拿 # 金幣，和電腦補位合計每天 # 場，今天已領 # 場。|A shadow is a sample of another player's cards. A win pays # coins, up to # a day shared with CPU matches. Claimed today: #.|影はほかのプレイヤーのカードの一部です。勝つと#コイン、CPU戦と合わせて1日#回まで。今日は#回獲得。|그림자는 다른 플레이어 카드의 일부예요. 이기면 #코인, 컴퓨터 대전과 합쳐 하루 #번. 오늘 #번 받음.
朋友的暱稱|Friend's name|友だちの名前|친구 닉네임
輸入朋友的暱稱|Enter a friend's name|友だちの名前を入力|친구 닉네임 입력
找影子|Find|さがす|찾기
試玩版的影子由電腦產生，正式版才是真的玩家。|Trial shadows are made by the computer. The full version uses real players.|体験版の影はCPUが作ったものです。正式版では本物のプレイヤーです。|체험판 그림자는 컴퓨터가 만든 거예요. 정식판은 진짜 플레이어예요.
讀不到影子：{}|Couldn't load shadows: {}|影を読み込めません：{}|그림자를 불러올 수 없어요: {}
戰力 #，比你強|Power #, stronger than you|戦力#、あなたより強い|전투력 #, 나보다 강함
戰力 #，比你弱|Power #, weaker than you|戦力#、あなたより弱い|전투력 #, 나보다 약함
戰力 #，跟你差不多|Power #, about even|戦力#、ほぼ互角|전투력 #, 비슷함
夜市最高 # 攤|Night market best: #|夜市の最高 #軒|야시장 최고 #판
現在還沒有其他玩家的影子，過一陣子再來看看。|No shadows yet. Check back later.|まだ影がありません。また後で見てください。|아직 그림자가 없어요. 나중에 다시 와 주세요.
影子|Shadow|影|그림자
不用排牌組。開戰時從你擁有的卡隨機發 # 張，其中一張保證是鎮店之寶。每打出一張，就從卡堆再隨機補一張，用過的卡這一場不會再出現。|No deck building. You're dealt # random cards from your collection, one of them a Star Pick. Each time you play a card you draw another. Used cards don't return this match.|デッキ編成は不要。持っているカードから#枚が配られ、1枚は必ず看板カードです。1枚出すごとに1枚補充。使ったカードはその試合では出ません。|덱을 짤 필요 없어요. 가진 카드 중 #장을 무작위로 받고, 그중 한 장은 반드시 간판 카드예요. 한 장 낼 때마다 한 장을 뽑고, 쓴 카드는 그 판에 다시 나오지 않아요.
雙方起始血量相同，由兩人的戰力決定。戰力看卡堆平均和鎮店之寶。對手的手牌你看得到屬性，看不到是哪一張。每回合限時 # 秒。|Both start with equal HP, set by both players' power. Power comes from your card average and your Star Picks. You can see the elements in your opponent's hand, not the cards. # seconds per round.|両者のHPは同じで、2人の戦力で決まります。戦力はカードの平均と看板カードから計算。相手の手札は属性だけ見えます。1ラウンド#秒。|시작 체력은 같고 두 사람의 전투력으로 정해져요. 전투력은 카드 평균과 간판 카드로 계산해요. 상대 손패는 속성만 보여요. 라운드당 #초.
卡片技能|Card Skills|カードスキル|카드 스킬
每個類別有自己的技能，打出來就會發動。|Every category has its own skill, triggered when played.|カテゴリごとにスキルがあり、出すと発動します。|분류마다 고유 스킬이 있고, 내면 발동해요.
接著打出跟上一張同縣市的卡，攻擊力 +#%。可以連線的手牌會有「同鄉」標記。|Play a card from the same county as your last one for ATK +#%. Cards that qualify are marked "Home".|前のカードと同じ県市のカードを続けて出すと攻撃力+#%。対象の手札には「同郷」マークがつきます。|바로 전 카드와 같은 고향 카드를 내면 공격력 +#%. 해당 카드에는 '동향' 표시가 떠요.
鎮店之寶與升星|Star Picks and Stars|看板カードと星アップ|간판 카드와 별 올리기
選 # 張愛卡當鎮店之寶，每場開局保證摸到其中一張。|Choose # favorite cards as Star Picks. You always open with one of them.|お気に入り#枚を看板カードに。開始時に必ず1枚来ます。|좋아하는 카드 #장을 간판 카드로. 시작할 때 한 장이 반드시 나와요.
用多餘的卡當材料可以幫卡片升星，每顆星攻守各 +#%，最多 # 顆。等級越高的材料點數越多，同名的卡算 # 倍。|Spend spare cards to add stars. Each star gives ATK and DEF +#%, up to #. Higher tiers give more points, and the same card counts ×#.|余ったカードを素材に星を増やせます。星1つで攻守+#%、最大#つ。高ランクほど点数が高く、同じカードは#倍。|남는 카드를 재료로 별을 올려요. 별마다 공격·방어 +#%, 최대 #개. 등급이 높을수록 점수가 크고 같은 카드는 #배.
挑戰模式|Challenge Modes|チャレンジモード|도전 모드
環島闖關有 # 關，每顆新的星 # 金幣。夜市不歸路每天最多領 # 金幣，每日殘局依成績給 # 到 # 金幣。影子對戰獲勝 # 金幣，和電腦補位合計每天 # 場。|Island Tour has # stages, # coins per new star. Night Market Run pays up to # coins a day. The Daily Puzzle pays # to # by grade. Shadow wins pay # coins, up to # a day shared with CPU matches.|島一周ツアーは#ステージ、新しい星1つで#コイン。夜市サバイバルは1日最大#コイン、詰めカードは成績により#〜#コイン。影バトルの勝利は#コイン、CPU戦と合わせて1日#回まで。|섬 일주는 #스테이지, 새 별마다 #코인. 야시장은 하루 최대 #코인, 퍼즐은 성적에 따라 #~#코인. 그림자 승리는 #코인, 컴퓨터 대전과 합쳐 하루 #번.
簽到與縣市對抗|Check-in and County Battle|ログインと県市対抗|출석과 고향 대항전
第 # 天簽到 # 金幣，之後每天多 #，第 # 天 #。繞完一圈後每圈再多 #，最多加到 #。第 #、#、# 天各送 # 張免費抽卡。漏簽不歸零。|Day # pays # coins, then # more each day. Day # pays #. Each full lap adds # more, up to #. Days #, # and # also give # free draws. Missing a day never resets you.|#日目は#コイン、以後毎日+#、#日目は#。一周ごとに+#、最大+#。#・#・#日目は無料ガチャ#枚つき。休んでもリセットなし。|#일째 #코인, 이후 매일 +#, #일째 #. 한 바퀴마다 +#, 최대 +#. #·#·#일째엔 무료 뽑기 #장. 빠져도 초기화되지 않아요.
選一個縣市代表出戰，打對戰和挑戰都會加分，每人每天最多 # 分，每週一結算。|Pick a county to represent. Matches and challenges earn points, up to # per person per day. Results every Monday.|代表する県市を選び、対戦やチャレンジで得点。1人1日最大#点、毎週月曜に結果発表。|대표 고향을 고르고 대전과 도전으로 점수를 내요. 1인당 하루 최대 #점, 매주 월요일 결산.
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
