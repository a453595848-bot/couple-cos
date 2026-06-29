const STORAGE_KEYS = {
  age: "aidirector.ageConfirmed",
  saved: "aidirector.savedScripts",
  generated: "aidirector.generatedScripts",
  profiles: "aidirector.profiles",
  selectedMaleProfile: "aidirector.selectedMaleProfile",
  selectedFemaleProfile: "aidirector.selectedFemaleProfile"
};

const hardLines = ["未成年", "血腥伤害", "真实违法行为", "真实非自愿"];

const tones = [
  "慢热拉扯",
  "服务照顾",
  "专业指导",
  "权力压迫",
  "身份反差",
  "禁忌偷感",
  "偶遇暧昧",
  "羞耻紧张"
];

const avoidOptions = [
  "不要强制感",
  "不要出轨感",
  "不要羞辱",
  "不要粗口",
  "不要公共场景",
  "不要医疗护理",
  "不要太直接",
  "不要制服身份"
];

const scriptLibrary = [
  {
    id: "spa-night",
    tone: "服务照顾",
    theme: "上门服务",
    title: "上门 SPA",
    roles: "按摩师 x 加班后的客人",
    place: "21:00 / 女生家客厅",
    tagline: "一次上门服务，从肩颈放松开始。",
    cover: "xhs-cover-SPA.webp",
    scene: "21:00，女生家客厅。窗帘半合，客厅只开了一盏暖色落地灯。她刚加完班，肩颈酸痛，预约的上门 SPA 准时敲门。",
    people: "她是疲惫又嘴硬的客人，他是年轻、克制、手法很稳的按摩师。两个人都知道这只是一次服务，但距离从第一下触碰开始慢慢变得不一样。",
    openingTitle: "剧情开场：确认放松",
    opening: [
      "按摩师：（把热毛巾搭在掌心，声音放低）今晚肩颈很紧，先别硬撑。",
      "客人：（偏过头，假装轻松）只是加班太久，没什么。",
      "按摩师：（停了一下）那我会慢一点。你不舒服，就直接说停。"
    ],
    developmentTitle: "剧情发展：服务越界一点点",
    development: [
      "他的动作一直很专业，只是每次停顿都刚好停在她最敏感的反应前。",
      "她原本想保持客气，后来发现自己已经开始等他的下一句话。",
      "按摩师：（替她把滑落的肩带轻轻放回原位）这里不该乱，但今晚你可以不用一直紧绷。"
    ],
    hook: "未完待续：他收拾工具时，她忽然问了一句，下一次还能指定你吗？",
    shared: {
      name: "上门 SPA",
      scene: "21:00，女生家客厅。灯很暗，门已经反锁，外面的世界暂时不进来。",
      relation: "他是上门按摩师，她是刚结束加班的客人。",
      reason: "她只是想放松肩颈，他却比她更早察觉到她的紧张。",
      firstLine: "今晚先别硬撑，把肩膀交给我。",
      boundary: "双方成年人、自愿；不舒服就停，换个说法也算继续。"
    },
    male: {
      identity: "你是上门按摩师，专业、克制，但能读懂她的反应。",
      state: "表面礼貌，内心已经被她的紧张吸引。",
      goal: "让她从防备变成信任，再从信任变成期待。",
      entry: "先检查她肩颈，再用很慢的语速解释每一步。",
      keywords: ["放松", "别硬撑", "慢一点", "告诉我哪里紧", "你可以停"],
      actions: ["递热毛巾", "放慢呼吸", "停在她反应前", "整理滑落的肩带", "轻声询问"],
      hidden: "不要急着推进。你要在最后收拾工具时留下一个让她主动开口的空白。",
      ending: "问她要不要喝水，然后把选择权交还给她。",
      avoid: []
    },
    female: {
      identity: "你是加班后的客人，嘴上说没事，身体却已经很诚实地紧绷。",
      state: "想保持体面，又忍不住被他的稳定感带走。",
      goal: "先试探他是否懂分寸，再决定要不要让这场服务变得更私密。",
      entry: "开门时保持客气，坐下后故意说自己只是肩颈酸。",
      keywords: ["就这里", "轻一点", "你一直这么会照顾人吗", "别突然停", "下一次"],
      actions: ["偏头回避", "故意嘴硬", "呼吸变慢", "抓紧靠垫", "在最后主动留人"],
      hidden: "你可以假装睡着一小会儿，观察他会不会越界，醒来后用一句话把气氛拉回来。",
      ending: "问他下一次是否还能预约同一个人。",
      avoid: []
    }
  },
  {
    id: "voice-director",
    tone: "专业指导",
    theme: "职场试探",
    title: "试音新人",
    roles: "配音导演 x 试音新人",
    place: "深夜 / 录音棚",
    tagline: "她说你不是在念台词，是在告白。",
    cover: "",
    scene: "深夜录音棚，监听灯亮着。新人来试一段广播剧告白台词，导演坐在调音台前，要求他重新来一遍。",
    people: "她是把控节奏的配音导演，他是紧张又不服输的试音新人。所有靠近都有专业理由，所有停顿都像另有含义。",
    openingTitle: "剧情开场：再近一点",
    opening: [
      "导演：准备好了吗？从“其实我很早就注意你了”这句开始。",
      "新人：（站在话筒前，声音有点紧）其实……我很早就注意你了。",
      "导演：（皱眉）太远了。你是在告白，不是在念说明书。再近一点。"
    ],
    developmentTitle: "剧情发展：声音先失控",
    development: [
      "他往前挪，几乎贴近防喷罩。她站到他身侧，替他整理耳机线。",
      "导演：（声音贴得很近）看着我，把台词说给我听。",
      "新人这次没有躲。他低声重复那句台词，像是在试音，也像是真的。"
    ],
    hook: "未完待续：她把名片放进他胸前口袋，说下周同一时间，录第二集。",
    shared: {
      name: "试音新人",
      scene: "深夜录音棚。外面很安静，只剩监听耳机里的呼吸声。",
      relation: "她是配音导演，他是第一次试音的新人。",
      reason: "新人要试一段告白台词，导演要把他的声音调到更真实。",
      firstLine: "从这句开始，别念，像真的说给我听。",
      boundary: "双方成年人、自愿；任何一方不舒服就暂停。"
    },
    male: {
      identity: "你是试音新人，紧张，但不想被她看扁。",
      state: "越被纠正越想证明自己，也越容易被她的声音牵着走。",
      goal: "从紧张进入投入，让台词变得像真心话。",
      entry: "先故意读得生硬一点，让她有理由靠近指导。",
      keywords: ["我再来一遍", "这样够近吗", "看着你说吗", "我不想只是试音", "继续"],
      actions: ["调整耳机", "靠近话筒", "压低声音", "停顿后再说", "不再躲开视线"],
      hidden: "第二遍开始，你要把台词说得越来越像对她本人说。",
      ending: "接过她的名片，问她下次能不能只录你们两个人的版本。",
      avoid: []
    },
    female: {
      identity: "你是配音导演，专业、挑剔，习惯掌控节奏。",
      state: "表面在指导，其实已经被他的反应勾起兴趣。",
      goal: "让他从背词变成告白，让专业指导变成私密试探。",
      entry: "先指出他的问题：离话筒太远，声音太空。",
      keywords: ["再近一点", "不是这样", "看着我", "把气息放低", "继续"],
      actions: ["整理耳机线", "靠近话筒示范", "降低麦克风高度", "短暂停顿", "放名片"],
      hidden: "你选择的台词本来就像告白。不要告诉他，让他自己意识到。",
      ending: "把名片放进他口袋，留下一句下周别迟到。",
      avoid: []
    }
  },
  {
    id: "rain-store",
    tone: "偶遇暧昧",
    theme: "偶遇暧昧",
    title: "雨夜便利店",
    roles: "便利店店员 x 被困常客",
    place: "雨夜 / 24H 便利店",
    tagline: "雨下得太大，她暂时走不了了。",
    cover: "",
    scene: "深夜便利店，外面暴雨没有停。她每周都会来买同样的东西，今晚却因为没带伞被困在靠窗的位置。",
    people: "他是记得她习惯的店员，她是加班后带着酒意的常客。熟悉感像一层薄薄的借口，让照顾变得暧昧。",
    openingTitle: "剧情开场：又是你",
    opening: [
      "店员：（听到门铃声，抬头）欢迎光……又是你。",
      "常客：（抖了抖头发上的雨水）关东煮，萝卜，鱼丸。",
      "店员：（已经夹好递过去）今晚这么晚？"
    ],
    developmentTitle: "剧情发展：雨把人留下",
    development: [
      "她坐在靠窗的位置，雨水顺着发尾往下滴。他从柜台下拿出干净毛巾。",
      "店员：先擦一下。算了，你这样不方便，还是我来吧。",
      "他隔着毛巾替她擦头发，动作很轻，指尖在耳侧停了一下。"
    ],
    hook: "未完待续：店里的灯忽然闪了一下，她抬头问，你们几点打烊？",
    shared: {
      name: "雨夜便利店",
      scene: "24H 便利店，深夜暴雨。靠窗座位只剩他们两个人的声音。",
      relation: "他是夜班店员，她是总买同样东西的常客。",
      reason: "雨太大，她暂时走不了，他顺理成章地照顾她。",
      firstLine: "又是你。今晚还是老样子？",
      boundary: "双方成年人、自愿；任何不舒服都可以暂停。"
    },
    male: {
      identity: "你是便利店夜班店员，早就记住了她的习惯。",
      state: "想照顾她，又怕自己显得太明显。",
      goal: "用熟悉感一点点拉近距离，让她留下来不是因为雨。",
      entry: "先替她准备老样子，再递毛巾。",
      keywords: ["又是你", "老样子", "先别走", "雨还很大", "我记得"],
      actions: ["递热饮", "擦头发", "看窗外雨", "降低声音", "把门牌翻到暂停营业"],
      hidden: "你今晚可以比平时多说一句：其实我一直知道你几点来。",
      ending: "问她雨停以后，要不要让你送她到门口。",
      avoid: []
    },
    female: {
      identity: "你是深夜常客，习惯用嘴硬掩饰需要照顾。",
      state: "有点狼狈，有点微醺，也有点想被他看穿。",
      goal: "让他从礼貌服务变成主动挽留。",
      entry: "进店后点老样子，假装只是来躲雨。",
      keywords: ["你还记得", "今天别催我走", "雨太大了", "你一直这样照顾客人吗", "那我等一会儿"],
      actions: ["坐到靠窗", "握着热饮", "不躲开毛巾", "故意问打烊时间", "回头看他"],
      hidden: "你其实不是第一次绕路来这家店。可以在最后半真半假地说出来。",
      ending: "让他决定，是继续等雨停，还是送你走一段。",
      avoid: []
    }
  },
  {
    id: "repair-shower",
    tone: "身份反差",
    theme: "维修派送",
    title: "花洒维修",
    roles: "维修工 x 独居房客",
    place: "20:00 / 浴室门口",
    tagline: "狭小空间里，转身都需要借口。",
    cover: "",
    scene: "老小区的浴室花洒突然不出水，维修师傅晚上才到。浴室很窄，灯光潮湿，空气里有沐浴露的味道。",
    people: "他是来修花洒的维修工，她是刚洗到一半被迫叫修的人。所有靠近都像是因为空间不够。",
    openingTitle: "剧情开场：师傅上门",
    opening: [
      "维修工：（背着工具包站在门口）您好，修花洒的。",
      "房客：（侧身让开）浴室在里面，地方有点小。",
      "维修工：（换鞋套，目光很快移开）没事，我尽量快一点。"
    ],
    developmentTitle: "剧情发展：意外靠近",
    development: [
      "接头突然松动，水喷了出来。他下意识挡在她面前，衣服被水打湿。",
      "她去关总阀，他的手臂从她腰侧伸过去，两个人挤在一起。",
      "维修工：（递过干毛巾，声音有点哑）先擦一下。别着凉。"
    ],
    hook: "未完待续：水停了，浴室却比刚才更热。",
    shared: {
      name: "花洒维修",
      scene: "20:00，老小区浴室。空间狭窄，灯光偏暖，水汽还没散。",
      relation: "他是维修工，她是独居房客。",
      reason: "花洒坏了，他来检查，意外让两个人不得不靠得很近。",
      firstLine: "您好，修花洒的。现在方便进去看一下吗？",
      boundary: "双方成年人、自愿；不舒服就停。"
    },
    male: {
      identity: "你是维修工，手上有活，眼神要克制。",
      state: "本来只是工作，但空间和意外让你开始失控。",
      goal: "把专业感和压抑感同时保住，让每次靠近都有理由。",
      entry: "先认真检查故障，尽量用工作话术开场。",
      keywords: ["往后一点", "别碰水", "我来", "小心滑", "先擦干"],
      actions: ["放下工具包", "拧阀门", "挡水", "递毛巾", "侧身避让又靠近"],
      hidden: "你越克制，越能让她感觉到你在忍。",
      ending: "修好后不要立刻走，问她还需不需要检查别的地方。",
      avoid: []
    },
    female: {
      identity: "你是独居房客，表面催他快修，实际被他的克制吸引。",
      state: "有点尴尬，有点防备，也有点故意试探。",
      goal: "让他从专业维修变成无法完全保持距离。",
      entry: "开门时表现得急，但不要把气氛说破。",
      keywords: ["地方太小了", "你别看", "真的坏了吗", "怎么还没好", "你衣服湿了"],
      actions: ["侧身让路", "靠在门框", "递工具", "关总阀", "用毛巾擦水"],
      hidden: "你可以故意问一个很近的问题，让他必须转头回答你。",
      ending: "在他准备走时，问他衣服湿了要不要先坐一下。",
      avoid: []
    }
  },
  {
    id: "manager-trainee",
    tone: "权力压迫",
    theme: "职场试探",
    title: "绩效面谈",
    roles: "上司 x 新人下属",
    place: "加班后 / 会议室",
    tagline: "规则还在，但界限已经开始松动。",
    cover: "",
    scene: "加班后的会议室，玻璃门外只剩走廊灯。新人被留下复盘项目，上司把文件推到她面前。",
    people: "一方掌握评价权，一方嘴上服从却不甘心。所有压力都要停留在虚构角色和双方同意的范围里。",
    openingTitle: "剧情开场：留下复盘",
    opening: [
      "上司：（把文件放下）今晚先别走，这份汇报我们单独过一遍。",
      "新人：（站在桌边）现在吗？大家都走了。",
      "上司：所以现在最适合。你不用演得很镇定，我看得出来。"
    ],
    developmentTitle: "剧情发展：评价与靠近",
    development: [
      "她坐下时故意离得很远，他没有催，只把红笔推过去。",
      "上司：读你写的最后一句。声音别飘。",
      "新人读到一半停住，才发现这段复盘听起来像另一种承认。"
    ],
    hook: "未完待续：他把门关上，说今天不谈结果，只谈你怎么解释。",
    shared: {
      name: "绩效面谈",
      scene: "加班后的会议室。文件、红笔、玻璃门和走廊灯。",
      relation: "他是上司，她是刚入职不久的新人下属。",
      reason: "项目汇报出了问题，上司要求她留下单独复盘。",
      firstLine: "今晚先别走，这份汇报我们单独过一遍。",
      boundary: "双方成年人、自愿；这是虚构 play，真实不舒服就停。"
    },
    male: {
      identity: "你是上司，掌握评价权，但要保持分寸。",
      state: "冷静、压迫、看穿对方，但不急于逼近。",
      goal: "用规则和评价制造压力，让她主动暴露真实反应。",
      entry: "先从文件问题开始，不要直接进入暧昧。",
      keywords: ["重说一遍", "看着我", "别躲", "解释给我听", "你可以不服"],
      actions: ["推文件", "敲红笔", "关门", "拉开椅子", "停顿观察"],
      hidden: "你要给她一次反击你的机会，看看她敢不敢接住。",
      ending: "把决定权交给她：今晚到这里，还是继续把话说完。",
      avoid: []
    },
    female: {
      identity: "你是新人下属，表面被动，心里并不完全服输。",
      state: "紧张、嘴硬、想证明自己，也享受被看穿的压力。",
      goal: "从被评价转为反问他，让权力关系出现裂缝。",
      entry: "先接受复盘，但不要太快服软。",
      keywords: ["我不觉得全是我的问题", "你一直这么看我吗", "那你教我", "我重新说", "别用这种语气"],
      actions: ["捏住文件", "坐远一点", "抬头反问", "读到一半停住", "靠近桌沿"],
      hidden: "你可以在中途突然反问：你留下我，真的只是为了工作吗？",
      ending: "选择继续复盘，或者让他换一种方式教你。",
      avoid: []
    }
  },
  {
    id: "late-night-measure",
    tone: "羞耻紧张",
    theme: "试穿空间",
    title: "深夜量体",
    roles: "私人定制师 x 临时试衣客人",
    place: "22:30 / 私人定制工作室",
    tagline: "每一次靠近都有理由，每一次停顿都在试探。",
    cover: "",
    scene: "22:30，私人定制工作室已经打烊。橱窗外的街灯很暗，店里只剩试衣镜旁的一盏暖灯。软尺、别针、半开的试衣帘和熨烫机的热气，把这个空间变得过分私密。",
    people: "她明天有一场重要活动，临时来改一件贴身礼服。他是今晚唯一还在店里的定制师，专业、克制、手很稳。她表面只是来改尺寸，却从门牌翻到“已打烊”的那一刻开始，有点乱了。",
    openingTitle: "剧情开场：打烊后的量体",
    opening: [
      "定制师：（把门牌翻到“已打烊”，回头看她）现在只有我们两个人。你确定今晚方便量体？",
      "客人：（站在镜子前，指尖捏着披肩）不是你说今晚能改完吗？",
      "定制师：（拿起软尺，走到她身后，声音放低）能。只是这件衣服太贴身，量的时候你要配合我。"
    ],
    developmentTitle: "剧情发展：专业开始变味",
    development: [
      "软尺从肩线落下，绕过锁骨，再慢慢贴近腰侧。他的动作一直很稳，也一直很慢，慢到她分不清他是在量尺寸，还是在等她的反应。",
      "定制师：肩膀放松。你越紧，尺寸越不准。",
      "客人：你每个客人都这么说吗？",
      "定制师：不是。有的人是真的衣服不合身。有的人，是明明紧张，还非要装作没事。",
      "他拿起别针，低头替她收腰线。手指停在她腰侧，没有立刻碰下去。",
      "定制师：这里要收进去一点。我可以继续吗？",
      "客人：你不是已经在继续了吗？",
      "定制师：我在等你说可以。"
    ],
    hook: "临界点：最后还差一个尺寸。这一步，不能隔着衣服量。",
    shared: {
      name: "深夜量体",
      scene: "22:30，私人定制工作室。店已经打烊，镜子、软尺、别针和暖灯把空间变得很私密。",
      relation: "他是私人定制师，她是临时试衣客人。",
      reason: "她明天有重要活动，今晚必须修改一件贴身礼服。他需要亲自量肩线、收腰、调整裙摆。",
      firstLine: "现在只有我们两个人。你确定今晚方便量体？",
      boundary: "双方成年人、自愿、可暂停。任何一方说停，立刻退出角色。"
    },
    male: {
      identity: "你是私人定制师。专业、克制、手很稳。",
      state: "她一进门你就注意到她在装镇定。她越嘴硬，你越想慢一点，看她到底能撑到什么时候。",
      goal: "不要急着占有节奏。你要用量体、收腰、调整肩线这些专业动作，让她一步步意识到：她不是被你推着走，而是在自己允许你继续。",
      entry: "先保持礼貌距离。把门牌翻到“已打烊”，让她站到镜子前。从整理披肩、确认肩线开始，不要一上来就太重。",
      keywords: ["肩膀放松", "别躲，看着镜子", "这里要收进去一点", "我在等你说可以", "停，或者继续"],
      actions: ["把软尺绕过她肩线", "用别针替她收腰", "在她腰侧停一秒", "替她整理披肩", "后退半步看她反应", "让她从镜子里看到你的眼神"],
      hidden: "中段你要停一次。不是退缩，而是把选择权放回她手里。你可以在靠近到足够暧昧的时候停下，说：这里我不能替你决定。看着镜子告诉我，你想不想我继续。",
      ending: "结束后，把礼服重新挂起来，告诉她：这件衣服明天能穿，但今晚没改完。这句话要像邀请，不像玩笑。",
      avoid: []
    },
    female: {
      identity: "你是临时来改礼服的客人。明天有重要活动，所以你不得不今晚过来。",
      state: "你表面挑剔、嘴硬，实际从他关门那一刻开始，就已经有点乱了。你一直提醒自己：只是改衣服，只是量尺寸。",
      goal: "不要太快服软。你要让他从专业克制里露出一点失控，但也要让他知道，是你在允许，而不是你被动接受。",
      entry: "站在镜子前，手里捏着披肩。他说话时，不要马上看他，先看镜子里的他。他靠近时，可以僵一下，但不要立刻躲开。",
      keywords: ["你每个客人都这么说吗", "你们量体都要这么近吗", "你不是已经在继续了吗", "那你量准一点", "如果我说继续呢"],
      actions: ["抓住披肩", "偏头避开视线", "从镜子里看他", "在他靠近时呼吸停一下", "松开披肩", "在他后退时叫住他"],
      hidden: "如果他忽然停下，不一定是退缩。你可以把那一秒当成反问他的机会。不用直接说继续，可以松开披肩，抬眼看镜子里的他，或者轻声说：你不是说还差一个尺寸吗？那你量准一点。如果我不躲呢？",
      ending: "当他说今晚没改完，你不要马上答应下次。看着他问：下次，还是你量吗？那下次我还说继续，你还会听吗？",
      avoid: []
    }
  },
  {
    id: "fitting-room",
    tone: "羞耻紧张",
    theme: "试穿空间",
    title: "试衣间温度",
    roles: "导购 x 挑剔顾客",
    place: "打烊前 / 试衣间外",
    tagline: "她说拉链卡住了，其实声音也卡住了。",
    cover: "",
    scene: "商场快打烊，试衣间外只剩一盏射灯。她试穿的衣服拉链卡住，导购站在帘子外等她开口。",
    people: "他是礼貌克制的导购，她是挑剔又不肯示弱的顾客。尴尬和需要帮助共同制造张力。",
    openingTitle: "剧情开场：拉链卡住",
    opening: [
      "导购：尺码还合适吗？需要我帮您换一件？",
      "顾客：（隔着帘子）不用……只是拉链好像卡住了。",
      "导购：（停顿一秒）我可以帮您，但您要先说可以。"
    ],
    developmentTitle: "剧情发展：不敢对视",
    development: [
      "帘子拉开一小条缝，她别过脸，只露出背后的拉链。",
      "他用指尖捏住拉链头，动作慢得像在等她反悔。",
      "导购：别憋气。你一紧张，它更不好拉。"
    ],
    hook: "未完待续：拉链顺下去的时候，两个人都没有立刻说话。",
    shared: {
      name: "试衣间温度",
      scene: "打烊前的试衣间。灯光窄，帘子半开，外面没有其他客人。",
      relation: "他是导购，她是挑剔顾客。",
      reason: "衣服拉链卡住，她不得不开口求助。",
      firstLine: "需要我帮您吗？您说可以，我再进去。",
      boundary: "双方成年人、自愿；说停就停。"
    },
    male: {
      identity: "你是导购，礼貌、克制、懂得等待许可。",
      state: "被她的紧张影响，但仍然保持专业语气。",
      goal: "让她从难堪变成主动信任你。",
      entry: "先隔着帘子询问，不主动越界。",
      keywords: ["你说可以", "别憋气", "慢一点", "我看不到别的", "好了"],
      actions: ["停在帘外", "伸手拉链", "侧开视线", "递外套", "压低声音"],
      hidden: "你要一直让她给许可，这会让羞耻感更强。",
      ending: "拉好后不要评价她的身体，只说这件很适合你。",
      avoid: []
    },
    female: {
      identity: "你是挑剔顾客，不喜欢示弱，但此刻需要他帮忙。",
      state: "尴尬、紧张、想躲，又不想让他真的离开。",
      goal: "用别扭和命令感掩饰自己的期待。",
      entry: "先说不用帮，等他转身时再叫住他。",
      keywords: ["等等", "你别看", "就拉一下", "快一点", "你是不是故意放慢"],
      actions: ["拉住帘子", "背过身", "咬住话尾", "突然安静", "叫住他"],
      hidden: "你可以在他准备离开时问：这件真的适合我吗？",
      ending: "让他帮你挑下一件，给下一轮留下理由。",
      avoid: []
    }
  }
];

