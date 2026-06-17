const articles = [
  {
    id: 1,
    title: '科学跑步指南：如何避免运动损伤',
    summary: '跑步是最常见的运动方式，但错误的姿势和习惯可能导致膝盖、脚踝等部位损伤。本文介绍科学跑步的要点，帮你跑得更远、更健康。',
    category: 'exercise',
    categoryName: '运动健身',
    icon: '🏃',
    gradient: 'linear-gradient(135deg, #ff6b9d, #e84393)',
    cover: 'linear-gradient(135deg, #ff6b9d 0%, #c9b1ff 100%)',
    author: '李教练',
    authorAvatar: '🏃',
    authorBio: '国家高级跑步教练，10年跑步训练经验',
    publishTime: '2024-06-12 09:30',
    readTime: 8,
    views: 1256,
    likes: 89,
    favorites: 234,
    isLiked: false,
    isFavorited: false,
    tags: ['跑步', '膝盖保护', '热身'],
    sections: [
      { id: 's1', title: '一、为什么要重视跑步姿势' },
      { id: 's2', title: '二、正确的跑步姿势分解' },
      { id: 's3', title: '三、跑步前的热身动作' },
      { id: 's4', title: '四、跑步后的拉伸放松' },
      { id: 's5', title: '五、常见跑步损伤及预防' }
    ],
    content: `
      <p>跑步是一项看似简单实则技术含量很高的运动。错误的跑步姿势不仅会让运动效果大打折扣，还可能给身体带来不可逆的损伤。据调查，超过 60% 的跑步爱好者曾经历过不同程度的膝关节或踝关节问题。</p>
      <h3 id="s1">一、为什么要重视跑步姿势</h3>
      <p>良好的跑步姿势能够让我们以更少的能量消耗完成更长的距离,同时大大降低受伤风险。不正确的姿势会导致关节承受过大的冲击力,长期积累容易形成慢性劳损。</p>
      <blockquote>跑步不是用腿在跑,而是用核心带动全身的协调运动。</blockquote>
      <h3 id="s2">二、正确的跑步姿势分解</h3>
      <p><strong>1. 头部与视线</strong>:保持头部正直,目视前方约 30-50 米处,不要低头或抬头。</p>
      <p><strong>2. 肩部放松</strong>:双肩自然下沉,不要耸肩。手臂自然摆动,前后摆臂而非左右。</p>
      <p><strong>3. 躯干稳定</strong>:核心肌群保持微微收紧,身体微微前倾(从脚踝处前倾,非腰部)。</p>
      <p><strong>4. 步频与步幅</strong>:理想步频为每分钟 170-180 步,步幅不宜过大。</p>
      <p><strong>5. 落脚方式</strong>:推荐中足或前脚掌先着地,避免脚跟过度着地带来的刹车效应。</p>
      <h3 id="s3">三、跑步前的热身动作</h3>
      <p>充分的热身可以提升肌肉温度、增加关节灵活性、激活心肺系统。建议进行 5-10 分钟的动态热身:</p>
      <ul>
        <li>原地高抬腿 30 秒 × 2 组</li>
        <li>开合跳 30 秒 × 2 组</li>
        <li>动态弓步转体 10 次/侧</li>
        <li>踝关节绕环 10 次/侧</li>
        <li>髋关节环绕 10 次/方向</li>
      </ul>
      <h3 id="s4">四、跑步后的拉伸放松</h3>
      <p>跑后拉伸每个动作保持 30 秒,主要针对:</p>
      <ul>
        <li>小腿后侧(腓肠肌、比目鱼肌)</li>
        <li>大腿前侧(股四头肌)</li>
        <li>大腿后侧(腘绳肌)</li>
        <li>髋屈肌(髂腰肌)</li>
      </ul>
      <h3 id="s5">五、常见跑步损伤及预防</h3>
      <p><strong>1. 跑步膝</strong>:多由髌骨轨迹异常引起,可通过加强臀中肌力量缓解。</p>
      <p><strong>2. 跟腱炎</strong>:突然增加跑量是主因,建议每周跑量增幅不超过 10%。</p>
      <p><strong>3. 足底筋膜炎</strong>:选择合适的跑鞋,加强足弓训练。</p>
      <p>科学的跑步不仅能强身健体,更是一种生活态度。坚持正确的姿势,让每一次奔跑都成为享受。</p>
    `
  },
  {
    id: 2,
    title: '运动前后应该吃什么？营养师详解运动饮食黄金法则',
    summary: '合理的饮食搭配能让运动效果事半功倍。运动前补充碳水化合物,运动后及时补充蛋白质,科学搭配让训练事半功倍。',
    category: 'nutrition',
    categoryName: '营养饮食',
    icon: '🥗',
    gradient: 'linear-gradient(135deg, #7edec1, #2ecc71)',
    cover: 'linear-gradient(135deg, #7edec1 0%, #89c4f4 100%)',
    author: '张营养师',
    authorAvatar: '🥗',
    authorBio: '注册营养师,运动营养专家',
    publishTime: '2024-06-10 14:20',
    readTime: 6,
    views: 982,
    likes: 67,
    favorites: 156,
    isLiked: false,
    isFavorited: false,
    tags: ['饮食', '蛋白质', '碳水'],
    sections: [
      { id: 's1', title: '一、运动前 1-2 小时吃什么' },
      { id: 's2', title: '二、运动中如何补水补能' },
      { id: 's3', title: '三、运动后 30 分钟黄金窗口' },
      { id: 's4', title: '四、增肌 vs 减脂饮食差异' }
    ],
    content: `
      <p>运动表现和恢复效果,30% 取决于训练,70% 取决于营养。科学搭配运动饮食,可以让训练效果翻倍。</p>
      <h3 id="s1">一、运动前 1-2 小时吃什么</h3>
      <p>运动前的核心目标是提供充足的能量,同时避免胃肠负担。建议摄入以碳水化合物为主的中等 GI 食物:</p>
      <ul>
        <li>香蕉 1-2 根 + 全麦面包 1-2 片</li>
        <li>燕麦粥 1 碗 + 蓝莓</li>
        <li>紫薯 1 个 + 鸡蛋 1 个</li>
        <li>希腊酸奶 + 蜂蜜</li>
      </ul>
      <p>运动前 30 分钟内,不宜大量进食,可以喝一杯温水或淡盐水。</p>
      <h3 id="s2">二、运动中如何补水补能</h3>
      <p>运动中每 15-20 分钟补充 150-200ml 水。超过 1 小时的高强度运动,建议补充含电解质的运动饮料,或者在水里加少许盐和蜂蜜。</p>
      <blockquote>不要等口渴才喝水,口渴时身体已经轻度脱水 2%。</blockquote>
      <h3 id="s3">三、运动后 30 分钟黄金窗口</h3>
      <p>运动后 30 分钟是肌肉吸收营养的黄金期,推荐 3:1 的碳水和蛋白比例:</p>
      <ul>
        <li>乳清蛋白 30g + 香蕉 1 根</li>
        <li>鸡胸肉 100g + 糙米饭 1 碗 + 蔬菜</li>
        <li>鸡蛋 2 个 + 全麦三明治</li>
        <li>牛奶 250ml + 燕麦</li>
      </ul>
      <h3 id="s4">四、增肌 vs 减脂饮食差异</h3>
      <p><strong>增肌期</strong>:蛋白质摄入量 1.6-2.2g/kg 体重,热量盈余 200-500 大卡/天。</p>
      <p><strong>减脂期</strong>:蛋白质摄入量 1.8-2.4g/kg 体重,热量缺口 300-500 大卡/天,碳水适量降低但不能完全戒断。</p>
      <p>记住:没有最好的饮食,只有最适合你的饮食。建议根据训练强度和身体反馈持续调整。</p>
    `
  },
  {
    id: 3,
    title: '运动后如何快速恢复？专业恢复指南',
    summary: '高强度运动后,身体需要充分的恢复。拉伸、按摩、充足睡眠和营养补充是恢复的关键,4 个维度帮你满血复活。',
    category: 'recovery',
    categoryName: '恢复休息',
    icon: '😴',
    gradient: 'linear-gradient(135deg, #c9b1ff, #9b59b6)',
    cover: 'linear-gradient(135deg, #c9b1ff 0%, #ffb8b8 100%)',
    author: '王康复师',
    authorAvatar: '😴',
    authorBio: '运动康复师,前国家游泳队队医',
    publishTime: '2024-06-08 11:00',
    readTime: 5,
    views: 756,
    likes: 45,
    favorites: 98,
    isLiked: false,
    isFavorited: false,
    tags: ['恢复', '睡眠', '拉伸'],
    sections: [
      { id: 's1', title: '一、运动后的 30 分钟' },
      { id: 's2', title: '二、拉伸与泡沫轴放松' },
      { id: 's3', title: '三、营养与水分补充' },
      { id: 's4', title: '四、保证高质量睡眠' }
    ],
    content: `
      <p>"不会恢复,等于白练"。训练是破坏,恢复才是重建。科学的恢复能让训练效果叠加,反之则容易陷入越练越累的恶性循环。</p>
      <h3 id="s1">一、运动后的 30 分钟</h3>
      <p>运动结束后不要立即坐下或蹲下,应该进行 5-10 分钟的低强度活动(慢走、慢骑),让心率平稳下降到接近静息状态。</p>
      <h3 id="s2">二、拉伸与泡沫轴放松</h3>
      <p>每个拉伸动作保持 30 秒,主要针对当天训练部位。泡沫轴可以松解筋膜粘连,缓解延迟性肌肉酸痛(DOMS)。</p>
      <ul>
        <li>股四头肌:单膝跪地,另一只手扳住脚踝</li>
        <li>腘绳肌:坐姿前屈</li>
        <li>小腿:弓步推墙</li>
        <li>臀部:4 字形拉伸</li>
      </ul>
      <h3 id="s3">三、营养与水分补充</h3>
      <p>运动后 30 分钟内补充蛋白质 + 碳水,运动后 1 小时内补充流失的水分和电解质。每丢失 1kg 体重,需补充 1.5L 水。</p>
      <h3 id="s4">四、保证高质量睡眠</h3>
      <blockquote>睡眠是最好、最便宜的恢复方式。</blockquote>
      <p>运动后建议保证 7-9 小时睡眠,生长激素在深度睡眠时分泌最旺盛,是肌肉修复的黄金期。睡前 1 小时避免使用电子设备,营造黑暗、凉爽的睡眠环境。</p>
      <p>高强度训练后,可以适当安排按摩、泡澡(38-40°C,15-20 分钟)促进血液循环,加速代谢废物排出。</p>
    `
  },
  {
    id: 4,
    title: '膝盖疼痛的预防与处理：跑者必读',
    summary: '膝盖是运动中最容易受伤的部位之一。了解正确的运动姿势、选择合适的鞋子、加强腿部肌肉训练,让你的膝盖更耐用。',
    category: 'injury',
    categoryName: '伤病预防',
    icon: '🩹',
    gradient: 'linear-gradient(135deg, #89c4f4, #3498db)',
    cover: 'linear-gradient(135deg, #89c4f4 0%, #c9b1ff 100%)',
    author: '陈医生',
    authorAvatar: '🩹',
    authorBio: '运动医学科主治医师,北体大运动医学博士',
    publishTime: '2024-06-05 16:45',
    readTime: 7,
    views: 1543,
    likes: 112,
    favorites: 287,
    isLiked: false,
    isFavorited: false,
    tags: ['膝盖', '跑步膝', '康复'],
    sections: [
      { id: 's1', title: '一、为什么膝盖容易受伤' },
      { id: 's2', title: '二、3 个自测方法' },
      { id: 's3', title: '三、膝盖周围力量训练' },
      { id: 's4', title: '四、伤后应急处理 RICE 原则' }
    ],
    content: `
      <p>膝关节是人体最大、最复杂的关节,承受着巨大的压力。跑步时膝关节承受的力可达体重的 3-4 倍,这也是为什么跑者经常出现膝盖问题。</p>
      <h3 id="s1">一、为什么膝盖容易受伤</h3>
      <p>膝关节结构复杂(骨头、半月板、韧带、肌腱),任何环节出现问题都可能导致疼痛。常见原因包括:</p>
      <ul>
        <li>跑姿错误(过度内旋、足跟着地)</li>
        <li>跑量突增(每周增幅超过 10%)</li>
        <li>股四头肌/臀中肌力量不足</li>
        <li>跑鞋选择不当或过度磨损</li>
        <li>体重过大</li>
      </ul>
      <h3 id="s2">二、3 个自测方法</h3>
      <p><strong>1. 单腿下蹲测试</strong>:单腿下蹲至大腿与地面平行,看膝盖是否内扣、能否保持稳定。</p>
      <p><strong>2. 髌骨摩擦测试</strong>:用手按压髌骨,屈伸膝盖,如有摩擦感或疼痛提示髌骨软化。</p>
      <p><strong>3. 步态观察</strong>:从身后观察跑步时膝盖是否过度内扣(knock-knee)。</p>
      <h3 id="s3">三、膝盖周围力量训练</h3>
      <ul>
        <li>靠墙静蹲:每次 30-60 秒,3 组</li>
        <li>直腿抬高:15 次/侧,3 组</li>
        <li>侧卧抬腿:15 次/侧,3 组</li>
        <li>臀桥:15 次,3 组</li>
        <li>单腿罗马尼亚硬拉:10 次/侧,3 组</li>
      </ul>
      <h3 id="s4">四、伤后应急处理 RICE 原则</h3>
      <blockquote><strong>R</strong>est 休息 - <strong>I</strong>ce 冰敷 - <strong>C</strong>ompression 加压 - <strong>E</strong>levation 抬高</blockquote>
      <p>急性损伤 24-48 小时内冰敷 15-20 分钟/次,每 2-3 小时一次。如果疼痛持续超过 1 周,或出现肿胀、绞锁,务必及时就医,不要盲目坚持训练。</p>
      <p>预防永远大于治疗。重视跑前热身、跑后拉伸,循序渐进增加跑量,选择合适的装备,你的膝盖会感谢你。</p>
    `
  },
  {
    id: 5,
    title: '瑜伽入门：10 个基础体式详解',
    summary: '瑜伽是一项适合所有人的运动,能够提升柔韧性、平衡感和内心平静。本文介绍 10 个基础瑜伽体式,初学者必看。',
    category: 'exercise',
    categoryName: '运动健身',
    icon: '🧘',
    gradient: 'linear-gradient(135deg, #ffb8b8, #e74c3c)',
    cover: 'linear-gradient(135deg, #ffb8b8 0%, #ffd93d 100%)',
    author: '林瑜伽师',
    authorAvatar: '🧘',
    authorBio: 'E-RYT 500 认证瑜伽导师,10 年教学经验',
    publishTime: '2024-06-02 19:30',
    readTime: 10,
    views: 2341,
    likes: 156,
    favorites: 412,
    isLiked: false,
    isFavorited: false,
    tags: ['瑜伽', '柔韧', '冥想'],
    sections: [
      { id: 's1', title: '一、瑜伽呼吸法基础' },
      { id: 's2', title: '二、站立体式' },
      { id: 's3', title: '三、坐姿与前屈' },
      { id: 's4', title: '四、放松体式' }
    ],
    content: `
      <p>瑜伽(Yoga)源自古印度,意为"连接、合一"。现代瑜伽融合了体式、呼吸、冥想,适合任何年龄、任何体质的人群。</p>
      <h3 id="s1">一、瑜伽呼吸法基础</h3>
      <p>腹式呼吸是瑜伽的基础:吸气时腹部鼓起,呼气时腹部内收。每组体式保持 5 个深呼吸。</p>
      <h3 id="s2">二、站立体式</h3>
      <p><strong>1. 山式(Mountain Pose)</strong>:双脚分开与髋同宽,重心均匀分布,头顶向天花板延伸。看似简单,实则是一切体式的基础。</p>
      <p><strong>2. 战士一式(Warrior I)</strong>:前腿屈膝 90°,后腿伸直,双手上举合十,髋部摆正。</p>
      <p><strong>3. 战士二式(Warrior II)</strong>:在战士一基础上打开髋部,双臂侧平举,目视前方手指方向。</p>
      <p><strong>4. 三角式(Triangle Pose)</strong>:双脚分开约一腿长,前脚朝前,后脚内扣,身体侧屈,一手触踝一手向天花板延伸。</p>
      <p><strong>5. 树式(Tree Pose)</strong>:单腿站立,另一脚贴于大腿内侧(避开膝盖),双手合十于胸前。锻炼平衡与专注。</p>
      <h3 id="s3">三、坐姿与前屈</h3>
      <p><strong>6. 坐姿前屈(Seated Forward Bend)</strong>:双腿并拢伸直,从髋部折叠,双手够向脚尖。拉伸腘绳肌和背部。</p>
      <p><strong>7. 蝴蝶式(Butterfly Pose)</strong>:坐姿屈膝,双脚相对,上下煽动膝盖。打开髋部。</p>
      <p><strong>8. 眼镜蛇式(Cobra Pose)</strong>:俯卧,双手撑于胸侧,缓慢抬起上半身,肩膀远离耳朵。强化背部。</p>
      <h3 id="s4">四、放松体式</h3>
      <p><strong>9. 婴儿式(Child's Pose)</strong>:跪坐于脚踝,额头贴地,手臂前伸或放于体侧。在体式之间休息。</p>
      <p><strong>10. 挺尸式(Corpse Pose)</strong>:仰卧,双脚自然分开,双手放于体侧,掌心向上。练习结束必做,5-10 分钟。</p>
      <blockquote>瑜伽不是表演,而是与身体的对话。听从身体的声音,不强求、不攀比。</blockquote>
      <p>初学者建议每周 3-4 次,每次 30-60 分钟。坚持 3 个月,你会发现身体和心态都会有明显变化。</p>
    `
  },
  {
    id: 6,
    title: '减脂饮食计划：健康瘦身不反弹',
    summary: '减脂的关键是热量缺口,但节食并不是好方法。科学的减脂饮食应该保证营养均衡,3 餐 + 2 加餐让你越吃越瘦。',
    category: 'nutrition',
    categoryName: '营养饮食',
    icon: '🥑',
    gradient: 'linear-gradient(135deg, #ffd93d, #f39c12)',
    cover: 'linear-gradient(135deg, #ffd93d 0%, #7edec1 100%)',
    author: '吴减脂教练',
    authorAvatar: '🥑',
    authorBio: 'NSCA 认证私教,5 年减脂指导经验',
    publishTime: '2024-05-30 08:15',
    readTime: 7,
    views: 1876,
    likes: 134,
    favorites: 345,
    isLiked: false,
    isFavorited: false,
    tags: ['减脂', '饮食', '健康'],
    sections: [
      { id: 's1', title: '一、减脂的核心原理' },
      { id: 's2', title: '二、一日饮食示范' },
      { id: 's3', title: '三、减脂期常见误区' }
    ],
    content: `
      <p>减脂的底层逻辑非常简单:消耗的热量 > 摄入的热量。但"少吃"绝不是答案,营养均衡 + 合理热量缺口才是可持续的方式。</p>
      <h3 id="s1">一、减脂的核心原理</h3>
      <p>健康减脂建议:每日热量缺口 300-500 大卡,每周减重 0.5-1kg。缺口太大(>700 大卡)容易导致:</p>
      <ul>
        <li>肌肉流失,基础代谢下降</li>
        <li>激素紊乱(尤其女性月经问题)</li>
        <li>情绪波动、注意力下降</li>
        <li>反弹风险高</li>
      </ul>
      <h3 id="s2">二、一日饮食示范(1500 大卡)</h3>
      <p><strong>早餐(400 大卡)</strong>:2 个水煮蛋 + 1 片全麦面包 + 1 个小番茄 + 200ml 低脂牛奶</p>
      <p><strong>上午加餐(100 大卡)</strong>:1 个苹果 + 10 颗杏仁</p>
      <p><strong>午餐(500 大卡)</strong>:糙米饭 100g + 鸡胸肉 150g + 西兰花 200g + 橄榄油 5g</p>
      <p><strong>下午加餐(100 大卡)</strong>:希腊酸奶 100g</p>
      <p><strong>晚餐(400 大卡)</strong>:三文鱼 120g + 杂粮饭 80g + 菠菜 200g</p>
      <h3 id="s3">三、减脂期常见误区</h3>
      <p><strong>误区 1:不吃主食</strong>:主食是大脑和肌肉的主要能量来源,完全戒断会让你疲惫、易怒、难坚持。</p>
      <p><strong>误区 2:只吃水果蔬菜</strong>:蛋白质严重不足,掉肌肉比掉脂肪快,得不偿失。</p>
      <p><strong>误区 3:相信局部减脂</strong>:不存在"瘦腿""瘦肚子",减脂是全身性的。</p>
      <p><strong>误区 4:过分关注体重</strong>:建议每周同一时间空腹测量 1-2 次,关注围度和体脂率变化,体重波动是正常现象。</p>
      <blockquote>减脂是一场持久战,健康的生活方式比短期节食重要一万倍。</blockquote>
      <p>找到适合自己的饮食节奏,搭配规律运动,体型的变化会在 1-2 个月后逐渐显现。耐心,是减脂最重要的品质。</p>
    `
  },
  {
    id: 7,
    title: 'HIIT 训练：燃脂效率最高的运动方式',
    summary: 'HIIT(高强度间歇训练)被认为是单位时间燃脂效率最高的训练方式。每次 20 分钟,效果超过 1 小时慢跑。',
    category: 'exercise',
    categoryName: '运动健身',
    icon: '⚡',
    gradient: 'linear-gradient(135deg, #ff4785, #ff6b9d)',
    cover: 'linear-gradient(135deg, #ff4785 0%, #ffd93d 100%)',
    author: '赵燃脂教练',
    authorAvatar: '⚡',
    authorBio: 'ACE 认证私教,HIIT 训练专家',
    publishTime: '2024-05-25 17:00',
    readTime: 6,
    views: 1678,
    likes: 98,
    favorites: 256,
    isLiked: false,
    isFavorited: false,
    tags: ['HIIT', '燃脂', '高效'],
    sections: [
      { id: 's1', title: '一、什么是 HIIT' },
      { id: 's2', title: '二、新手 HIIT 训练计划' },
      { id: 's3', title: '三、HIIT 注意事项' }
    ],
    content: `
      <p>HIIT(High Intensity Interval Training)即高强度间歇训练,通过短时间高强度爆发+低强度恢复的交替,达到燃脂和提升心肺的目的。</p>
      <h3 id="s1">一、什么是 HIIT</h3>
      <p>典型的 HIIT 训练结构:20 秒高强度运动 + 10 秒休息,循环 8 组,共 4 分钟(Tabata 协议)。</p>
      <p>HIIT 的优势不仅在于运动中消耗,更在于"运动后过量氧耗(EPOC)"——运动后 24 小时身体仍然在高效燃脂。</p>
      <h3 id="s2">二、新手 HIIT 训练计划</h3>
      <p>以下 6 个动作,每个 30 秒高强度 + 30 秒休息,循环 3-4 轮:</p>
      <ul>
        <li>开合跳</li>
        <li>高抬腿</li>
        <li>波比跳(可退阶)</li>
        <li>俯卧撑(可跪姿)</li>
        <li>深蹲跳</li>
        <li>登山者</li>
      </ul>
      <p>每周 3 次,每次 15-20 分钟即可,新手建议穿插 1-2 次中等强度有氧。</p>
      <h3 id="s3">三、HIIT 注意事项</h3>
      <blockquote>HIIT 不是越累越好,动作质量永远是第一位。</blockquote>
      <ul>
        <li>心血管疾病患者、关节损伤者不适合 HIIT</li>
        <li>训练前务必充分热身</li>
        <li>保证动作标准,避免代偿</li>
        <li>训练后做好拉伸放松</li>
        <li>每周不超过 4 次,给身体恢复时间</li>
      </ul>
    `
  },
  {
    id: 8,
    title: '深蹲标准动作：练就完美下肢力量',
    summary: '深蹲是力量训练的"动作之王",练好深蹲不仅能塑造下肢线条,还能提升运动表现。本文详解标准深蹲的每一个细节。',
    category: 'exercise',
    categoryName: '运动健身',
    icon: '🦵',
    gradient: 'linear-gradient(135deg, #89c4f4, #c9b1ff)',
    cover: 'linear-gradient(135deg, #89c4f4 0%, #ffb8b8 100%)',
    author: '孙力量教练',
    authorAvatar: '🦵',
    authorBio: 'NSCA 认证力量训练专家',
    publishTime: '2024-05-20 10:30',
    readTime: 8,
    views: 1432,
    likes: 87,
    favorites: 198,
    isLiked: false,
    isFavorited: false,
    tags: ['深蹲', '下肢', '力量'],
    sections: [
      { id: 's1', title: '一、深蹲的标准姿势' },
      { id: 's2', title: '二、常见错误动作' },
      { id: 's3', title: '三、深蹲训练计划' }
    ],
    content: `
      <p>深蹲被誉为"力量训练之王",一个动作可以同时刺激 200 多个肌群,包括股四头肌、臀大肌、腘绳肌、核心肌群等。</p>
      <h3 id="s1">一、深蹲的标准姿势</h3>
      <p><strong>1. 站距</strong>:双脚分开与肩同宽或略宽,脚尖外展 30°-45°。</p>
      <p><strong>2. 下蹲</strong>:吸气,核心收紧,屈髋屈膝同时下蹲,大腿至少与地面平行。</p>
      <p><strong>3. 膝盖轨迹</strong>:膝盖与脚尖方向一致,不要内扣。</p>
      <p><strong>4. 背部</strong>:保持自然中立,不要过度前倾或弓背。</p>
      <p><strong>5. 起身</strong>:呼气,脚跟发力,臀腿同时发力站起。</p>
      <h3 id="s2">二、常见错误动作</h3>
      <ul>
        <li><strong>膝盖内扣</strong>:最常见错误,长期会导致膝盖损伤</li>
        <li><strong>过度前倾</strong>:重心不稳,腰部压力过大</li>
        <li><strong>下蹲不够</strong>:深度不足影响训练效果</li>
        <li><strong>脚跟离地</strong>:柔韧性不足或姿势错误</li>
        <li><strong>塌腰弓背</strong>:核心力量不足</li>
      </ul>
      <h3 id="s3">三、深蹲训练计划(初学者)</h3>
      <p>每周 2-3 次,每次 3-4 组,每组 12-15 次:</p>
      <ul>
        <li>热身:自重深蹲 15 次 × 1 组</li>
        <li>正式:徒手深蹲 / 壶铃深蹲 / 杠铃深蹲</li>
        <li>辅助:臀桥 15 次 × 3 组</li>
        <li>拉伸:股四头肌、腘绳肌、髋屈肌各 30 秒</li>
      </ul>
      <blockquote>深蹲是终身受用的动作,值得花时间打磨每一个细节。</blockquote>
    `
  }
]