const state = {
  screen: "home",
  showAgeModal: localStorage.getItem(STORAGE_KEYS.age) !== "true",
  tone: "服务照顾",
  theme: "全部题材",
  includeTwist: false,
  avoids: [],
  customAvoid: "",
  note: "",
  profileRole: "male",
  profileEditingId: null,
  pendingProfileAction: "",
  pendingProfileId: "",
  unlockError: "",
  mineTab: "saved",
  continueTab: "library",
  librarySavedOnly: false,
  search: "",
  currentScriptId: "spa-night",
  generated: loadGenerated(),
  saved: loadSaved(),
  profiles: loadProfiles(),
  selectedMaleProfileId: localStorage.getItem(STORAGE_KEYS.selectedMaleProfile) || "",
  selectedFemaleProfileId: localStorage.getItem(STORAGE_KEYS.selectedFemaleProfile) || ""
};

function loadSaved() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.saved) || "[]");
  } catch {
    return [];
  }
}

function loadGenerated() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.generated) || "[]");
  } catch {
    return [];
  }
}

function loadProfiles() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.profiles) || "[]");
  } catch {
    return [];
  }
}

function saveSaved() {
  localStorage.setItem(STORAGE_KEYS.saved, JSON.stringify(state.saved));
}

function saveGenerated() {
  localStorage.setItem(STORAGE_KEYS.generated, JSON.stringify(state.generated));
}

function saveProfiles() {
  localStorage.setItem(STORAGE_KEYS.profiles, JSON.stringify(state.profiles));
  localStorage.setItem(STORAGE_KEYS.selectedMaleProfile, state.selectedMaleProfileId || "");
  localStorage.setItem(STORAGE_KEYS.selectedFemaleProfile, state.selectedFemaleProfileId || "");
}

function escapeHtml(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function getAllScripts() {
  return [...state.generated, ...scriptLibrary];
}

function getCurrentScript() {
  return getAllScripts().find((script) => script.id === state.currentScriptId) || scriptLibrary[0];
}

function isSaved(id) {
  return state.saved.includes(id);
}

function getProfile(id) {
  return state.profiles.find((profile) => profile.id === id);
}

function getSelectedProfile(role) {
  return getProfile(role === "male" ? state.selectedMaleProfileId : state.selectedFemaleProfileId);
}

function getProfilesByRole(role) {
  return state.profiles.filter((profile) => profile.role === role);
}

function setScreen(screen) {
  state.screen = screen;
  render();
  window.scrollTo({ top: 0, behavior: "instant" });
}

function getThemes() {
  const themes = new Set(
    scriptLibrary
      .filter((script) => state.tone === "全部爽点" || script.tone === state.tone)
      .map((script) => script.theme)
  );
  return ["全部题材", ...themes];
}

function recommendToneFromProfiles() {
  const male = getSelectedProfile("male");
  const female = getSelectedProfile("female");
  const text = `${male?.likes || ""} ${male?.notes || ""} ${female?.likes || ""} ${female?.notes || ""}`;
  return tones.find((tone) => text.includes(tone)) || "服务照顾";
}

function getFilteredScripts() {
  return scriptLibrary.filter((script) => {
    const toneMatch = state.tone === "全部爽点" || script.tone === state.tone;
    const themeMatch = state.theme === "全部题材" || script.theme === state.theme;
    const text = `${script.title} ${script.roles} ${script.place} ${script.tagline} ${script.tone} ${script.theme}`.toLowerCase();
    const searchMatch = !state.search.trim() || text.includes(state.search.trim().toLowerCase());
    const savedMatch = !state.librarySavedOnly || isSaved(script.id);
    return toneMatch && themeMatch && searchMatch && savedMatch;
  });
}

function makeGeneratedFrom(script) {
  const avoidText = [...state.avoids, state.customAvoid].filter(Boolean);
  const twistLine = state.includeTwist
    ? "今晚加入隐藏反转：双方各自拿到一点不同信息，让对方在中后段有惊喜。"
    : "今晚不额外加入隐藏反转，重点保持自然流动。";
  const noteText = state.note.trim() ? `补充偏好：${state.note.trim()}` : "补充偏好：保持原设定的味道。";

  const clone = JSON.parse(JSON.stringify(script));
  clone.id = `generated_${Date.now()}`;
  clone.sourceId = script.id;
  clone.generatedAt = new Date().toISOString();
  clone.includeTwist = state.includeTwist;
  clone.userAvoids = avoidText;
  clone.note = state.note;
  clone.tagline = `${clone.tagline} ${state.includeTwist ? "这次会藏一处反转。" : ""}`.trim();
  clone.previewNote = `${twistLine} ${noteText}`;
  clone.male.avoid = avoidText;
  clone.female.avoid = avoidText;

  if (state.includeTwist) {
    clone.male.hidden = `${clone.male.hidden} 你还要保留一个不提前说出的邀请，等对方主动靠近时再抛出来。`;
    clone.female.hidden = `${clone.female.hidden} 你可以假装没有察觉他的安排，最后再反过来接管节奏。`;
  }

  return clone;
}

function renderTopbar(title, backScreen = "home") {
  return `
    <div class="topbar">
      <button class="icon-btn" type="button" data-action="go" data-target="${backScreen}" aria-label="返回">‹</button>
      <div class="brand">
        <span class="eyebrow">AI 情侣互动导演</span>
        <h2>${escapeHtml(title)}</h2>
      </div>
      <button class="icon-btn quiet-icon" type="button" data-action="go" data-target="mine" aria-label="我的剧本">◎</button>
    </div>
  `;
}

function renderAgeModal() {
  if (!state.showAgeModal) return "";
  return `
    <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="age-title">
      <div class="modal">
        <span class="eyebrow">使用前确认</span>
        <h2 id="age-title">成人私密剧本工具</h2>
        <p class="lead">本工具仅面向成年人情侣。所有内容都应建立在双方自愿、可暂停、可退出的基础上。</p>
        <div class="hard-lines">
          ${hardLines.map((line) => `<span>${line}</span>`).join("")}
        </div>
        <div class="actions">
          <button class="btn primary" type="button" data-action="confirm-age">我已成年并理解</button>
          <button class="btn ghost" type="button" data-action="exit">退出</button>
        </div>
      </div>
    </div>
  `;
}

function renderPoster(script, action = "open-preview", extraClass = "") {
  const saved = isSaved(script.id);
  const coverStyle = script.cover ? ` style="--cover: url('${script.cover}')"` : "";
  return `
    <button class="poster ${extraClass}" type="button" data-action="${action}" data-id="${script.id}"${coverStyle}>
      <span class="poster-top">情侣 COS · ${escapeHtml(script.tone)}</span>
      <strong>${escapeHtml(script.roles)}</strong>
      <span class="poster-place">${escapeHtml(script.place)}</span>
      <span class="poster-line">${escapeHtml(script.tagline)}</span>
      ${saved ? `<span class="save-dot">已收藏</span>` : ""}
    </button>
  `;
}

function renderHome() {
  const latest = state.generated[0] || scriptLibrary[0];
  const maleProfile = getSelectedProfile("male");
  const femaleProfile = getSelectedProfile("female");
  return `
    <section class="screen stack home-screen">
      <div>
        <span class="eyebrow">成人私密剧本工具</span>
        <h1>今晚想演哪一场？</h1>
        <p class="lead">先建立你们的私密档案，再让剧本更懂双方的爽点、雷点和节奏。</p>
      </div>

      <button class="profile-hero" type="button" data-action="go" data-target="profiles">
        <span class="eyebrow">优先创建</span>
        <strong>用户档案</strong>
        <span>男方：${maleProfile ? escapeHtml(maleProfile.name) : "默认档案"} · 女方：${femaleProfile ? escapeHtml(femaleProfile.name) : "默认档案"}</span>
        <small>喜好、雷点和私密偏好会影响剧本推荐。没有档案也可以直接使用默认口味。</small>
      </button>

      <div class="home-grid">
        <button class="home-entry" type="button" data-action="random">
          <strong>随便逛逛</strong>
          <span>随机来一个剧本</span>
        </button>
        <button class="home-entry" type="button" data-action="go" data-target="library">
          <strong>剧本库</strong>
          <span>筛选、搜索、收藏</span>
        </button>
        <button class="home-entry" type="button" data-action="go" data-target="custom">
          <strong>自定义剧本</strong>
          <span>时间地点角色生成</span>
        </button>
        <button class="home-entry" type="button" data-action="go" data-target="continue">
          <strong>续写</strong>
          <span>生成 II、III</span>
        </button>
        <button class="home-entry" type="button" data-action="go" data-target="mine">
          <strong>我的剧本</strong>
          <span>收藏与生成</span>
        </button>
      </div>

      <div class="section stack">
        <div class="section-title">
          <h3>最近推荐</h3>
          <span class="meta">${state.generated.length} 个已生成 · ${state.saved.length} 个收藏</span>
        </div>
        ${renderPoster(latest, "open-preview", "featured")}
      </div>
    </section>
    ${renderAgeModal()}
  `;
}

function renderRandom() {
  const script = getCurrentScript();
  return `
    <section class="screen stack">
      ${renderTopbar("随便逛逛")}
      <div>
        <span class="eyebrow">给你随机抽到</span>
        <h1>${escapeHtml(script.title)}</h1>
        <p class="lead">不想筛选的时候，直接试一张。觉得不对味就换一张。</p>
      </div>
      ${renderPoster(script, "open-preview", "featured")}
      <div class="actions two">
        <button class="btn" type="button" data-action="random">换一个</button>
        <button class="btn primary" type="button" data-action="open-preview" data-id="${script.id}">看预览</button>
      </div>
    </section>
  `;
}

function renderProfileSummary(role) {
  const selected = getSelectedProfile(role);
  const roleName = role === "male" ? "男方档案" : "女方档案";
  const profiles = getProfilesByRole(role);
  return `
    <div class="profile-panel">
      <div class="row">
        <div>
          <span class="eyebrow">${roleName}</span>
          <h3>${selected ? escapeHtml(selected.name) : "默认档案"}</h3>
        </div>
        <button class="btn ghost slim" type="button" data-action="new-profile" data-role="${role}">新建</button>
      </div>
      ${
        selected
          ? `<p class="meta">${escapeHtml(selected.likes || "未填写喜好")} · 雷点：${escapeHtml(selected.avoids || "未填写")}</p>`
          : `<p class="meta">还没有选择档案。系统会按默认口味推荐剧本。</p>`
      }
      ${
        profiles.length
          ? `<div class="profile-list">
              ${profiles
                .map(
                  (profile) => `
                    <div class="profile-item ${selected?.id === profile.id ? "active" : ""}">
                      <button type="button" data-action="select-profile" data-role="${role}" data-id="${profile.id}">
                        <strong>${escapeHtml(profile.name)}</strong>
                        <span>${escapeHtml(profile.likes || "未填写喜好")}</span>
                      </button>
                      <button type="button" data-action="edit-profile" data-id="${profile.id}">修改</button>
                      <button type="button" data-action="delete-profile" data-id="${profile.id}">删除</button>
                    </div>
                  `
                )
                .join("")}
            </div>`
          : ""
      }
    </div>
  `;
}

function renderProfiles() {
  return `
    <section class="screen stack">
      ${renderTopbar("用户档案")}
      <div>
        <span class="eyebrow">让推荐先懂你们</span>
        <h1>男女档案分开保存</h1>
        <p class="lead">可以为不同角色创建不同档案。修改档案需要 6 位数字密码，防止对方随手偷看或改掉你的私密偏好。</p>
      </div>
      ${renderProfileSummary("male")}
      ${renderProfileSummary("female")}
      <p class="hint">当前是本地原型，密码只用于本机界面模拟。正式版需要做更安全的加密与账号体系。</p>
    </section>
  `;
}

function renderProfileForm() {
  const editing = getProfile(state.profileEditingId);
  const role = editing?.role || state.profileRole;
  return `
    <section class="screen stack">
      ${renderTopbar(editing ? "修改档案" : "新建档案", "profiles")}
      <div class="panel stack">
        <label>
          档案类型
          <div class="grid">
            <button class="choice ${role === "male" ? "active" : ""}" type="button" data-action="set-profile-role" data-role="male">男方档案</button>
            <button class="choice ${role === "female" ? "active" : ""}" type="button" data-action="set-profile-role" data-role="female">女方档案</button>
          </div>
        </label>
        <label>
          档案名称
          <input data-profile-input="name" value="${escapeHtml(editing?.name || "")}" placeholder="例如：日常我 / 强势角色 / 慢热版" />
        </label>
        <label>
          6 位数字密码
          <input data-profile-input="pin" value="${escapeHtml(editing?.pin || "")}" inputmode="numeric" maxlength="6" placeholder="用于之后修改档案" />
        </label>
        <label>
          喜好
          <textarea data-profile-input="likes" placeholder="喜欢的爽点、语气、角色关系、节奏">${escapeHtml(editing?.likes || "")}</textarea>
        </label>
        <label>
          雷点
          <textarea data-profile-input="avoids" placeholder="不想出现的内容，越具体越好">${escapeHtml(editing?.avoids || "")}</textarea>
        </label>
        <label>
          备注
          <textarea data-profile-input="notes" placeholder="比如今天想扮演什么状态、希望对方怎么对待你">${escapeHtml(editing?.notes || "")}</textarea>
        </label>
      </div>
      <div class="actions">
        <button class="btn primary" type="button" data-action="save-profile">${editing ? "保存修改" : "创建档案"}</button>
      </div>
    </section>
  `;
}

function renderProfileUnlock() {
  const profile = getProfile(state.pendingProfileId);
  const actionText = state.pendingProfileAction === "delete" ? "删除档案" : "修改档案";
  return `
    <section class="screen stack">
      ${renderTopbar("密码确认", "profiles")}
      <div>
        <span class="eyebrow">${escapeHtml(actionText)}</span>
        <h1>${profile ? escapeHtml(profile.name) : "档案"}</h1>
        <p class="lead">请输入创建档案时设置的 6 位数字密码。</p>
      </div>
      <div class="panel stack">
        <label>
          数字密码
          <input data-unlock-pin inputmode="numeric" maxlength="6" placeholder="6 位数字" />
        </label>
        ${state.unlockError ? `<p class="form-error">${escapeHtml(state.unlockError)}</p>` : ""}
      </div>
      <div class="actions">
        <button class="btn primary" type="button" data-action="confirm-profile-unlock">${escapeHtml(actionText)}</button>
        <button class="btn ghost" type="button" data-action="go" data-target="profiles">取消</button>
      </div>
    </section>
  `;
}

function renderLibrary() {
  const themes = getThemes();
  const list = getFilteredScripts();
  if (!themes.includes(state.theme)) state.theme = "全部题材";

  return `
    <section class="screen stack">
      ${renderTopbar("剧本库")}
      <div>
        <span class="eyebrow">先定味道，再选外壳</span>
        <h1>找一个今晚能进入的设定</h1>
      </div>

      <div class="recommend-panel">
        <div>
          <h3>根据档案推荐</h3>
          <p class="meta">当前会读取已选择的男女档案，优先匹配喜好里的爽点。</p>
        </div>
        <button class="btn primary slim" type="button" data-action="recommend-by-profile">推荐</button>
      </div>

      <label>
        搜索剧本
        <input data-input="search" value="${escapeHtml(state.search)}" placeholder="搜索角色、题材、场景" />
      </label>

      <div class="filter-block">
        <h3>爽点</h3>
        <div class="chip-row">
          ${tones
            .map(
              (tone) => `
                <button class="chip ${state.tone === tone ? "active" : ""}" type="button" data-action="set-tone" data-value="${tone}">
                  ${tone}
                </button>
              `
            )
            .join("")}
        </div>
      </div>

      <div class="filter-block">
        <h3>题材</h3>
        <div class="chip-row">
          ${themes
            .map(
              (theme) => `
                <button class="chip ${state.theme === theme ? "active" : ""}" type="button" data-action="set-theme" data-value="${theme}">
                  ${theme}
                </button>
              `
            )
            .join("")}
        </div>
      </div>

      <label class="toggle-row">
        <input type="checkbox" data-action="toggle-twist" ${state.includeTwist ? "checked" : ""} />
        <span>加入隐藏反转</span>
      </label>

      <details class="panel compact">
        <summary>避雷设置</summary>
        <div class="chip-row avoid-row">
          ${avoidOptions
            .map(
              (item) => `
                <button class="chip ${state.avoids.includes(item) ? "active" : ""}" type="button" data-action="toggle-avoid" data-value="${item}">
                  ${item}
                </button>
              `
            )
            .join("")}
        </div>
        <textarea data-input="customAvoid" placeholder="也可以写你们自己的雷点">${escapeHtml(state.customAvoid)}</textarea>
      </details>

      <label class="toggle-row">
        <input type="checkbox" data-action="toggle-library-saved" ${state.librarySavedOnly ? "checked" : ""} />
        <span>只看已收藏</span>
      </label>

      <label>
        补充一句
        <textarea data-input="note" placeholder="例如：更慢热、男方主动一点、想要雨夜氛围">${escapeHtml(state.note)}</textarea>
      </label>

      <div class="poster-grid">
        ${list.length ? list.map((script) => renderPoster(script)).join("") : `<div class="empty">这个组合暂时没有合适剧本，换一个爽点试试。</div>`}
      </div>
    </section>
  `;
}

function renderPreview() {
  const script = getCurrentScript();
  const saved = isSaved(script.id);
  return `
    <section class="screen stack">
      ${renderTopbar("剧本预览", state.screen === "preview" ? "library" : "home")}
      ${renderPoster(script, "noop", "featured preview-poster")}

      <div class="panel stack">
        <div>
          <span class="eyebrow">场景设定</span>
          <p class="lead">${escapeHtml(script.scene)}</p>
        </div>
        <div>
          <span class="eyebrow">人物设定</span>
          <p class="lead">${escapeHtml(script.people)}</p>
        </div>
      </div>

      <div class="panel script-preview">
        <span class="eyebrow">${escapeHtml(script.openingTitle)}</span>
        ${script.opening.map((line) => `<p>${escapeHtml(line)}</p>`).join("")}
      </div>

      <div class="panel script-preview">
        <span class="eyebrow">${escapeHtml(script.developmentTitle)}</span>
        ${script.development.map((line) => `<p>${escapeHtml(line)}</p>`).join("")}
        <p class="hook">${escapeHtml(script.hook)}</p>
      </div>

      ${script.previewNote ? `<p class="hint">${escapeHtml(script.previewNote)}</p>` : ""}

      <div class="actions">
        <button class="btn primary" type="button" data-action="generate-cards" data-id="${script.id}">生成双人剧本</button>
        <button class="btn" type="button" data-action="save-script" data-id="${script.id}">${saved ? "取消收藏" : "收藏这个设定"}</button>
      </div>
    </section>
  `;
}

function renderSharedCard(script) {
  const rows = [
    ["剧本名", script.shared.name],
    ["今晚场景", script.shared.scene],
    ["人物关系", script.shared.relation],
    ["开场理由", script.shared.reason],
    ["共同开场白", script.shared.firstLine],
    ["安全边界", script.shared.boundary]
  ];

  return `
    <div class="role-card shared-card">
      <span class="eyebrow">共同卡</span>
      <h2>${escapeHtml(script.shared.name)}</h2>
      ${rows.map(([label, text]) => renderCardRow(label, text)).join("")}
    </div>
  `;
}

function renderPrivateCard(title, card) {
  const rows = [
    ["你的身份", card.identity],
    ["你的状态", card.state],
    ["你的目标", card.goal],
    ["入戏方式", card.entry],
    ["关键词", card.keywords.join(" / ")],
    ["可用动作", card.actions.join(" / ")],
    ["隐藏推进", card.hidden],
    ["收尾方式", card.ending],
    ["避雷提醒", card.avoid && card.avoid.length ? card.avoid.join(" / ") : "暂无额外避雷"]
  ];

  return `
    <div class="role-card private-card">
      <span class="eyebrow">${escapeHtml(title)}</span>
      <h2>${escapeHtml(card.identity.split("，")[0])}</h2>
      ${rows.map(([label, text]) => renderCardRow(label, text)).join("")}
    </div>
  `;
}

function renderCardRow(label, text) {
  return `
    <div class="card-row">
      <strong>${escapeHtml(label)}</strong>
      <p>${escapeHtml(text)}</p>
    </div>
  `;
}

function renderCards() {
  const script = getCurrentScript();
  return `
    <section class="screen stack">
      ${renderTopbar("双人剧本", "preview")}
      <div>
        <span class="eyebrow">看一遍，记几个点，然后放下手机</span>
        <h1>${escapeHtml(script.roles)}</h1>
      </div>

      <div class="tabs">
        <button class="tab active" type="button" data-tab-target="shared">共同卡</button>
        <button class="tab" type="button" data-tab-target="male">男方卡</button>
        <button class="tab" type="button" data-tab-target="female">女方卡</button>
      </div>

      <div class="tab-panels">
        <div class="tab-panel active" data-tab="shared">${renderSharedCard(script)}</div>
        <div class="tab-panel" data-tab="male">${renderPrivateCard("男方私密卡", script.male)}</div>
        <div class="tab-panel" data-tab="female">${renderPrivateCard("女方私密卡", script.female)}</div>
      </div>

      <div class="link-panel">
        <h3>模拟双链接</h3>
        <p class="meta">纯前端阶段先在本机模拟。后续接后端后，这里会变成可以发给对方的独立链接。</p>
        <div class="actions two">
          <button class="btn ghost" type="button" data-action="copy-role" data-role="male">男方链接</button>
          <button class="btn ghost" type="button" data-action="copy-role" data-role="female">女方链接</button>
        </div>
      </div>
    </section>
  `;
}

function renderCustom() {
  const maleProfile = getSelectedProfile("male");
  const femaleProfile = getSelectedProfile("female");
  return `
    <section class="screen stack">
      ${renderTopbar("自定义剧本")}
      <div>
        <span class="eyebrow">入口占位</span>
        <h1>输入你们今晚的设定</h1>
        <p class="lead">后续这里会根据时间、地点、角色和双方档案直接生成完整共同剧本与男女角色卡。</p>
      </div>
      <div class="panel stack">
        <label>
          时间
          <input placeholder="例如：22:30 / 雨夜 / 下班后" />
        </label>
        <label>
          地点
          <input placeholder="例如：私人工作室 / 酒店套房 / 车内" />
        </label>
        <label>
          男方角色
          <input placeholder="例如：定制师 / 教练 / 上司" />
        </label>
        <label>
          女方角色
          <input placeholder="例如：试衣客人 / 学员 / 新人下属" />
        </label>
        <div class="profile-pair">
          <div>
            <span class="eyebrow">男方档案</span>
            <strong>${maleProfile ? escapeHtml(maleProfile.name) : "默认档案"}</strong>
          </div>
          <div>
            <span class="eyebrow">女方档案</span>
            <strong>${femaleProfile ? escapeHtml(femaleProfile.name) : "默认档案"}</strong>
          </div>
        </div>
      </div>
      <button class="btn primary" type="button" data-action="placeholder">生成完整剧本</button>
    </section>
  `;
}

function getContinuationPool() {
  const pool = state.continueTab === "generated" ? state.generated : scriptLibrary;
  return pool.filter((script) => {
    const text = `${script.title} ${script.roles} ${script.tagline} ${script.tone} ${script.theme}`.toLowerCase();
    const searchMatch = !state.search.trim() || text.includes(state.search.trim().toLowerCase());
    const savedMatch = state.continueTab !== "library" || !state.librarySavedOnly || isSaved(script.id);
    return searchMatch && savedMatch;
  });
}

function renderContinue() {
  const pool = getContinuationPool();
  return `
    <section class="screen stack">
      ${renderTopbar("续写")}
      <div>
        <span class="eyebrow">入口占位</span>
        <h1>选择一个剧本继续写</h1>
        <p class="lead">后续会自动命名为 II、III，并保留历史生成记录。现在先把选择入口和搜索流程放好。</p>
      </div>
      <div class="tabs">
        <button class="tab ${state.continueTab === "library" ? "active" : ""}" type="button" data-action="set-continue-tab" data-tab="library">剧本库</button>
        <button class="tab ${state.continueTab === "generated" ? "active" : ""}" type="button" data-action="set-continue-tab" data-tab="generated">我的生成</button>
      </div>
      <label>
        搜索
        <input data-input="search" value="${escapeHtml(state.search)}" placeholder="搜索标题、角色、题材" />
      </label>
      ${
        state.continueTab === "library"
          ? `<label class="toggle-row">
              <input type="checkbox" data-action="toggle-library-saved" ${state.librarySavedOnly ? "checked" : ""} />
              <span>只看已收藏</span>
            </label>`
          : ""
      }
      <div class="poster-grid">
        ${
          pool.length
            ? pool
                .map(
                  (script) => `
                    <div class="continue-item">
                      ${renderPoster(script, "open-preview")}
                      <button class="btn primary" type="button" data-action="placeholder">续写为 ${escapeHtml(script.title)} II</button>
                    </div>
                  `
                )
                .join("")
            : `<div class="empty">没有找到可续写的剧本。</div>`
        }
      </div>
    </section>
  `;
}

function renderMine() {
  const savedScripts = getAllScripts().filter((script) => isSaved(script.id));
  const generatedScripts = state.generated;
  const scripts = state.mineTab === "saved" ? savedScripts : generatedScripts;
  return `
    <section class="screen stack">
      ${renderTopbar("我的剧本")}
      <div>
        <span class="eyebrow">本地保存</span>
        <h1>收藏与已生成</h1>
        <p class="lead">当前版本只保存在这个浏览器里，可以随时清空。</p>
      </div>
      <div class="tabs">
        <button class="tab ${state.mineTab === "saved" ? "active" : ""}" type="button" data-action="set-mine-tab" data-tab="saved">收藏</button>
        <button class="tab ${state.mineTab === "generated" ? "active" : ""}" type="button" data-action="set-mine-tab" data-tab="generated">生成</button>
      </div>
      <div class="poster-grid">
        ${
          scripts.length
            ? scripts.map((script) => renderPoster(script, "open-preview")).join("")
            : `<div class="empty">还没有收藏或生成的剧本。</div>`
        }
      </div>
      ${savedScripts.length || generatedScripts.length ? `<button class="btn danger" type="button" data-action="clear-all">清空本地记录</button>` : ""}
    </section>
  `;
}

function render() {
  const app = document.querySelector("#app");
  const screens = {
    home: renderHome,
    random: renderRandom,
    profiles: renderProfiles,
    profileForm: renderProfileForm,
    profileUnlock: renderProfileUnlock,
    library: renderLibrary,
    preview: renderPreview,
    cards: renderCards,
    custom: renderCustom,
    continue: renderContinue,
    mine: renderMine
  };
  app.innerHTML = (screens[state.screen] || renderHome)();
}

function randomScript() {
  const pool = scriptLibrary.filter((script) => script.id !== state.currentScriptId);
  const script = pool[Math.floor(Math.random() * pool.length)] || scriptLibrary[0];
  state.currentScriptId = script.id;
  setScreen("random");
}

function toggleSaved(id) {
  state.saved = isSaved(id) ? state.saved.filter((item) => item !== id) : [id, ...state.saved];
  saveSaved();
  render();
}

document.addEventListener("click", (event) => {
  const tab = event.target.closest("[data-tab-target]");
  if (tab) {
    const targetName = tab.dataset.tabTarget;
    document.querySelectorAll(".tab").forEach((item) => item.classList.toggle("active", item === tab));
    document.querySelectorAll(".tab-panel").forEach((panel) => panel.classList.toggle("active", panel.dataset.tab === targetName));
    return;
  }

  const target = event.target.closest("[data-action]");
  if (!target) return;
  const action = target.dataset.action;

  if (action === "confirm-age") {
    localStorage.setItem(STORAGE_KEYS.age, "true");
    state.showAgeModal = false;
    render();
  }

  if (action === "exit") {
    document.querySelector("#app").innerHTML = `<section class="screen empty">已退出。你可以直接关闭这个页面。</section>`;
  }

  if (action === "go") {
    setScreen(target.dataset.target);
  }

  if (action === "new-profile") {
    state.profileRole = target.dataset.role;
    state.profileEditingId = null;
    setScreen("profileForm");
  }

  if (action === "set-profile-role") {
    state.profileRole = target.dataset.role;
    render();
  }

  if (action === "select-profile") {
    if (target.dataset.role === "male") {
      state.selectedMaleProfileId = target.dataset.id;
    } else {
      state.selectedFemaleProfileId = target.dataset.id;
    }
    saveProfiles();
    render();
  }

  if (action === "edit-profile") {
    const profile = getProfile(target.dataset.id);
    if (!profile) return;
    state.pendingProfileAction = "edit";
    state.pendingProfileId = profile.id;
    state.unlockError = "";
    setScreen("profileUnlock");
  }

  if (action === "delete-profile") {
    const profile = getProfile(target.dataset.id);
    if (!profile) return;
    state.pendingProfileAction = "delete";
    state.pendingProfileId = profile.id;
    state.unlockError = "";
    setScreen("profileUnlock");
  }

  if (action === "confirm-profile-unlock") {
    const profile = getProfile(state.pendingProfileId);
    const pin = document.querySelector("[data-unlock-pin]")?.value.trim();
    if (!profile) {
      setScreen("profiles");
      return;
    }
    if (pin !== profile.pin) {
      state.unlockError = "密码不正确";
      render();
      return;
    }
    if (state.pendingProfileAction === "delete") {
      state.profiles = state.profiles.filter((item) => item.id !== profile.id);
      if (state.selectedMaleProfileId === profile.id) state.selectedMaleProfileId = "";
      if (state.selectedFemaleProfileId === profile.id) state.selectedFemaleProfileId = "";
      saveProfiles();
      state.pendingProfileId = "";
      state.pendingProfileAction = "";
      setScreen("profiles");
      return;
    }
    state.profileEditingId = profile.id;
    state.profileRole = profile.role;
    state.pendingProfileId = "";
    state.pendingProfileAction = "";
    setScreen("profileForm");
  }

  if (action === "save-profile") {
    const values = {};
    document.querySelectorAll("[data-profile-input]").forEach((input) => {
      values[input.dataset.profileInput] = input.value.trim();
    });
    if (!values.name) {
      alert("先给档案起个名字");
      return;
    }
    if (!/^\d{6}$/.test(values.pin || "")) {
      alert("密码需要是 6 位数字");
      return;
    }
    const existing = getProfile(state.profileEditingId);
    const profile = {
      id: existing?.id || `profile_${Date.now()}`,
      role: existing?.role || state.profileRole,
      name: values.name,
      pin: values.pin,
      likes: values.likes || "",
      avoids: values.avoids || "",
      notes: values.notes || "",
      updatedAt: new Date().toISOString()
    };
    state.profiles = existing
      ? state.profiles.map((item) => (item.id === existing.id ? profile : item))
      : [profile, ...state.profiles];
    if (profile.role === "male" && !state.selectedMaleProfileId) state.selectedMaleProfileId = profile.id;
    if (profile.role === "female" && !state.selectedFemaleProfileId) state.selectedFemaleProfileId = profile.id;
    saveProfiles();
    state.profileEditingId = null;
    setScreen("profiles");
  }

  if (action === "random") {
    randomScript();
  }

  if (action === "set-tone") {
    state.tone = target.dataset.value;
    state.theme = "全部题材";
    render();
  }

  if (action === "set-theme") {
    state.theme = target.dataset.value;
    render();
  }

  if (action === "toggle-avoid") {
    const value = target.dataset.value;
    state.avoids = state.avoids.includes(value)
      ? state.avoids.filter((item) => item !== value)
      : [...state.avoids, value];
    render();
  }

  if (action === "toggle-twist") {
    state.includeTwist = target.checked;
    render();
  }

  if (action === "toggle-library-saved") {
    state.librarySavedOnly = target.checked;
    render();
  }

  if (action === "recommend-by-profile") {
    state.tone = recommendToneFromProfiles();
    state.theme = "全部题材";
    render();
  }

  if (action === "set-mine-tab") {
    state.mineTab = target.dataset.tab;
    render();
  }

  if (action === "set-continue-tab") {
    state.continueTab = target.dataset.tab;
    render();
  }

  if (action === "placeholder") {
    alert("这个功能入口已经放好，下一步再接具体生成逻辑。");
  }

  if (action === "open-preview") {
    state.currentScriptId = target.dataset.id;
    setScreen("preview");
  }

  if (action === "save-script") {
    toggleSaved(target.dataset.id);
  }

  if (action === "generate-cards") {
    const base = getAllScripts().find((script) => script.id === target.dataset.id);
    if (base && !base.generatedAt) {
      const generated = makeGeneratedFrom(base);
      state.generated = [generated, ...state.generated].slice(0, 20);
      saveGenerated();
      state.currentScriptId = generated.id;
    }
    setScreen("cards");
  }

  if (action === "copy-role") {
    const url = `${location.origin}${location.pathname}?script=${encodeURIComponent(state.currentScriptId)}&role=${target.dataset.role}`;
    navigator.clipboard?.writeText(url);
    alert("已生成模拟链接。纯前端阶段只能在当前浏览器里完整查看。");
  }

  if (action === "clear-all") {
    if (confirm("确定清空本地收藏和已生成剧本吗？")) {
      state.saved = [];
      state.generated = [];
      saveSaved();
      saveGenerated();
      render();
    }
  }
});

document.addEventListener("input", (event) => {
  const target = event.target;
  if (!target.dataset.input) return;
  state[target.dataset.input] = target.value;
  if (target.dataset.input === "search") {
    clearTimeout(window.searchRenderTimer);
    window.searchRenderTimer = setTimeout(render, 250);
  }
});

function hydrateFromUrl() {
  const params = new URLSearchParams(location.search);
  const scriptId = params.get("script");
  const role = params.get("role");
  if (scriptId && getAllScripts().some((script) => script.id === scriptId)) {
    state.currentScriptId = scriptId;
    state.screen = "cards";
    setTimeout(() => {
      if (role) document.querySelector(`[data-tab-target="${role}"]`)?.click();
    }, 0);
  }
}

hydrateFromUrl();
render();