const comments = {
  1: [
    { id: 1, username: '跑者小白', avatar: '🐰', avatarBg: 'var(--sky-light)', content: '终于有人把跑姿讲清楚了,之前膝盖疼就是姿势不对!', time: '2024-06-13 10:30', likes: 12 },
    { id: 2, username: '健身达人', avatar: '🦁', avatarBg: 'var(--yellow-pale)', content: '建议再加一些关于跑鞋选择的内容~', time: '2024-06-13 14:20', likes: 8 },
    { id: 3, username: '瑜伽姐姐', avatar: '🦋', avatarBg: 'var(--lavender-light)', content: '已收藏,准备开始科学跑步了!', time: '2024-06-14 09:15', likes: 5 }
  ],
  2: [
    { id: 1, username: '减脂中', avatar: '🐱', avatarBg: 'var(--pink-pale)', content: '原来减脂期蛋白质要吃这么多!', time: '2024-06-11 16:40', likes: 15 }
  ],
  3: [],
  4: [
    { id: 1, username: '膝盖康复者', avatar: '🐶', avatarBg: 'var(--mint-pale)', content: '靠墙静蹲真的有用,我坚持了 2 个月膝盖好多了', time: '2024-06-06 11:25', likes: 23 }
  ],
  5: [
    { id: 1, username: '瑜伽新手', avatar: '🌸', avatarBg: 'var(--pink-pale)', content: '刚买了瑜伽垫,跟着练!', time: '2024-06-03 08:00', likes: 6 },
    { id: 2, username: '小白', avatar: '🐨', avatarBg: 'var(--lavender-light)', content: '树式真的很难,站不稳怎么办?', time: '2024-06-03 12:30', likes: 4 }
  ],
  6: [
    { id: 1, username: '想瘦的小李', avatar: '🐯', avatarBg: 'var(--yellow-pale)', content: '一周食谱太实用了,准备这周就试!', time: '2024-05-31 09:20', likes: 18 }
  ],
  7: [],
  8: [
    { id: 1, username: '深蹲爱好者', avatar: '🦊', avatarBg: 'var(--pink-pale)', content: '一直在练深蹲,但膝盖内扣的问题没注意过,谢谢提醒!', time: '2024-05-21 15:40', likes: 11 }
  ]
}

const categories = [
  { id: 'all', name: '全部', icon: '📚' },
  { id: 'exercise', name: '运动健身', icon: '🏃' },
  { id: 'nutrition', name: '营养饮食', icon: '🥗' },
  { id: 'recovery', name: '恢复休息', icon: '😴' },
  { id: 'injury', name: '伤病预防', icon: '🩹' }
]

export default [
  {
    url: '/api/knowledge/categories',
    method: 'get',
    response: () => {
      return {
        code: 200,
        data: categories
      }
    }
  },
  {
    url: '/api/knowledge/list',
    method: 'get',
    response: ({ query }) => {
      const page = Number(query.page) || 1
      const pageSize = Number(query.pageSize) || 9
      const category = query.category
      const keyword = (query.keyword || '').trim()

      let list = articles.map(({ content, sections, ...rest }) => rest)
      if (category && category !== 'all') {
        list = list.filter(a => a.category === category)
      }
      if (keyword) {
        list = list.filter(a =>
          a.title.includes(keyword) || a.summary.includes(keyword) || a.tags.some(t => t.includes(keyword))
        )
      }

      const start = (page - 1) * pageSize
      const end = start + pageSize
      return {
        code: 200,
        data: {
          list: list.slice(start, end),
          total: list.length
        }
      }
    }
  },
  {
    url: '/api/knowledge/detail/:id',
    method: 'get',
    response: ({ query }) => {
      const article = articles.find(a => a.id === Number(query.id))
      if (!article) {
        return {
          code: 404,
          message: '文章不存在'
        }
      }
      return {
        code: 200,
        data: article
      }
    }
  },
  {
    url: '/api/knowledge/like/:id',
    method: 'post',
    response: ({ query }) => {
      const article = articles.find(a => a.id === Number(query.id))
      if (!article) {
        return {
          code: 404,
          message: '文章不存在'
        }
      }
      article.isLiked = !article.isLiked
      article.likes += article.isLiked ? 1 : -1
      return {
        code: 200,
        data: { liked: article.isLiked, likes: article.likes }
      }
    }
  },
  {
    url: '/api/knowledge/favorite/:id',
    method: 'post',
    response: ({ query }) => {
      const article = articles.find(a => a.id === Number(query.id))
      if (!article) {
        return {
          code: 404,
          message: '文章不存在'
        }
      }
      article.isFavorited = !article.isFavorited
      article.favorites += article.isFavorited ? 1 : -1
      return {
        code: 200,
        data: { favorited: article.isFavorited, favorites: article.favorites }
      }
    }
  },
  {
    url: '/api/knowledge/view/:id',
    method: 'post',
    response: ({ query }) => {
      const article = articles.find(a => a.id === Number(query.id))
      if (article) {
        article.views += 1
      }
      return {
        code: 200,
        data: { views: article?.views || 0 }
      }
    }
  },
  {
    url: '/api/knowledge/related/:id',
    method: 'get',
    response: ({ query }) => {
      const article = articles.find(a => a.id === Number(query.id))
      if (!article) {
        return { code: 200, data: [] }
      }
      const related = articles
        .filter(a => a.id !== article.id && a.category === article.category)
        .slice(0, 3)
      const result = related.length > 0
        ? related
        : articles.filter(a => a.id !== article.id).slice(0, 3)
      return {
        code: 200,
        data: result.map(({ content, sections, ...rest }) => rest)
      }
    }
  },
  {
    url: '/api/knowledge/comments/:id',
    method: 'get',
    response: ({ query }) => {
      const id = Number(query.id)
      const list = comments[id] || []
      const page = Number(query.page) || 1
      const pageSize = Number(query.pageSize) || 20
      const start = (page - 1) * pageSize
      return {
        code: 200,
        data: {
          list: list.slice(start, start + pageSize),
          total: list.length
        }
      }
    }
  },
  {
    url: '/api/knowledge/comment/:id',
    method: 'post',
    response: ({ query, body }) => {
      const id = Number(query.id)
      if (!comments[id]) {
        comments[id] = []
      }
      const newComment = {
        id: Date.now(),
        username: body?.username || '当前用户',
        avatar: body?.avatar || '🌸',
        avatarBg: 'var(--yellow-pale)',
        content: body?.content || '',
        time: '刚刚',
        likes: 0
      }
      comments[id].unshift(newComment)
      return {
        code: 200,
        data: newComment
      }
    }
  },
  {
    url: '/api/knowledge/my/likes',
    method: 'get',
    response: () => {
      return {
        code: 200,
        data: articles
          .filter(a => a.isLiked)
          .map(({ content, sections, ...rest }) => ({
            ...rest,
            likedAt: '2024-06-' + (10 + (rest.id % 15)) + ' 14:30'
          }))
      }
    }
  },
  {
    url: '/api/knowledge/my/favorites',
    method: 'get',
    response: () => {
      return {
        code: 200,
        data: articles
          .filter(a => a.isFavorited)
          .map(({ content, sections, ...rest }) => ({
            ...rest,
            favoritedAt: '2024-06-' + (10 + (rest.id % 15)) + ' 09:15'
          }))
      }
    }
  },
  {
    url: '/api/knowledge/my/views',
    method: 'get',
    response: () => {
      const result = articles
        .slice()
        .sort((a, b) => b.views - a.views)
        .slice(0, 6)
        .map((a, i) => ({
          id: a.id,
          title: a.title,
          summary: a.summary,
          category: a.category,
          categoryName: a.categoryName,
          icon: a.icon,
          cover: a.cover,
          author: a.author,
          authorAvatar: a.authorAvatar,
          views: a.views,
          viewedAt: `2024-06-${10 + i} ${String(8 + i * 2).padStart(2, '0')}:${String((i * 13) % 60).padStart(2, '0')}`
        }))
      return {
        code: 200,
        data: result
      }
    }
  }
]
