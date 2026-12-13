/* ============================================================
   ZOMBIE ARMY 4: DEAD WAR — DỮ LIỆU VŨ KHÍ (Tổng hợp Việt hóa)
   Nguồn: Zombie Army Wiki (Fandom), Steam Community Guides,
   gameplay.tips, GamesHedge, 2UpSkill Tier List 2026, GameRant.
   Chỉ số dmg/dps là ĐIỂM ƯỚC TÍNH tổng hợp từ cộng đồng
   (game không công bố số liệu damage chính xác).
   ============================================================ */

const WEAPONS = [
/* ===================== SÚNG SĂN (SNIPER RIFLES) ===================== */
{
  id:"mosin", name:"Mosin-Nagant M91/30", img:"images/mosin.jpg",
  type:"sniper", typeVi:"Súng săn (Chính)", slot:"Chính", dlc:false,
  dmg:100, dps:35, rof:"Thấp", mag:"5 viên", range:"Rất xa", reload:"Chậm", acc:"Rất cao",
  tier:"A",
  desc:"Súng trường bolt-action Liên Xô, sát thương mỗi phát cao nhất game (ngang Lee No.4). Một phát trúng thân có thể hạ Grunt, cực mạnh khi nhắm điểm yếu của Elite. Nhược điểm: băng 5 viên và lên đạn chậm — bị zombie áp sát là phải đổi súng ngay.",
  pros:["Sát thương/viên cao nhất game","Hạ Grunt 1 phát trúng thân","Ống ngắm phóng đại lớn (x8→x12)","Gây sát thương diện rộng khi lắp Explosive Mod"],
  cons:["Băng chỉ 5 viên","Tốc độ bắn chậm (bolt-action)","Nạp đạn lâu, dễ bị áp sát"],
  upgrades:{
    note:"Cần 12 Upgrade Kit để mở hết cây nâng cấp (3 nhánh × 4 cấp).",
    branches:[
      {name:"Đạn nổ (Explosive Rounds)", tiers:[
        "Cấp 1 — Explosive Mod I: Đạn tích điện theo thời gian, khi sáng lên phát bắn kế tiếp gây nổ",
        "Cấp 2 — Explosive Mod II: Tăng nhẹ bán kính nổ (Rank 10)",
        "Cấp 3 — Chọn 1: Explosive Mod III (tăng mạnh bán kính nổ, Rank 20) HOẶC Damage Mod (tăng mạnh sát thương, Rank 20)"
      ]},
      {name:"Băng đạn (Bolt Mod)", tiers:[
        "Cấp 1 — Tăng băng lên 10 viên",
        "Cấp 2 — Tăng băng lên 12 viên (Rank 10)",
        "Cấp 3 — Chọn 1: Tăng băng lên 16 viên (Rank 20) HOẶC Nạp đạn bất kỳ lúc nào, không cần bắn hết băng (Rank 20)"
      ]},
      {name:"Ống ngắm (Scope)", tiers:[
        "Cấp 1 — Tăng độ phóng đại tối đa lên x8",
        "Cấp 2 — Tăng độ phóng đại tối đa lên x12 (Rank 10)",
        "Cấp 3 — Chọn 1: Vampyr Scope (mỗi phát chí mạng hồi máu, Rank 20) HOẶC Heavy Bayonet (lê nặng: tăng sát thương melee + hất ngã, Rank 20)"
      ]}
    ]
  },
  mastery:{ch:"Giết 200 zombie bằng headshot từ khoảng cách ≥50m", diff:"Dễ",
    tip:"Map HELL MACHINE — đoạn đầu zombie đi xuống đồi trong làn khói là khoảng cách 50m. Chạy lại checkpoint liên tục là xong."},
  farm:"Ưu tiên map Hell Machine (đoạn mở màn), hoặc các chương nhiều khoảng trống dài. Gắn Explosive III + Damage để farm đám đông hiệu quả."
},
{
  id:"lee4", name:"Lee No.4 Bolt-Action Rifle", img:"images/lee4.png",
  type:"sniper", typeVi:"Súng săn (Chính)", slot:"Chính", dlc:"DLC — Lee No.4 Bundle / Season Pass 2",
  dmg:100, dps:45, rof:"Trung bình", mag:"5–10 viên (nâng cấp)", range:"Rất xa", reload:"Trung bình", acc:"Rất cao",
  tier:"B",
  desc:"Súng bolt-action huyền thoại của Đế quốc Anh (Lee-Enfield No.4), dùng đạn .303 British mạnh ngang Mosin. Sát thương mỗi phát cao nhất game (song phong với Mosin) nhưng bắn nhanh hơn Mosin nhờ hệ thống khóa nòng 'cock-on-close'. Ống ngắm 4–8–12x tùy nâng cấp.",
  pros:["Sát thương/viên cao nhất game (ngang Mosin)","Bắn nhanh hơn Mosin","Băng nâng cấp tới 10 viên","Vùi lấp điểm yếu băng đạn của các súng bolt khác"],
  cons:["Vẫn là bolt-action: chậm hơn súng bán tự động","Độ chính xác khi bắn nhanh giảm rõ","Mở khóa bằng DLC"],
  upgrades:{note:"Súng DLC — mở mod bằng cách hoàn thành các THỬ THÁCH riêng của súng (không dùng Upgrade Kit). Mô tả nâng cấp trong game: ống ngắm 4x→8x→12x, tăng băng 5→10 viên.", branches:[]},
  mastery:{ch:"Giết 25 zombie bằng headshot ở tầm trên 25m, KHÔNG được trượt phát nào", diff:"Trung bình",
    tip:"Nhắm chắc tay từng phát một; chọn map ít zombie di chuyển nhanh (Hell Base). Headshot chậm rãi, không bắn liên thanh."},
  farm:"Cày ở các khu vực zombie đi thẳng về phía bạn (Hell Machine dốc khói, Zombie Zoo). Ưu tiên nâng độ phóng đại trước."
},
{
  id:"m1895", name:"M1895 Repeater", img:"images/m1895.jpg",
  type:"sniper", typeVi:"Súng săn (Chính)", slot:"Chính", dlc:"DLC — Repeater Rifle Bundle (Season Pass 1)",
  dmg:88, dps:52, rof:"Trung bình", mag:"5–7–10 viên", range:"Xa", reload:"Chậm", acc:"Cao",
  tier:"B",
  desc:"Súng đòn bẩy (lever-action) độc nhất game — 'cao tay ấn' giữa bolt-action và bán tự động: sát thương đứng thứ 2 toàn game (chỉ sau Mosin/Lee), bắn nhanh hơn bolt-action, nâng cấp được băng tới 10 viên. Nhược: nạp từng viên rất chậm (3.3–5 giây).",
  pros:["Sát thương/viên đứng thứ 2 game","Tốc độ bắn nhanh hơn bolt-action","Băng nâng cấp 7 hoặc 10 viên","Hạ Grunt 1 phát trúng thân"],
  cons:["Nạp đạn từng viên, rất chậm khi hết băng","Tầm xa và độ xuyên kém hơn bolt-action","Khó dùng khi bị vây"],
  upgrades:{note:"Súng DLC — mở mod bằng THỬ THÁCH riêng. Có thể nâng băng 5→7→10 viên và tăng tốc độ bắn.", branches:[]},
  mastery:{ch:"Giết 50 zombie mà KHÔNG trượt phát nào", diff:"Trung bình",
    tip:"Cứ ngắm chắc từng phát; đừng bắn liên tục. Chọn khu vực zombie đi thẳng, khoảng cách trung bình."},
  farm:"Map Hell Machine hoặc các đoạn hành lang hẹp. Gắn băng 10 viên nếu tự tin aim, băng 7 + tăng tốc bắn nếu muốn cày mastery nhanh."
},
{
  id:"m1903", name:"M1903 Springfield", img:"images/m1903.jpg",
  type:"sniper", typeVi:"Súng săn (Chính)", slot:"Chính", dlc:"DLC — Season Pass 2",
  dmg:90, dps:38, rof:"Thấp", mag:"5 viên", range:"Rất xa", reload:"Chậm", acc:"Rất cao",
  tier:"B",
  desc:"Súng bolt-action chuẩn của Mỹ trong Thế chiến I/II, trong Zombie Army 4 là lựa chọn bắn tỉa tầm xa cực chuẩn với ống ngắm mạnh. Sát thương cao gần ngang Mosin nhưng chậm hơn Lee No.4.",
  pros:["Sát thương/viên rất cao","Độ chính xác tuyệt vời tầm xa","Ống ngắm phóng đại lớn"],
  cons:["Bolt-action chậm","Băng đạn nhỏ","Ít dữ liệu cộng đồng — súng khá hiếm gặp"],
  upgrades:{note:"Súng DLC — mở mod bằng THỬ THÁCH riêng trong game.", branches:[]},
  mastery:{ch:"Chưa có dữ liệu mastery công bố trong các hướng dẫn cộng đồng", diff:"—",
    tip:"Mở mod qua hệ thống thử thách của súng khi chơi."},
  farm:"Dùng như Mosin: map Hell Machine, nhắm headshot tầm xa."
},
{
  id:"gewehr43", name:"Gewehr 43", img:"images/gewehr43.jpg",
  type:"sniper", typeVi:"Súng săn (Chính)", slot:"Chính", dlc:false,
  dmg:58, dps:60, rof:"Cao", mag:"10→30 viên", range:"Xa", reload:"Nhanh", acc:"Cao",
  tier:"B",
  desc:"Súng bán tự động cân bằng nhất: băng lớn, nạp nhanh, giật kiểm soát tốt, dễ bắn liên thanh. Yếu điểm duy nhất là sát thương/viên thấp — buộc phải nhắm headshot. Có thể nâng lên 30 viên và bắn tự động hoàn toàn (Full Auto).",
  pros:["Băng đạn lớn (15/20/30 viên)","Nạp nhanh, giật thấp","Phóng đại x4→x8, có Vampyr Scope","Full Auto (Rank 20) biến thành súng cày đám đông"],
  cons:["Sát thương/viên thấp — phải headshot","Yếu hơn M1 Garand về mặt damage thô"],
  upgrades:{
    note:"Cần 12 Upgrade Kit để mở hết cây nâng cấp.",
    branches:[
      {name:"Thùng điện (Electrified Barrel)", tiers:[
        "Cấp 1 — Incendiary Mod I: Thùng nóng dần theo thời gian, khi phát sáng phát bắn kế tiếp là đạn lửa",
        "Cấp 2 — Incendiary Mod II: Tăng bán kính nổ lửa (Rank 10)",
        "Cấp 3 — Chọn 1: Recoil Grip (giảm giật, Rank 20) HOẶC Incendiary Mod III (bán kính nổ lửa lớn, Rank 20)"
      ]},
      {name:"Băng đạn (Magazine)", tiers:[
        "Cấp 1 — Extended Mag: 15 viên",
        "Cấp 2 — Extended Mag: 20 viên (Rank 10)",
        "Cấp 3 — Chọn 1: Extended Mag 30 viên (Rank 20) HOẶC Full Auto (bắn tự động hoàn toàn, Rank 20)"
      ]},
      {name:"Ống ngắm (Scope)", tiers:[
        "Cấp 1 — Độ phóng đại tối đa x4",
        "Cấp 2 — Độ phóng đại tối đa x8 (Rank 10)",
        "Cấp 3 — Chọn 1: Vampyr Scope (chí mạng = hồi máu, Rank 20) HOẶC Electric Bayonet (lê điện: melee gây giật điện, Rank 20)"
      ]}
    ]
  },
  mastery:{ch:"Giết 10 Sniper bằng cách bắn xuyên qua ỐNG NGẮM của chúng", diff:"Trung bình",
    tip:"Khi sniper đang ngắm bạn, bắn thẳng vào ống ngắm của nó. Map gợi ý: HELL BASE (Chương 1) hoặc ZOMBIE ZOO (Chương 4)."},
  farm:"Map Hell Base Ch.1 hoặc Zombie Zoo Ch.4 — nơi sniper xuất hiện dày. Nâng Full Auto + băng 30 để farm đám đông khi rảnh."
},
{
  id:"m1garand", name:"M1 Garand", img:"images/m1garand.jpg",
  type:"sniper", typeVi:"Súng săn (Chính)", slot:"Chính", dlc:false,
  dmg:68, dps:62, rof:"Cao", mag:"7→16 viên", range:"Xa", reload:"Trung bình", acc:"Trung bình",
  tier:"A",
  desc:"Súng bán tự động Mỹ với tốc độ bắn và sát thương cao hơn Gewehr 43, nhưng giật mạnh hơn và KHÔNG thể nạp giữa chừng khi chưa bắn hết kẹp đạn (trừ khi nâng 'Reload Anytime'). 'Ping' khi bắn hết kẹp là âm thanh标志性 của súng.",
  pros:["Sát thương/viên cao nhất nhóm bán tự động","Tốc độ bắn nhanh","Kẹp đạn nâng tới 16 viên","Reload Anytime (Rank 20) bỏ nhược điểm nạp đạn"],
  cons:["Giật mạnh, khó kiểm soát","Không nạp giữa chừng khi chưa bắn hết (mặc định)","Nạp chậm hơn Gewehr 43"],
  upgrades:{
    note:"Cần 12 Upgrade Kit để mở hết cây nâng cấp.",
    branches:[
      {name:"Thùng lửa (Flame Barrel)", tiers:[
        "Cấp 1 — Incendiary Mod I: Thùng nóng dần, phát sáng → phát bắn kế tiếp là đạn lửa",
        "Cấp 2 — Incendiary Mod II: Tăng bán kính nổ lửa (Rank 10)",
        "Cấp 3 — Chọn 1: Recoil Grip (giảm giật, Rank 20) HOẶC Incendiary Mod III (bán kính nổ lửa lớn, Rank 20)"
      ]},
      {name:"Kẹp đạn (Clip)", tiers:[
        "Cấp 1 — Clip Mod: 10 viên",
        "Cấp 2 — Clip Mod: 12 viên (Rank 10)",
        "Cấp 3 — Chọn 1: Clip Mod 16 viên (Rank 20) HOẶC Reload Anytime (nạp đạn bất kỳ lúc nào, Rank 20)"
      ]},
      {name:"Ống ngắm (Scope)", tiers:[
        "Cấp 1 — Độ phóng đại tối đa x6",
        "Cấp 2 — Độ phóng đại tối đa x10 (Rank 10)",
        "Cấp 3 — Chọn 1: Vampyr Scope (chí mạng = hồi máu, Rank 20) HOẶC Flame Bayonet (lê lửa: melee gây cháy, Rank 20)"
      ]}
    ]
  },
  mastery:{ch:"Giết 100 Heavy, Officer hoặc Screamer bằng cách bắn vào ĐIỂM YẾU của chúng", diff:"Khó",
    tip:"Map ZOMBIE ZOO (Chương 4), thiết lập 4 người chơi — Necromancer ở đây cũng được tính. Bắn điểm yếu (mặt sau/lưng), reload checkpoint nếu tốn thời gian. Đừng cố giết Screamer bằng súng bắn tỉa — quá nguy hiểm."},
  farm:"Zombie Zoo Ch.4 (4-player) là nơi farm mastery này nhanh nhất. Nâng Damage III trước để chắc cú hạ Heavy."
},
{
  id:"svt", name:"SVT-38 (SVT-40)", img:"images/svt.jpg",
  type:"sniper", typeVi:"Súng săn (Chính)", slot:"Chính", dlc:"DLC — SVT-38 Bundle / Season Pass 2",
  dmg:60, dps:55, rof:"Cao", mag:"10 viên", range:"Xa", reload:"Trung bình", acc:"Trung bình (khi ngắm: cao)",
  tier:"B",
  desc:"Súng bán tự động Liên Xô — 'súng kỳ lạ': khi ngắm ống kính thì ổn, nhưng bắn hông giật rất mạnh. Cấu hình đúng cách (mod giật + ống ngắm) sẽ trở thành vũ khí khắc tinh của mục tiêu giáp nặng.",
  pros:["Bán tự động, băng 10 viên","Rất tốt khi lên đúng build chống giáp","Nạp đạn khá nhanh"],
  cons:["Giật cực cao khi bắn không ngắm","Phóng đại thấp hơn bolt-action","Sát thương/viên trung bình"],
  upgrades:{note:"Súng DLC — mở mod bằng THỬ THÁCH riêng trong game.", branches:[]},
  mastery:{ch:"Giết 50 zombie bằng headshot, giữa các phát bắn không quá 4 giây", diff:"Trung bình",
    tip:"Bắn đều đặn, đừng ngừng quá 4 giây giữa hai phát. Zombie đi thành hàng dài là cơ hội tốt."},
  farm:"Các map zombie đông, đi thành hàng (Hell Machine). Ưu tiên nâng giảm giật + băng đạn."
},
{
  id:"m1carbine", name:"M1 Semi-Auto Carbine", img:"images/m1carbine.jpg",
  type:"ar", typeVi:"Súng trường tấn công (Phụ)", slot:"Phụ", dlc:"DLC — M1 Semi-auto Carbine Bundle (Season Pass 1)",
  dmg:50, dps:65, rof:"Cao", mag:"15 hoặc 30 viên", range:"Trung bình", reload:"Nhanh", acc:"Cao",
  tier:"A",
  desc:"Carbine Mỹ nhẹ, dễ dùng — 'sự kiện diệt chủng thu nhỏ hoàn hảo cho cận chiến'. Bán tự động cho phép duy trì dòng sát thương ổn định mà không cần nhịp bolt-action. Băng nâng cấp 30 viên là lợi thế lớn. Được đánh giá là súng phụ tuyệt vời cho người mới.",
  pros:["Nhẹ, dễ điều khiển","Băng lớn (15/30 viên), nạp nhanh","Duy trì sát thương liên tục tốt","Linh hoạt nhiều cự ly"],
  cons:["Sát thương/viên không ấn tượng","Không hợp bắn tỉa xa chính xác cao"],
  upgrades:{note:"Súng DLC — mở mod bằng THỬ THÁCH riêng trong game (nâng băng 15→30 viên, giảm giật...).", branches:[]},
  mastery:{ch:"Giết 25 zombie bằng headshot mà KHÔNG trượt phát nào", diff:"Trung bình",
    tip:"Bắn chậm rãi từng phát headshot; không xả đạn. Zombie Grunt đi bộ là mục tiêu lý tưởng."},
  farm:"Mọi map đều dùng được. Đây là súng 'cân mọi mặt trận' — build cân bằng: Damage + Extended Mag."
},
{
  id:"bigjoe", name:"Big Joe Crossbow (Crossbow Rifle)", img:"images/crossbowrifle.jpg",
  type:"crossbow", typeVi:"Nỏ (Chính)", slot:"Chính", dlc:"DLC — Crossbow Rifle Bundle (Season Pass 1)",
  dmg:78, dps:60, rof:"Trung bình", mag:"Nỏ: bắn nhanh", range:"Xa", reload:"Trung bình", acc:"Rất cao",
  tier:"B",
  desc:"Nỏ chiến trường 'Big Joe' — mũi tên quyền năng xé toang zombie và hất văng chúng ra sau. Tốc độ bắn nhanh, sát thương mạnh, kèm hiệu ứng nguyên tố ngẫu nhiên. Lính trong game thường hô: 'Coi chừng, Big Joe tới rồi!'",
  pros:["Sát thương mũi tên mạnh, hất ngã mục tiêu","Hiệu ứng nguyên tố ngẫu nhiên","Chính xác cao, bắn khá nhanh cho một cây nỏ"],
  cons:["Là DLC","Hiệu quả giảm ở tầm rất gần khi bị vây"],
  upgrades:{note:"Súng DLC — mở mod bằng THỬ THÁCH riêng trong game.", branches:[]},
  mastery:{ch:"Giết 3 zombie trong một phát (triple kill) mà KHÔNG trượt phát nào", diff:"Trung bình",
    tip:"Chọn zombie đứng thành hàng sát nhau; ngắm sao cho mũi tên xuyên qua nhiều mục tiêu."},
  farm:"Các hành lang hẹp nơi zombie xếp hàng. Nâng hiệu ứng nguyên tố để farm đám đông."
},

/* ===================== SÚNG HOẢ LỰC / SHOTGUNS ===================== */
{
  id:"m30", name:"M30 Drilling", img:"images/m30drilling.jpg",
  type:"shotgun", typeVi:"Súng săn (Phụ)", slot:"Phụ", dlc:false,
  dmg:95, dps:55, rof:"Trung bình", mag:"3 nòng", range:"Cận chiến", reload:"Chậm", acc:"Thấp (spread rộng)",
  tier:"B",
  desc:"Súng shotgun 3 nòng 12-gauge — burst sát thương kinh hoàng ngay trước mặt: mục tiêu biến mất trong tích tắc. Khi nâng 'Trigger Mod' một lần bóp cò xả cả 3 nòng. Nhược chí mạng: nạp đạn lâu, nếu burst đầu không giải quyết được thì nguy to.",
  pros:["Burst sát thương cực lớn (3 nòng)","Trigger Mod: 1 phát bắn cả 3 nòng","Slug Damage: đổi sang đạn slug chính xác, tầm xa hơn","Dễ làm cụt tay chân (dismemberment)"],
  cons:["Chỉ 3 viên, nạp chậm","Tầm bắn rất ngắn","Không cứu được nếu burst đầu hụt"],
  upgrades:{
    note:"Cần 12 Upgrade Kit để mở hết cây nâng cấp.",
    branches:[
      {name:"Thùng lửa (Flame Barrel)", tiers:[
        "Cấp 1 — Incendiary Mod I: Thùng nóng dần, phát sáng → phát bắn kế tiếp gây cháy",
        "Cấp 2 — Incendiary Mod II: Tăng bán kính nổ lửa (Rank 10)",
        "Cấp 3 — Chọn 1: Sawn Off (cắt ngắn nòng: giảm giật, tăng spread, tăng tốc nạp, Rank 20) HOẶC Incendiary Mod III (Rank 20)"
      ]},
      {name:"Tầm bắn (Range)", tiers:[
        "Cấp 1 — Gun Sight: Tăng nhẹ tầm bắn",
        "Cấp 2 — Gun Sight: Tăng vừa tầm bắn (Rank 10)",
        "Cấp 3 — Chọn 1: Trigger Mod (1 lần bóp cò bắn cả 3 nòng, Rank 20) HOẶC Flame Bayonet (lê lửa, Rank 20)"
      ]},
      {name:"Sát thương (Damage)", tiers:[
        "Cấp 1 — Tăng nhẹ số viên đạn bi mỗi vỏ",
        "Cấp 2 — Tăng vừa số viên đạn bi (Rank 10)",
        "Cấp 3 — Chọn 1: Tăng mạnh số đạn bi (Rank 20) HOẶC Slug Damage (thay đạn bi bằng 1 viên slug mạnh: tăng chính xác, tầm xa và cụt chi, Rank 20)"
      ]}
    ]
  },
  mastery:{ch:"Giết 250 zombie bằng cách BẮN CỤT CHÂN TAY (dismemberment)", diff:"Trung bình",
    tip:"Nhắm vào CHÂN và tay zombie; shotgun nặng nên cụt chi dễ. Dồn zombie thành đám đông rồi xả — sẽ xong dần theo thời gian."},
  farm:"Các map đông zombie (Hell Machine, Zombie Zoo). Gắn Slug Damage nếu muốn đếm cụt chi ổn định hơn."
},
{
  id:"trenchgun", name:"Trench Gun (Winchester 1897)", img:"images/trenchgun.jpg",
  type:"shotgun", typeVi:"Súng săn (Phụ)", slot:"Phụ", dlc:false,
  dmg:78, dps:52, rof:"Trung bình", mag:"5→8 viên", range:"Cận chiến", reload:"Trung bình (nạp từng viên, hủy được)", acc:"Thấp",
  tier:"A",
  desc:"Shotgun pump-action cổ điển — 'nút bấm hoảng loạn' kinh điển. Sát thương cao, dễ tha thứ cho aim kém, nạp đạn từng viên có thể hủy giữa chừng để bắn tiếp. Nâng tối đa 8 viên + Speed Grip thì gần như không có nhược điểm.",
  pros:["Sát thương cao, dễ dùng","Nạp từng viên, hủy được giữa chừng","Băng nâng tới 8 viên — tốt nhất nhóm shotgun","Electric Mod làm nổ đầu + giật điện lan"],
  cons:["Tốc độ bắn chậm (pump-action)","Tầm ngắn","Giật mạnh"],
  upgrades:{
    note:"Cần 12 Upgrade Kit để mở hết cây nâng cấp.",
    branches:[
      {name:"Thùng điện (Electrified Barrel)", tiers:[
        "Cấp 1 — Electric Mod I: Tích điện theo thời gian, khi đầy phát bắn kế tiếp là đạn điện",
        "Cấp 2 — Electric Mod II: Tăng sát thương (Rank 10)",
        "Cấp 3 — Chọn 1: Electric Mod III (chớp điện lan sang zombie xung quanh, Rank 20) HOẶC Speed Grip (tăng tốc bắn, Rank 20)"
      ]},
      {name:"Băng đạn (Cartridge Rail)", tiers:[
        "Cấp 1 — Nạp được 6 vỏ",
        "Cấp 2 — Nạp được 7 vỏ (Rank 10)",
        "Cấp 3 — Chọn 1: Nạp được 8 vỏ (Rank 20) HOẶC Electric Bayonet (lê điện, Rank 20)"
      ]},
      {name:"Sát thương (Damage)", tiers:[
        "Cấp 1 — Tăng nhẹ sát thương",
        "Cấp 2 — Tăng vừa sát thương (Rank 10)",
        "Cấp 3 — Chọn 1: Tăng mạnh sát thương (Rank 20) HOẶC Slug Damage (đạn slug: chính xác, tầm xa, cụt chi, Rank 20)"
      ]}
    ]
  },
  mastery:{ch:"Giết 200 zombie bằng TRIPLE KILL trở lên (3 mạng/phát)", diff:"Trung bình",
    tip:"Nhắm nửa trên của đám zombie và cầu nguyện — triple kill không phải lúc nào cũng xảy ra. Không cần liên tục, cứ chơi dần là đủ 200."},
  farm:"Map đông zombie, hành lang hẹp. Nâng băng 8 viên + Damage III để cày mastery."
},
{
  id:"mortar", name:"Mortar Shotgun (Chevalier Mortar)", img:"images/mortar.jpg",
  type:"shotgun", typeVi:"Súng săn (Phụ)", slot:"Phụ", dlc:"DLC — Mortar Shotgun Bundle (Season Pass 1)",
  dmg:92, dps:45, rof:"Thấp", mag:"4 vỏ đạn chùm/1 phát", range:"Trung bình", reload:"Chậm", acc:"Trung bình",
  tier:"S",
  desc:"Súng cối M1 cải hoành thành shotgun! Sát thương dừng bước kinh hoàng kết thúc bằng vụ nổ — 'không chỉ chặn zombie, mà thổi bay chúng'. Đạn nổ gây sát thương diện rộng, cực mạnh khi zombie dồn vào chỗ hẹp. Nâng cấp có thể biến đạn thành điện/lửa.",
  pros:["Sát thương diện rộng (splash) cực mạnh","Dọn đám đông số 1 game","Nâng cấp đạn điện/lửa","Xếp hạng S trong tier list 2026"],
  cons:["BẮN NHẦM ĐỒNG ĐỘI (friendly fire) trong co-op!","Dung lượng đạn thấp","Kém trong tình huống 1v1, tầm xa hạn chế"],
  upgrades:{note:"Súng DLC — mở mod bằng THỬ THÁCH riêng. Có thể nâng đạn thường thành đạn điện hoặc đạn lửa.", branches:[]},
  mastery:{ch:"Giết 60 zombie bằng dismemberment, mỗi kill cách nhau ≤4 giây", diff:"Trung bình",
    tip:"Dồn zombie vào chỗ hẹp rồi bắn; mỗi phát nổ thường ra nhiều mảnh. Giữ nhịp kill đều ≤4 giây."},
  farm:"Map hành lang hẹp, cửa nhà (All Roads Lead To...). Cực mạnh khi chơi 4 người — nhưng cẩn thận friendly fire!"
},
{
  id:"shotgunpistol", name:"Shotgun Pistol", img:"images/shotgunpistol.jpg",
  type:"shotgun", typeVi:"Shotgun/Súng lục (Phụ)", slot:"Phụ", dlc:"DLC — Shotgun Pistol Bundle (Season Pass 1)",
  dmg:82, dps:50, rof:"Cao", mag:"2 viên", range:"Rất ngắn", reload:"Trung bình", acc:"Thấp (spread rất rộng)",
  tier:"C",
  desc:"Súng shotgun hai nòng gắn báng súng lục (Ithaca Auto & Burglar) — 'sức mạnh dừng bước kinh hoàng trong lòng bàn tay'. Xả 2 nòng trong chưa tới 1 giây, dọn sạch khoảng trống trước mặt. Nhược: chỉ 2 viên và tầm bắn rất ngắn.",
  pros:["Burst 2 nòng cực mạnh","Không cần bơm đạn — bắn liên tiếp 2 phát","Dọn đường thoát thân tốt trong không gian hẹp"],
  cons:["Chỉ 2 viên — thấp nhất game","Tầm bắn rất ngắn","Mở khóa bằng DLC"],
  upgrades:{note:"Súng DLC — mở mod bằng THỬ THÁCH riêng. Có Trigger Mod (1 lần bóp cò bắn cả 2 nòng).", branches:[]},
  mastery:{ch:"Giết 100 zombie bằng dismemberment, giữ nhịp mỗi kill cách nhau ≤4 giây", diff:"Trung bình",
    tip:"Map ALL ROADS LEAD TO... là nơi cày mastery này 'dễ như ăn bánh' — zombie dồn thành từng đợt sát bạn."},
  farm:"All Roads Lead To... — zombie lao thẳng vào vị trí cố định. Giữ nhịp kill đều là xong."
},
{
  id:"eggars", name:"Eggars Bomb Lance Shotgun", img:"images/eggars.jpg",
  type:"shotgun", typeVi:"Súng săn (Phụ)", slot:"Phụ", dlc:"DLC — Bomb Lance Shotgun Bundle",
  dmg:85, dps:42, rof:"Thấp", mag:"Ít", range:"Trung bình", reload:"Chậm", acc:"Trung bình",
  tier:"B",
  desc:"Súng lao bom (bomb lance) — phóng mũi tên nổ cắm vào zombie rồi phát nổ. Rất mạnh cho các build 'thợ phá hủy' và dọn đám đông khi kết hợp hiệu ứng nguyên tố.",
  pros:["Sát thương nổ mạnh","Hiệu ứng nguyên tố (điện/lửa) qua nâng cấp","Dọn đám đông theo cụm"],
  cons:["Chậm, ít đạn","Mở khóa bằng DLC","Kém khi bị áp sát liên tục"],
  upgrades:{note:"Súng DLC — mở mod bằng THỬ THÁCH riêng trong game.", branches:[]},
  mastery:{ch:"Giết 10 multi-kill (nhiều mạng trong 1 chuỗi) mà KHÔNG đổi súng hay dùng melee", diff:"Trung bình",
    tip:"Dồn zombie rồi dùng đạn nổ/điện; không được lôi dao ra chém hay đổi súng giữa chừng."},
  farm:"Các map zombie dồn thành cụm. Giữ nguyên 1 súng suốt màn chơi."
},

/* ===================== SÚNG TIỂU LIÊN & TRƯỜNG TẤN CÔNG ===================== */
{
  id:"mp44", name:"MP44 (StG-44)", img:"images/mp44.jpg",
  type:"ar", typeVi:"Súng trường tấn công (Phụ)", slot:"Phụ", dlc:false,
  dmg:52, dps:70, rof:"Cao", mag:"30→45 viên", range:"Trung bình", reload:"Nhanh", acc:"Cao",
  tier:"A",
  desc:"Súng trường tấn công đầu tiên trong lịch sử (StG-44) — 'làm gần như mọi thứ tốt'. Điều khiển tốt, tốc độ bắn nhanh, băng 30 (nâng 45) viên, có thể build theo nhiều hướng: đạn nổ, băng dài, ống ngắm. Lựa chọn số 1 cho ai không muốn nghĩ nhiều về loadout.",
  pros:["Cân bằng hoàn hảo: damage, kiểm soát, tầm bắn","Extended Mag III: 45 viên","Build linh hoạt (nổ / chí mạng / ống ngắm)","Mastery dễ nhất game"],
  cons:["Không xuất sắc hẳn ở lĩnh vực nào","Sát thương/viên trung bình"],
  upgrades:{
    note:"Cần 12 Upgrade Kit để mở hết cây nâng cấp.",
    branches:[
      {name:"Đạn nổ (Explosive Rounds)", tiers:[
        "Cấp 1 — Explosive Mod I: Tích điện theo thời gian, khi sẵn sàng phát bắn kế tiếp gây nổ",
        "Cấp 2 — Explosive Mod II: Tăng nhẹ bán kính nổ (Rank 10)",
        "Cấp 3 — Chọn 1: Explosive Mod III (tăng mạnh bán kính nổ, Rank 20) HOẶC Semi-Auto Mod (bắn bán tự động + tăng tỉ lệ chí mạng, Rank 20)"
      ]},
      {name:"Độ chính xác (Accuracy)", tiers:[
        "Cấp 1 — Grip: Tăng nhẹ chính xác, giảm giật",
        "Cấp 2 — Grip: Tăng vừa chính xác, giảm giật (Rank 10)",
        "Cấp 3 — Chọn 1: Vampyr Scope (chí mạng = hồi máu, Rank 20) HOẶC Scope (gắn ống ngắm, Rank 20)"
      ]},
      {name:"Sát thương (Damage)", tiers:[
        "Cấp 1 — Tăng nhẹ sát thương",
        "Cấp 2 — Tăng vừa sát thương (Rank 10)",
        "Cấp 3 — Chọn 1: Extended Mag (băng 45 viên, Rank 20) HOẶC Heavy Bayonet (lê nặng, Rank 20)"
      ]}
    ]
  },
  mastery:{ch:"Giết 30 zombie, mỗi kill cách nhau ≤2 giây", diff:"Rất dễ",
    tip:"Map HELL MACHINE, thiết lập 4 người chơi, cứ bắn headshot lia lịa. Gắn Extended Mag III (45 viên) để không lo hết đạn giữa chừng."},
  farm:"Hell Machine (4-player) — cày mastery nhanh nhất game. Build khuyến nghị: Extended Mag III + Damage."
},
{
  id:"ppsh", name:"PPSH-41", img:"images/ppsh.jpg",
  type:"smg", typeVi:"Súng tiểu liên (Phụ)", slot:"Phụ", dlc:"DLC — PPSH Submachine Gun Bundle (Season Pass 1)",
  dmg:34, dps:78, rof:"Rất cao", mag:"35→71 viên", range:"Ngắn–Trung", reload:"Rất nhanh (~3s)", acc:"Kém",
  tier:"A",
  desc:"Tiểu liên Liên Xô 'chỉ có xả, không có cầu nguyện' — tốc độ bắn ác quỷ ngang hàng zombie bạn đối mặt. Băng trống 71 viên là lớn nhất game (ngoại trừ vũ khí hạng nặng). Sát thương/viên trung bình nhưng DPS tổng rất cao.",
  pros:["Tốc độ bắn cao nhất nhì game","Băng lớn nhất game: 35→71 viên","Nạp đạn rất nhanh","Kiểm soát đám đông tuyệt vời (đặc biệt với Electric Mod)"],
  cons:["Giật kinh khủng khi chưa nâng","Độ chính xác kém — khó diệt mục tiêu đơn ở xa","Sát thương/viên trung bình"],
  upgrades:{note:"Súng DLC — mở mod bằng THỬ THÁCH riêng. Nâng cấp: băng 35→71 viên, Electric Mod, recoil grip.", branches:[]},
  mastery:{ch:"Giết 40 zombie, mỗi kill cách nhau ≤2 giây", diff:"Dễ",
    tip:"Giống MP44: map Hell Machine 4-player, xả headshot liên tục. Băng 71 viên giúp không cần nạp giữa chừng."},
  farm:"Hell Machine, Zombie Zoo. Build: Electric Mod III + Drum Mag — làm nổ đầu + giật điện cả đám."
},
{
  id:"thompson", name:"M1A1 Thompson", img:"images/thompson.jpg",
  type:"smg", typeVi:"Súng tiểu liên (Phụ)", slot:"Phụ", dlc:false,
  dmg:48, dps:68, rof:"Cao", mag:"30→60 viên", range:"Trung bình", reload:"Trung bình", acc:"Cao",
  tier:"B",
  desc:"'Tommy Gun' lừng lẫy — chính xác và mạnh hơn đa số tiểu liên, giật tương đối thấp. Divine Mod (phát bắn thần thánh gây gấp đôi sát thương) biến nó thành cỗ máy cày ổn định. Nhược: tốc độ bắn hơi chậm hơn PPSH.",
  pros:["Chính xác cao, giật thấp","Divine Mod: đạn gây gấp đôi sát thương khi tích đủ","Drum Magazine 60 viên","Rapid Fire Bolt III bắn rất nhanh"],
  cons:["Tốc độ bắn chậm hơn tiểu liên khác","Đạn .45 khan hiếm trong Zombie Army Trilogy (bản cũ)"],
  upgrades:{
    note:"Cần 12 Upgrade Kit để mở hết cây nâng cấp.",
    branches:[
      {name:"Thùng thần thánh (Divine Shot Barrel)", tiers:[
        "Cấp 1 — Divine Mod I: Tích dần theo thời gian, khi phát sáng phát bắn kế tiếp gây GẤP ĐÔI sát thương",
        "Cấp 2 — Divine Mod II: Tăng số phát bắn thần thánh khi tích đủ (Rank 10)",
        "Cấp 3 — Chọn 1: Divine Mod III (tăng mạnh số phát thần thánh, Rank 20) HOẶC Rapid Fire Bolt (tăng mạnh tốc độ bắn, Rank 20)"
      ]},
      {name:"Băng đạn (Magazine)", tiers:[
        "Cấp 1 — Extended Mag: 30 viên (Rank 10)",
        "Cấp 2 — Extended Mag: 40 viên (Rank 20)",
        "Cấp 3 — Chọn 1: Drum Magazine (60 viên, Rank 20) HOẶC Serrated Bayonet (lê răng cưa: tăng sát thương + cụt chi, Rank 20)"
      ]},
      {name:"Sát thương (Damage)", tiers:[
        "Cấp 1 — Tăng nhẹ sát thương",
        "Cấp 2 — Tăng vừa sát thương (Rank 10)",
        "Cấp 3 — Chọn 1: Grip (tăng chính xác, giảm giật, Rank 20) HOẶC Ammo Attachment Mod (tăng độ bền vũ khí nguyên tố cầm tay, Rank 20)"
      ]}
    ]
  },
  mastery:{ch:"Bắn CỤT CHÂN 200 zombie (dismemberment chân)", diff:"Khó",
    tip:"Gắn Rapid Fire Bolt III, quét đạn vào CHÂN đám zombie. Lưu ý: đôi khi chân văng ra nhưng KHÔNG được tính — thử thách hơi 'hên xui', hãy kiên nhẫn."},
  farm:"Map zombie đông đứng sát nhau. Quét ngang tầm chân. Cày lâu hơn các mastery khác — đừng nản."
},
{
  id:"fg42", name:"FG-42 Automatic Rifle", img:"images/fg42.jpg",
  type:"ar", typeVi:"Súng trường tấn công (Phụ)", slot:"Phụ", dlc:"DLC — FG-42 Automatic Rifle Bundle (Season Pass 1)",
  dmg:64, dps:72, rof:"Trung bình", mag:"10→30 viên", range:"Trung–Xa", reload:"Rất chậm (~4–5s)", acc:"Tốt",
  tier:"D",
  desc:"'Quái thú lớn nhất họ súng tiểu liên' — vũ khí tiên tiến bậc nhất WWII, hỏa lực của LMG trong thân hình nhẹ. Sát thương mỗi phát cao nhất nhóm tự động, vài viên body là hạ Grunt. Nhưng giật mạnh, băng khởi đầu 10 viên và nạp đạn cực chậm — tier list 2026 xếp D, KHÔNG nên dùng ở Brutal/Nightmare.",
  pros:["Sát thương/viên cao nhất nhóm tự động","Hạ Grunt bằng 1 headshot hoặc vài phát body","Chính xác tốt khi bắn ngắn (burst)"],
  cons:["Giật mạnh — phải bắn burst","Băng khởi đầu chỉ 10 viên","Nạp đạn 4–5 giây — thảm họa khi bị vây","Tier D ở độ khó cao"],
  upgrades:{note:"Súng DLC — mở mod bằng THỬ THÁCH riêng. Nâng băng 10→15→20→30 viên.", branches:[]},
  mastery:{ch:"Giết 20 zombie trong vòng 60 giây", diff:"Trung bình",
    tip:"Chọn đoạn zombie lao dày đặc (Hell Machine). Gắn băng 30 viên trước khi cày."},
  farm:"Chỉ dùng ở độ khó thường/trung bình. Ở Brutal/Nightmare hãy để nó trong tủ."
},
{
  id:"sten", name:"Sten Mk 2", img:"images/sten-mk2.jpg",
  type:"smg", typeVi:"Súng tiểu liên (Phụ)", slot:"Phụ", dlc:"DLC — Sten Mk II Bundle",
  dmg:42, dps:64, rof:"Cao", mag:"32 viên", range:"Ngắn–Trung", reload:"Trung bình", acc:"Trung bình",
  tier:"B",
  desc:"Tiểu liên Anh với ống nạp bên hông đặc trưng — đơn giản, bền, dễ sản xuất. Trong Zombie Army 4 là lựa chọn tiểu liên ổn định cho người thích lối chơi 'không đổi súng'.",
  pros:["Ổn định, dễ kiểm soát","Phù hợp lối chơi '1 súng到底'","Nạp đạn chấp nhận được"],
  cons:["Sát thương/viên trung bình","Tầm ngắn","Mở khóa bằng DLC"],
  upgrades:{note:"Súng DLC — mở mod bằng THỬ THÁCH riêng trong game.", branches:[]},
  mastery:{ch:"Giết 100 zombie mà KHÔNG đổi súng hay dùng melee", diff:"Dễ",
    tip:"Cứ bắn bằng Sten suốt màn; nhặt đạn đầy đủ trước khi bắt đầu cày."},
  farm:"Mọi map. Giữ nguyên súng trong suốt màn chơi là đủ."
},
{
  id:"greasegun", name:"M3 Grease Gun", img:"images/greasegun.jpg",
  type:"smg", typeVi:"Súng tiểu liên (Phụ)", slot:"Phụ", dlc:"DLC — Grease Gun SMG Bundle",
  dmg:45, dps:66, rof:"Trung bình", mag:"30 viên", range:"Ngắn–Trung", reload:"Trung bình", acc:"Khá",
  tier:"S",
  desc:"'Không hào nhoáng, nhưng khi hành lang đầy zombie, tôi thà cầm Grease Gun còn hơn thứ lấp lánh nào đó.' Vua kiểm soát đám đông 2026: bắn tự động ổn định, ĐƯỜNG ĐẠN XUYÊN QUA nhiều zombie xếp hàng, băng nâng cấp lớn. Nhược: xa là yếu, đạn rớt.",
  pros:["Xuyên thấu hàng zombie (penetration)","Bắn tự động cực ổn định","An toàn nhất cho cận chiến hỗn loạn","Xếp hạng S tier list 2026"],
  cons:["Yếu dần ở tầm xa","Đạn có độ rơi","Mở khóa bằng DLC"],
  upgrades:{note:"Súng DLC — mở mod bằng THỬ THÁCH riêng (nâng băng đạn, giảm giật...).", branches:[]},
  mastery:{ch:"Giết 50 zombie bằng CHÍ MẠNG trong 7 giây, không đổi súng hay dùng melee", diff:"Trung bình",
    tip:"Ngắm headshot liên tục trong 7 giây — tích hợp Vampyr Scope/aim cao để tăng tỉ lệ chí mạng."},
  farm:"Hành lang hẹp, cầu thang — nơi zombie xếp hàng dài để phát huy độ xuyên."
},
{
  id:"mab38", name:"MAB 38", img:"images/mab38.jpg",
  type:"smg", typeVi:"Súng tiểu liên (Phụ)", slot:"Phụ", dlc:"DLC — MAB 38 SMG Bundle",
  dmg:46, dps:66, rof:"Trung bình", mag:"20–40 viên", range:"Trung bình", reload:"Trung bình", acc:"Khá",
  tier:"B",
  desc:"Tiểu liên Ý (Moschetto 1938) — bền bỉ, chính xác ở cự ly trung bình, là lựa chọn 'quân Ý' cho bộ sưu tập zombie. Cân bằng giữa Thompson và Sten.",
  pros:["Chính xác khá ở tầm trung","Cân bằng damage/tốc độ bắn","Băng nâng cấp rộng (20–40 viên)"],
  cons:["Không có điểm nhấn vượt trội","Mở khóa bằng DLC"],
  upgrades:{note:"Súng DLC — mở mod bằng THỬ THÁCH riêng trong game.", branches:[]},
  mastery:{ch:"Chưa có dữ liệu mastery công bố trong các hướng dẫn cộng đồng", diff:"—",
    tip:"Mở mod qua hệ thống thử thách của súng khi chơi."},
  farm:"Map đa dụng. Build: Extended Mag + Damage."
},
{
  id:"mp1940", name:"MP.1940", img:"images/mp1940.jpg",
  type:"smg", typeVi:"Súng tiểu liên (Phụ)", slot:"Phụ", dlc:"DLC — MP1940 SMG Bundle",
  dmg:47, dps:68, rof:"Cao", mag:"20–40 viên", range:"Ngắn–Trung", reload:"Trung bình", acc:"Trung bình",
  tier:"B",
  desc:"Tiểu liên Phần Lan (Suomi KP/-style) nổi tiếng với độ tin cậy và tốc độ bắn cao trong thời tiết lạnh. Trong Zombie Army 4 là lựa chọn tiểu liên 'sát thương/viên nhỉnh hơn PPSH' cho ai muốn cân bằng giữa damage và tốc độ.",
  pros:["Sát thương/viên nhỉnh hơn PPSH","Tốc độ bắn cao","Đáng tin cậy, ít giật hơn PPSH"],
  cons:["Băng nhỏ hơn PPSH","Mở khóa bằng DLC"],
  upgrades:{note:"Súng DLC — mở mod bằng THỬ THÁCH riêng trong game.", branches:[]},
  mastery:{ch:"Chưa có dữ liệu mastery công bố trong các hướng dẫn cộng đồng", diff:"—",
    tip:"Mở mod qua hệ thống thử thách của súng khi chơi."},
  farm:"Map đông zombie tầm gần. Build: Extended Mag + Electric Mod."
},
{
  id:"blowtorch", name:"Blowtorch", img:"images/blowtorch.jpg",
  type:"smg", typeVi:"Súng phun lửa mini (Phụ)", slot:"Phụ", dlc:"DLC — Blowtorch Weapon Bundle",
  dmg:40, dps:60, rof:"Liên tục (phun lửa)", mag:"Bình nhiên liệu", range:"Rất ngắn", reload:"Trung bình", acc:"Cone lửa",
  tier:"C",
  desc:"Phiên bản thu nhỏ của Flamethrower — cây đèn khò di động. Phun lửa liên tục, đốt cháy nhiều zombie cùng lúc, lửa lan sang mục tiêu bên cạnh. 'Đốt sạch khu vực' trong không gian hẹp.",
  pros:["Sát thương cháy lan (DoT) theo thời gian","Đốt nhiều mục tiêu cùng lúc","Không cần nhắm chính xác"],
  cons:["Cực ngắn tầm","Phụ thuộc nhiên liệu","Kém với mục tiêu đơn khỏe","Tier C"],
  upgrades:{note:"Súng DLC — mở mod bằng THỬ THÁCH riêng trong game.", branches:[]},
  mastery:{ch:"Chưa có dữ liệu mastery công bố trong các hướng dẫn cộng đồng", diff:"—",
    tip:"Mở mod qua hệ thống thử thách của súng khi chơi."},
  farm:"Hành lang, phòng hẹp — quét lửa qua đám zombie Grunt."
},

/* ===================== SÚNG LỤC (PISTOLS) ===================== */
{
  id:"m1911", name:"M1911 (Colt M1911A1)", img:"images/m1911.jpg",
  type:"pistol", typeVi:"Súng lục", slot:"Súng lục", dlc:false,
  dmg:45, dps:40, rof:"Cao", mag:"7→12 viên", range:"Trung bình", reload:"Trung bình", acc:"Tốt",
  tier:"B",
  desc:"Súng lục tiêu chuẩn của quân đội Mỹ — 'đáng tin cậy và linh hoạt'. Nằm giữa sức mạnh của Webley và tốc độ của C96: băng lớn, tốc độ bắn cao, Divine Mod mạnh. Súng lục toàn năng nhất game gốc.",
  pros:["Cân bằng nhất nhóm súng lục","Divine Mod: đạn gấp đôi sát thương khi tích đủ","Băng nâng tới 12 viên","Mastery dễ nhất game"],
  cons:["Sát thương/viên thấp hơn Webley","Súng lục nói chung là vũ khí yếu nhất game"],
  upgrades:{
    note:"Cần 12 Upgrade Kit để mở hết cây nâng cấp.",
    branches:[
      {name:"Thùng thần thánh (Divine Shot Barrel)", tiers:[
        "Cấp 1 — Divine Mod I: Tích dần, khi phát sáng phát bắn kế tiếp gây GẤP ĐÔI sát thương",
        "Cấp 2 — Divine Mod II: Tăng số phát thần thánh khi tích đủ (Rank 10)",
        "Cấp 3 — Chọn 1: Divine Mod III (Rank 20) HOẶC Scope (gắn ống ngắm yếu, Rank 20)"
      ]},
      {name:"Băng đạn (Magazine)", tiers:[
        "Cấp 1 — Extended Mag: 8 viên",
        "Cấp 2 — Extended Mag: 9 viên (Rank 10)",
        "Cấp 3 — Chọn 1: Extended Mag 12 viên (Rank 20) HOẶC Barrel Mod (tăng mạnh tầm bắn, Rank 20)"
      ]},
      {name:"Sát thương (Damage)", tiers:[
        "Cấp 1 — Tăng nhẹ sát thương",
        "Cấp 2 — Tăng vừa sát thương (Rank 10)",
        "Cấp 3 — Chọn 1: Grip (tăng chính xác, giảm giật, Rank 20) HOẶC Serrated Bayonet (lê răng cưa: tăng sát thương + cụt chi, Rank 20)"
      ]}
    ]
  },
  mastery:{ch:"Giết 200 zombie bằng HEADSHOT", diff:"Rất dễ",
    tip:"Mastery dễ nhất trong 3 súng lục gốc — giữ tay ổn định và ping đầu zombie thôi."},
  farm:"Mọi map. Headshot Grunt để tích lũy tự nhiên."
},
{
  id:"webley", name:"Webley MKVI", img:"images/webley.jpg",
  type:"pistol", typeVi:"Súng lục (Revolver)", slot:"Súng lục", dlc:false,
  dmg:55, dps:32, rof:"Trung bình", mag:"6 viên (không nâng cấp được)", range:"Trung bình", reload:"Chậm (1.5–4s)", acc:"Rất cao",
  tier:"C",
  desc:"Revolver .455 của Đế quốc Anh — 'súng lục mạnh nhất game gốc', 2 phát body là hạ Grunt, chính xác cực cao cả ở tầm xa. Nhưng băng 6 viên KHÔNG nâng cấp được và nạp chậm — 'high risk, high reward' kinh điển.",
  pros:["Sát thương/viên cao nhất nhóm súng lục","2 phát body hạ Grunt","Chính xác nhất game ở nhóm súng lục","Explosive Mod + Damage Mod III"],
  cons:["6 viên, không nâng cấp băng","Nạp chậm, giật mạnh","Bắn hụt là 'nợ' ngay — không tha thứ"],
  upgrades:{
    note:"Cần 12 Upgrade Kit để mở hết cây nâng cấp (KHÔNG có nâng cấp băng đạn).",
    branches:[
      {name:"Đạn nổ (Explosive Rounds)", tiers:[
        "Cấp 1 — Explosive Mod I: Tích điện, khi sẵn sàng phát bắn kế tiếp gây nổ",
        "Cấp 2 — Explosive Mod II: Tăng nhẹ bán kính nổ (Rank 10)",
        "Cấp 3 — Chọn 1: Explosive Mod III (Rank 20) HOẶC Damage Mod (tăng mạnh sát thương, Rank 20)"
      ]},
      {name:"Độ chính xác (Accuracy)", tiers:[
        "Cấp 1 — Sight Mod: Tăng nhẹ chính xác",
        "Cấp 2 — Sight Mod: Tăng vừa chính xác (Rank 10)",
        "Cấp 3 — Chọn 1: Sight Mod III (Rank 20) HOẶC Speed Loader (giảm mạnh thời gian nạp, Rank 20)"
      ]},
      {name:"Giật (Recoil)", tiers:[
        "Cấp 1 — Grip: Tăng nhẹ chính xác, giảm giật",
        "Cấp 2 — Grip: Tăng vừa chính xác, giảm giật (Rank 10)",
        "Cấp 3 — Chọn 1: Grip III (Rank 20) HOẶC Heavy Bayonet (lê nặng, Rank 20)"
      ]}
    ]
  },
  mastery:{ch:"Giết 200 zombie bằng DOUBLE KILL (2 zombie trong 1 phát đạn)", diff:"Khó",
    tip:"Ngắm headshot để đạn xuyên qua 2 zombie xếp hàng. Thiết lập 4 người chơi rồi chạy lại checkpoint — zombie hay đi lê lết, ít khi xếp hàng thẳng, hãy kiên nhẫn."},
  farm:"Chạy lại checkpoint với mật độ zombie đông (4-player). Xếp zombie thành hàng rồi bắn xuyên."
},
{
  id:"c96", name:"C96 Pistol 'Broomhandle'", img:"images/c96.jpg",
  type:"pistol", typeVi:"Súng lục", slot:"Súng lục", dlc:false,
  dmg:40, dps:42, rof:"Cao", mag:"7→30 viên (drum)", range:"Trung bình", reload:"Trung bình", acc:"Trung bình",
  tier:"B",
  desc:"'Bàn chải' C96 — băng đạn lớn biến nó thành lựa chọn quét dọn đường phố zombie. Nâng Full Auto + Drum Magazine 30 viên là 'tiểu liên mini'. Sát thương/viên trung bình.",
  pros:["Băng lớn nhất nhóm súng lục: 15/20/30 (drum)","Full Auto (Rank 20)","Incendiary Mod lan lửa","Giá trị cày cao khi build đủ mod"],
  cons:["Sát thương/viên trung bình","Độ chính xác chỉ ở mức khá"],
  upgrades:{
    note:"Cần 12 Upgrade Kit để mở hết cây nâng cấp.",
    branches:[
      {name:"Thùng lửa (Flame Barrel)", tiers:[
        "Cấp 1 — Incendiary Mod I: Thùng nóng dần, phát sáng → phát bắn kế tiếp gây cháy",
        "Cấp 2 — Incendiary Mod II: Tăng bán kính nổ lửa (Rank 10)",
        "Cấp 3 — Chọn 1: Incendiary Mod III (Rank 20) HOẶC Full Auto (bắn tự động hoàn toàn, Rank 20)"
      ]},
      {name:"Băng đạn (Magazine)", tiers:[
        "Cấp 1 — Extended Mag: 15 viên",
        "Cấp 2 — Extended Mag: 20 viên (Rank 10)",
        "Cấp 3 — Chọn 1: Drum Magazine (30 viên, Rank 20) HOẶC Flame Bayonet (lê lửa, Rank 20)"
      ]},
      {name:"Sát thương (Damage)", tiers:[
        "Cấp 1 — Tăng nhẹ sát thương",
        "Cấp 2 — Tăng vừa sát thương (Rank 10)",
        "Cấp 3 — Chọn 1: Tăng mạnh sát thương (Rank 20) HOẶC Recoil Grip (giảm giật, Rank 20)"
      ]}
    ]
  },
  mastery:{ch:"Giết 200 zombie bằng RICOCHET (đạn nảy trúng đích)", diff:"Khó",
    tip:"Bắn vào sàn đá cứng hoặc thùng gần zombie (Chương 2: Dead Ahead có nhiều chỗ tốt) để đạn nảy trúng chúng. BẮT BUỘC gắn Full Auto + Drum Magazine + Damage Mod."},
  farm:"Chương 2 'Dead Ahead' — sàn đá, thùng gỗ. Xả vào mặt sàn giữa đám zombie."
},
{
  id:"lugerp08", name:"Luger P08", img:"images/luger.jpg",
  type:"pistol", typeVi:"Súng lục", slot:"Súng lục", dlc:"Súng gốc series (ZAT) / Wehrmacht P08 là bản DLC của ZA4",
  dmg:35, dps:41, rof:"Cao", mag:"8 viên", range:"Trung bình", reload:"Nhanh", acc:"Tốt",
  tier:"C",
  desc:"Súng lục Đức với cơ chế khóa khớp toggle-lock huyền thoại — tốc độ bắn cao, nạp nhanh, nhưng sát thương 'khiêm tốn': khoảng 3 phát body mới hạ Grunt. Băng 8 viên + 80 viên dự trữ.",
  pros:["Tốc độ bắn cao","Nạp nhanh (nạp băng)","Độ chính xác giữ tốt cả khi bắn nhanh"],
  cons:["Sát thương/viên thấp","Cần 3 phát body để hạ Grunt"],
  upgrades:{note:"Súng trong Zombie Army Trilogy — cây nâng cấp ZA4 đầy đủ áp dụng cho bản Wehrmacht P08 (DLC).", branches:[]},
  mastery:{ch:"Xem 'Wehrmacht P08' (bản ZA4)", diff:"—", tip:"—"},
  farm:"Dùng đầu game nếu chưa có súng lục khác."
},
{
  id:"p08", name:"Wehrmacht P08", img:"images/p08.jpg",
  type:"pistol", typeVi:"Súng lục", slot:"Súng lục", dlc:"DLC — Wehrmacht P08 Pistol Bundle (Season Pass 1)",
  dmg:36, dps:42, rof:"Cao", mag:"8 viên", range:"Trung bình", reload:"Nhanh", acc:"Rất cao",
  tier:"B",
  desc:"'Một trong những khẩu súng chính xác nhất từng được chế tạo' — P08 phiên bản Wehrmacht. Ngắm đầu là xong! Súng lục 'chay bền' (endurance) tuyệt vời: băng lớn, giật thấp, nâng Electric Mod thành công cụ kiểm soát đám đông.",
  pros:["Chính xác cực cao — 'point and shoot'","Giật thấp, bắn nhanh","Electric Mod biến thành công cụ khống chế"],
  cons:["Hiệu suất headshot không bằng M1934/PPK","Sát thương/viên trung bình"],
  upgrades:{note:"Súng DLC — mở mod bằng THỬ THÁCH riêng trong game (Electric Mod, Extended Mag...).", branches:[]},
  mastery:{ch:"Giết 25 zombie, mỗi kill cách nhau ≤2 giây", diff:"Dễ",
    tip:"Giống MP44 nhưng số lượng ít hơn — zombie đông là xong ngay."},
  farm:"Map zombie dày. Gắn Electric Mod để farm kiêm khống chế."
},
{
  id:"m1934", name:"M1934", img:"images/m1934.jpg",
  type:"pistol", typeVi:"Súng lục", slot:"Súng lục", dlc:"DLC — M1934 Pistol Bundle",
  dmg:34, dps:44, rof:"Rất cao", mag:"7–8 viên", range:"Ngắn–Trung", reload:"Rất nhanh", acc:"Rất cao",
  tier:"S",
  desc:"Súng lục Ý khiến bạn thắc mắc 'sao còn dùng súng lục khác?' — cơ chế thưởng headshot, giật dễ kiểm soát, thao tác nhanh như chớp. Khi súng chính hết đạn, M1934 là 'lối thoát hiểm' hoàn hảo. Xếp S tier 2026.",
  pros:["Headshot cực ngọt, xử lý nhanh","Giật thấp, thao tác nhẹ","Súng lục cứu nguy số 1","Tier S (2026)"],
  cons:["Băng nhỏ hơn C96","Sát thương/viên trung bình — phải nhắm đầu"],
  upgrades:{note:"Súng DLC — mở mod bằng THỬ THÁCH riêng trong game.", branches:[]},
  mastery:{ch:"Chưa có dữ liệu mastery công bố trong các hướng dẫn cộng đồng", diff:"—",
    tip:"Mở mod qua hệ thống thử thách của súng khi chơi."},
  farm:"Mọi map — súng lục dự phòng lý tưởng. Luôn ngắm headshot."
},
{
  id:"nagant", name:"Nagant M1895", img:"images/nagant-m1895.jpg",
  type:"pistol", typeVi:"Súng lục (Revolver)", slot:"Súng lục", dlc:"DLC — Nagant M1895 Pistol Bundle",
  dmg:50, dps:33, rof:"Trung bình", mag:"7 viên", range:"Trung bình", reload:"Chậm", acc:"Cao",
  tier:"B",
  desc:"Revolver Nga 7 viên độc đáo (khóa kín khí hiếm thấy) — sát thương tốt trong nhóm súng lục, phù hợp phong cách 'mỗi phát đều quý'.",
  pros:["Sát thương/viên tốt (nhóm revolver)","Chính xác cao","7 viên — nhiều hơn Webley"],
  cons:["Nạp chậm kiểu revolver","Tốc độ bắn trung bình","Mở khóa bằng DLC"],
  upgrades:{note:"Súng DLC — mở mod bằng THỬ THÁCH riêng trong game.", branches:[]},
  mastery:{ch:"Giết 7 zombie trong vòng 1.5 giây ở khoảng cách 20m", diff:"Khó",
    tip:"Cần 7 kill liên tiếp cực nhanh — dồn zombie thành đám, gắn băng/Full Auto nếu có, hoặc chọn zombie Grunt yếu đứng sát nhau."},
  farm:"Zombie Grunt đông, khoảng cách trung bình. Tận dụng checkpoint."
},
{
  id:"tt33", name:"Tokarev TT-33", img:"images/tt33.jpg",
  type:"pistol", typeVi:"Súng lục", slot:"Súng lục", dlc:false,
  dmg:33, dps:40, rof:"Cao", mag:"8 viên", range:"Trung bình", reload:"Nhanh", acc:"Tốt",
  tier:"C",
  desc:"Súng lục Hồng quân — sát thương 'khiêm tốn' hơn Webley (khoảng 4 phát body mới hạ Grunt) nhưng bù lại: 8 viên, chính xác và nạp nhanh.",
  pros:["Chính xác tốt, nạp nhanh","8 viên + 80 dự trữ","Dễ kiểm soát"],
  cons:["Sát thương/viên thấp — 4 phát body/Grunt","Không có điểm nhấn nổi bật"],
  upgrades:{note:"Súng cơ bản — một số nâng cấp mở qua Upgrade Kit trong ZA4.", branches:[]},
  mastery:{ch:"Chưa có dữ liệu mastery công bố", diff:"—", tip:"—"},
  farm:"Súng lục giai đoạn đầu."
},
{
  id:"polizei", name:"7.65mm Polizeipistole (PPK)", img:"images/polizeipistole.jpg",
  type:"pistol", typeVi:"Súng lục", slot:"Súng lục", dlc:"DLC — 7.65mm Polizeipistole Pistol Bundle",
  dmg:30, dps:42, rof:"Rất cao", mag:"8 viên", range:"Ngắn–Trung", reload:"Rất nhanh", acc:"Rất cao",
  tier:"A",
  desc:"Súng cảnh sát Đức cỡ nhỏ 7.65mm — 'nhanh, nhẹ, thưởng headshot'. Xử lý nhanh, giật cực thấp, nạp siêu nhanh bù cho băng nhỏ. Tier A trong tier list 2026.",
  pros:["Thao tác nhanh, giật cực thấp","Tiềm năng headshot mạnh","Nạp nhanh bù băng nhỏ"],
  cons:["Sát thương/viên thấp nhất nhóm (cỡ đạn nhỏ)","Băng nhỏ","Mở khóa bằng DLC"],
  upgrades:{note:"Súng DLC — mở mod bằng THỬ THÁCH riêng trong game.", branches:[]},
  mastery:{ch:"Giết 100 zombie bằng headshot, KHÔNG đổi súng hay dùng melee", diff:"Trung bình",
    tip:"Ngắm headshot liên tục trong 1 chuỗi; đừng lôi dao ra chém dù bị áp sát — cứ lùi và bắn."},
  farm:"Map zombie Grunt đi bộ. Giữ nguyên súng từ đầu đến cuối màn."
},
{
  id:"crossbowpistol", name:"Crossbow Pistol", img:"images/crossbowpistol.jpg",
  type:"crossbow", typeVi:"Nỏ/Súng lục", slot:"Súng lục", dlc:"DLC — Crossbow Pistol Bundle (Season Pass 1)",
  dmg:60, dps:25, rof:"Thấp", mag:"1 mũi tên/lần", range:"Trung bình", reload:"Chậm", acc:"Rất cao",
  tier:"C",
  desc:"Phiên bản thu nhỏ của Big Joe Crossbow nhưng không kém phần chết chóc — mũi tên xuyên thấu, ghim zombie vào tường, hiệu ứng nguyên tố + lựa chọn hồi máu cho vai trò support co-op.",
  pros:["Sát thương mỗi mũi tên cao","Hiệu ứng nguyên tố, hồi máu (support)","Ghim/chặt cụt chi thú vị"],
  cons:["Nạp chậm, thao tác cồng kềnh","Không cứu nguy khẩn cấp tốt","Hiệu suất thấp so với súng lục thường"],
  upgrades:{note:"Súng DLC — mở mod bằng THỬ THÁCH riêng trong game.", branches:[]},
  mastery:{ch:"Giết 6 multi-kill, mỗi multi-kill cách nhau 4 giây", diff:"Trung bình",
    tip:"Chọn zombie đứng sát nhau, bắn mũi tên xuyên nhiều mục tiêu; giữ nhịp mỗi 4 giây."},
  farm:"Zombie xếp hàng (hành lang, cầu). Nâng hiệu ứng nguyên tố."
},
{
  id:"flaregun", name:"Flare Gun", img:"images/flaregun.jpg",
  type:"pistol", typeVi:"Súng lục", slot:"Súng lục", dlc:"DLC — Flare Gun Weapon Bundle",
  dmg:58, dps:20, rof:"Rất thấp", mag:"1 viên", range:"Trung bình", reload:"Rất chậm", acc:"Trung bình",
  tier:"D",
  desc:"Súng pháo sáng cải tiến bắn đạn nổ — 'vui theo kiểu một ý tưởng tồi có thể vui'. Nhìn lửa nổ thì giải trí, nhưng Zombie Army 4 sẽ đòi 'hóa đơn': đạn hiếm, nạp chậm, kém tin cậy. Ở độ khó cao: ĐỪNG.",
  pros:["Sát thương nổ đẹp mắt","Giải trí cao","Sát thương/viên khá"],
  cons:["Đạn cực hiếm, nạp rất chậm","Kém tin cậy — 'novelty' ở độ khó dễ","Tuyệt đối không dùng ở Brutal/Nightmare","Tier D"],
  upgrades:{note:"Súng DLC — mở mod bằng THỬ THÁCH riêng (Explosive upgrades).", branches:[]},
  mastery:{ch:"Chưa có dữ liệu mastery công bố trong các hướng dẫn cộng đồng", diff:"—",
    tip:"Chỉ dùng để giải trí hoặc challenge run."},
  farm:"Không nên cày — chỉ dùng cho vui ở độ khó thấp."
},

/* ===================== VŨ KHÍ HẠNG NẶNG & MELEE ===================== */
{
  id:"preacher", name:"Preacher (Heavy Shotgun)", img:"images/preacher.png",
  type:"heavy", typeVi:"Vũ khí hạng nặng (nhặt tại chỗ)", slot:"Hạng nặng", dlc:false,
  dmg:97, dps:50, rof:"Thấp", mag:"16 viên (18–20 với perk Heavy)", range:"Ngắn", reload:"Trung bình", acc:"Rất thấp",
  tier:"—",
  desc:"Súng shotgun nòng xoay kiểu blunderbuss — 'quyền lực nhất' trong các shotgun, dành riêng cho boss. Nhặt trên bản đồ hoặc xác mini-boss. Đạn không thể nạp lại — dùng hết là bỏ.",
  pros:["Sát thương shotgun mạnh nhất","Tuyệt vời vs boss và Elite","16 viên mỗi lần nhặt"],
  cons:["Hiếm, đạn không nạp lại","Độ chính xác cực thấp","Phải bỏ khi hết đạn"],
  upgrades:{note:"Vũ khí hạng nặng KHÔNG có nâng cấp — chỉ dùng được khi nhặt.", branches:[]},
  mastery:{ch:"Không có mastery (vũ khí nhặt tại chỗ)", diff:"—", tip:"—"},
  farm:"Nhặt khi gặp — dùng dồn cho mini-boss/boss."
}
];

/* ===================== DỮ LIỆU BỔ SUNG ===================== */
const HEAVY_WEAPONS = [
  {name:"Buzzsaw", desc:"Cưa xoay cắt xuyên nhiều zombie trong một nhát. Nhặt từ xác zombie Butcher."},
  {name:"Flamethrower", desc:"Súng phun lửa tầm ngắn, đốt cháy zombie và lan lửa. Nhặt từ xác Heavy Flamer."},
  {name:"MG42", desc:"Súng máy hạng nặng hai nòng, tốc độ bắn kinh hoàng. Nhặt từ Heavy Gunner hoặc giá súng trên bản đồ."},
  {name:"Panzerschreck", desc:"Súng phóng rocket 1 phát — nổ tung nhiều zombie trong bán kính. Nhặt từ giá/xe."},
  {name:"Preacher", desc:"Shotgun blunderbuss nòng xoay, thổi bay đối thủ. Thường nằm rải rác trên bản đồ."}
];

const MELEE_WEAPONS = [
  {name:"Machete Slash", desc:"Nhát chém dao phay nhanh, cắt xuyên nhiều zombie cùng lúc. Hồi chiêu nhanh nhất."},
  {name:"Electric Fist", desc:"Găng sắt điện giật — làm choáng zombie khi trúng. Kiểm soát tốt."},
  {name:"Divine Smash", desc:"Búa thần thánh đập nhiều mục tiêu, MỖI ĐÒN HỒI MÁU cho người chơi."},
  {name:"Incendiary Axe Throw", desc:"Rìu ném — trúng zombie là bốc cháy."}
];

const EQUIPMENT = [
  {name:"Artillery Flare (Pháo sáng)", desc:"Bắn pháo sáng gọi không kích oanh tạc vị trí trúng."},
  {name:"Bait Grenade (Lựu nhử)", desc:"Thu hút zombie về một điểm — gài bẫy hoặc giải vây."},
  {name:"Divine Grenade (Lựu thần thánh)", desc:"Tăng sát thương gây ra cho zombie, đồng thời hồi máu đồng đội."},
  {name:"Frag Grenade (Lựu mảnh)", desc:"Lựu nổ tiêu chuẩn."},
  {name:"Electric Grenade (Lựu điện)", desc:"Điện giật nhiều zombie trong vùng."},
  {name:"Electric Tripwire (Dây điện)", desc:"Dây bẫy điện — zombie chạm là giật."},
  {name:"Incendiary Grenade (Lựu lửa)", desc:"Đốt cháy nhiều zombie cùng lúc."},
  {name:"Incendiary S-Mine (Mìn lửa)", desc:"Mìn sát thương — nổ lửa khi địch tới gần."},
  {name:"Teller Mine (Mìn chống tăng)", desc:"Mìn tiêu chuẩn, nổ khi zombie đạp phải."}
];

const MOD_TYPES = [
  {name:"Scope / Accuracy (Ống ngắm & Độ chính xác)", desc:"Tăng độ phóng đại cho súng bắn tỉa; hoặc tăng độ chính xác bắn hông, giảm giật cho shotgun/SMG/súng lục. Biến thể cao cấp: VAMPIR SCOPE — giữ độ phóng đại, thêm viền đỏ-trắng, và MỖI PHÁT CHÍ MẠNG HỒI MÁU."},
  {name:"Bayonet (Lê)", desc:"Tăng sát thương cận chiến (không dùng chiêu đặc biệt). Các loại: Heavy (sát thương + hất ngã), Serrated (sát thương + cụt chi), Electrical (giật điện), Incendiary (gây cháy). Thường là nâng cấp cuối cây."},
  {name:"Damage (Sát thương)", desc:"Tăng sát thương gốc — gần như súng nào cũng có. Biểu tượng: băng đỏ buộc trên súng."},
  {name:"Magazine (Băng đạn)", desc:"Tăng số viên mỗi băng (KHÔNG tăng kho đạn dự trữ)."},
  {name:"Elemental (Nguyên tố)", desc:"4 loại: DIVINE (gấp đôi sát thương khi tích đủ), ELECTRICAL (nổ đầu + choáng lan), EXPLOSIVE (nổ tại điểm trúng, to dần theo cấp), INCENDIARY (gây cháy lan cả đám). Tích dần theo thời gian, có đèn báo + âm thanh khi sẵn sàng."},
  {name:"Unique (Độc quyền)", desc:"Mod riêng cho 1–2 súng: Bolt Mod của Mosin (nạp giữa chừng), Speed Loader của Webley (nạp siêu nhanh)..."}
];

const UPGRADE_KIT_INFO = {
  title:"Upgrade Kit — Nâng cấp súng cơ bản",
  items:[
    "Mỗi SÚNG CƠ BẢN (game gốc) cần đủ 12 UPGRADE KIT để mở toàn bộ cây nâng cấp (3 nhánh × nhiều cấp).",
    "Có 10 súng cơ bản có thể 'thành thạo' (mastery) — tổng cộng bạn sẽ cần nhặt rất nhiều kit trong toàn bộ chiến dịch.",
    "Cách lấy Upgrade Kit: (1) GIẤU TRONG CÁC CHƯƠNG CHIẾN DỊCH — tìm hòm/góc khuất mỗi màn; (2) LÊN RANK — một số mốc rank thưởng kit; (3) HOÀN THÀNH CHALLENGE — phần thưởng thử thách nhân vật/vũ khí.",
    "Cấp cao (Level 3) thường mở ở RANK 20, cấp 2 ở RANK 10 — nhớ kiểm tra rank trước khi hỏi 'sao chưa mở mod'.",
    "SÚNG DLC KHÔNG dùng Upgrade Kit — thay vào đó phải hoàn thành THỬ THÁCH RIÊNG của từng súng để mở mod.",
    "Trước khi làm MASTERY, súng phải được nâng cấp ĐẦY ĐỦ (đủ 12 kit với súng cơ bản)."
  ]
};

const FARM_SPOTS = [
  {name:"HELL MACHINE (Hell Machine)", desc:"Map số 1 để cày mastery: zombie lao xuống dốc trong làn khói ở khoảng cách 50m (perfect cho Mosin), mật độ dày, dễ chạy lại checkpoint. Setup 4 người chơi để zombie đông hơn."},
  {name:"ZOMBIE ZOO — Chương 4", desc:"Nhiều Necromancer/Officer — ideal cho mastery M1 Garand (bắn điểm yếu 100 Heavy/Officer/Screamer) và Gewehr 43 (sniper). Setup 4 người chơi."},
  {name:"HELL BASE — Chương 1", desc:"Sniper xuất hiện dày — cày mastery Gewehr 43 (bắn xuyên ống ngắm sniper)."},
  {name:"ALL ROADS LEAD TO...", desc:"Zombie dồn thành đợt sát vị trí bạn — cày mastery Shotgun Pistol (100 dismemberment ≤4s/kill) 'dễ như ăn bánh'."},
  {name:"DEAD AHEAD — Chương 2", desc:"Sàn đá và thùng gỗ — nơi cày ricochet kill cho C96 (bắn sàn/thùng cho đạn nảy trúng zombie)."},
  {name:"MẸO CHUNG", desc:"Thiết lập 4 NGƯỜI CHƠI để zombie đông hơn → kill nhanh hơn. Chạy lại checkpoint thay vì chơi lại từ đầu. Nâng đúng mod cần thiết (Extended Mag III, Damage...) trước khi cày."}
];

const SOURCES = [
  {name:"Zombie Army Wiki (Fandom) — Weapons (Revised), trang vũ khí & Season Pass bundles", url:"https://zombiearmy.fandom.com/wiki/Weapons_(Zombie_Army_4:_Dead_War)_(Revised)"},
  {name:"Steam Community Guide — ZA4 Weapon Mastery (mastery challenges & tips)", url:"https://steamcommunity.com/sharedfiles/filedetails/?id=2414606348"},
  {name:"gameplay.tips — Zombie Army 4: Dead War – Weapon Mastery", url:"https://gameplay.tips/guides/9999-zombie-army-4-dead-war.html"},
  {name:"GamesHedge — Zombie Army 4 Dead War Weapons Guide (bảng nâng cấp)", url:"https://www.gameshedge.com/zombie-army-4-dead-war-weapons-guide/"},
  {name:"2UpSkill — Zombie Army 4 Best Weapons Tier List (2026)", url:"https://2upskill.com/zombie-army-4-dead-war-best-weapons-tier-list-2026-guide/"},
  {name:"GameRant — 13 Best Weapons In The Game, Ranked", url:"https://gamerant.com/zombie-army-4-dead-war-best-weapons/"},
  {name:"PSNProfiles / XboxAchievements — Trophy guides (Upgrade Kit & Mastery)", url:"https://psnprofiles.com/guide/11996-zombie-army-4-dead-war-trophy-guide"}
];

/* ===================== NHIỆM VỤ CAY UPGRADE KIT ===================== */
const UNLOCK_RULES = {
  base: {
    title:"Súng game gốc — mở bằng Upgrade Kit",
    rows:[
      ["Cấp 1 (mỗi nhánh)", "Tốn 1 UPGRADE KIT cho mỗi nhánh nâng cấp", "Nhặt kit trong chiến dịch / lên Rank / hoàn thành challenge"],
      ["Cấp 2", "Tốn Upgrade Kit + đạt RANK 10", "Rank 10 = mốc mở mod cấp 2 (VD: băng 20 viên, Incendiary II...)"],
      ["Cấp 3", "Tốn Upgrade Kit + đạt RANK 20", "Rank 20 = mốc mở mod cấp 3 — thường CHỌN 1 TRONG 2 mod mạnh"],
      ["Mastery (thành thạo)", "Nâng cấp ĐẦY ĐỦ 12 kit → mở nhiệm vụ Mastery", "Hoàn thành thử thách Mastery để 'max' súng"]
    ]
  },
  dlc: {
    title:"Súng DLC — mở bằng THỬ THÁCH riêng (không tốn kit)",
    rows:[
      ["Mod các cấp", "Hoàn thành chuỗi THỬ THÁCH riêng của từng súng DLC", "Mỗi súng DLC có bộ thử thách riêng để mở từng mod (băng đạn, nguyên tố, ống ngắm...)"],
      ["Mastery (thành thạo)", "Hoàn thành THỬ THÁCH MASTERY cuối cùng", "Xem cột 'Nhiệm vụ Mastery' của từng súng"],
      ["Lưu ý", "Không cần Upgrade Kit, không cần Rank mốc", "Nhưng vẫn nên lên Rank để mở mod thiết bị & perk"]
    ]
  }
};

const UPGRADE_KIT_METHODS = [
  {name:"① Nhặt trong chiến dịch (~35 kit ẩn)", desc:"Khoảng 35 Upgrade Kit GIẤU trong 9 chương chiến dịch (mỗi chương 3–5 kit) — ngóc ngách, phòng bí mật, sau vật cản phá bằng melee. Xem bảng vị trí bên dưới!"},
  {name:"② Lên Rank — mỗi 5 cấp = 1 kit", desc:"Cứ lên mỗi 5 cấp Rank (Rank 5, 10, 15, 20... tới Rank 100) nhận 1 Upgrade Kit. Cày EXP bằng cách chơi màn, giết zombie, combo điểm cao."},
  {name:"③ Sticker (Album dán hình)", desc:"Mở khóa MỖI sticker = 1 kit • Hoàn thành MỘT ALBUM sticker = thêm 1 kit. Có album riêng cho chiến dịch và Horde (gồm cả sticker co-op 4 người)."},
  {name:"④ Thử thách chương (Z Challenge)", desc:"Hoàn thành CẢ 4 thử thách của MỘT CHƯƠNG = 1 Upgrade Kit. Mỗi chương có 4 thử thách riêng (hiện ở màn nạp)."},
  {name:"⑤ Nhặt đủ collectibles một mission", desc:"Tìm đủ TẤT CẢ vật phẩm sưu tầm (truyện tranh, bàn tay zombie, tài liệu, sự kiện...) trong 1 mission (gồm nhiều chương) = 1 kit."},
  {name:"⑥ Huy chương vàng (Gold Medal)", desc:"Đạt điểm HUY CHƯƠNG VÀNG cho TẤT CẢ các chương của một mission = 1 kit. Ngoài ra một số nguồn ghi nhận thêm kit từ Heroic Actions, tutorial và trường bắn."},
  {name:"⑦ Chế độ Horde Mode", desc:"Vượt 6 đợt (round) trong Horde → thưởng Upgrade Kit. Cày lặp lại được nhiều lần — nguồn kit không giới hạn."},
  {name:"📌 Công thức chung & Lưu ý", desc:"Mỗi súng gốc cần 12 kit để max (10 súng × 12 = 120 kit nếu max tất cả). Cộng đồng xác nhận LÀM ĐỦ MỌI THỨ sẽ DƯ vài kit (bản vá từng tặng 4 kit bù lỗi). Súng DLC KHÔNG dùng kit — mở mod bằng thử thách riêng."}
];

const KIT_LOCATIONS = [
  {mission:"DEAD AHEAD", kits:5, spots:[
    "Kit 1 — Nói chuyện với bác sĩ → ra hành lang, dùng MELEE phá ván gỗ chắn đường.",
    "Kit 2 — Hoàn thành chương 1, tìm ngay cạnh cô gái nâng cấp (upgrade lady).",
    "Kit 3 — Ngay sau kit 2: đi xuống cầu thang, hoàn thành 6 VÒNG MINIGAME.",
    "Kit 4 — Sau khi zombie CẢM TỬ (suicider) xuất hiện: rẽ phải → lên lầu → trong container.",
    "Kit 5 — Từ căn lều có két sắt: lên lầu → sang phía đối diện → xuống cầu thang → vòng ra sau cầu thang."
  ]},
  {mission:"DEAD CANAL", kits:4, spots:[
    "Kit 1 — Khi phải xuống thuyền nâng cầu: trước hết đi qua lối cửa mở, lên bậc thang trắng.",
    "Kit 2 — Từ phòng an toàn 'Ghost & Gondolas': rẽ trái → tìm bậc thang dẫn xuống nước → đi theo đến cuối.",
    "Kit 3 — Từ phòng an toàn 'Shadows of Venice': qua cầu bên PHẢI → vào tòa nhà bên trái có MÁI HIÊN ĐỎ.",
    "Kit 4 — 'Gates of Hell': dùng máy phát điện mở 2 cửa đầu → đi cửa TRÁI → xuống tầng hầm → căn phòng mở có thùng gỗ."
  ]},
  {mission:"MEAT LOCKER", kits:4, spots:[
    "Kit 1 — Khi tiếp nhiên liệu cho thùng mục tiêu: bên trong toa tàu đang mở.",
    "Kit 2 — 'Into Darkness': bật điện → vào kho vũ khí (armory) → trên KỆ.",
    "Kit 3 — 'Supernatural Superweapon': nhảy xuống tầng dưới → văn phòng, gần cơ chế bắn.",
    "Kit 4 — Chương sau: rời safe house → đi DƯỚI cây cầu bên trái → trên thùng gỗ dưới gầm cầu."
  ]},
  {mission:"ZOMBIE ZOO", kits:4, spots:[
    "Kit 1 — Chương 1: tương tác cánh cửa khóa trong dãy chuồng đầu tiên.",
    "Kit 2 — Chương 2: tới screamer thứ 2 → vào boongke (bunker).",
    "Kit 3 — Chương 3: GIỮ CHO TAY SÚNG BẮN TỈA SỐNG SÓT (hoàn thành mục tiêu bảo vệ).",
    "Kit 4 — Bên trái cửa Planetarium: trên BĂNG GHẾ."
  ]},
  {mission:"ROTTEN COAST", kits:5, spots:[
    "Kit 1 — Đi theo đường từ trại kháng chiến tới căn nhà nhỏ → kit bên trong nhà.",
    "Kit 2 — 'Village of Darkness': giữ tay súng trên THÁP canh sống sót.",
    "Kit 3 — 'Village of Darkness': sau kit 2, ĐỪNG vào safe room → theo đường bên phải → nhà đầu tiên → lên lầu.",
    "Kit 4 — 'Communication Breakdown': chỉnh lại đĩa vệ tinh nhưng CHƯA khởi động → vào nhà kho → đi xuyên qua nước → lấy kit TRƯỚC.",
    "Kit 5 — 'The Best Laid Plans': đi qua đường hầm, giết zombie CƯA MÁY → kit trong thùng gỗ."
  ]},
  {mission:"MOLTEN NIGHTMARE", kits:4, spots:[
    "Kit 1 — Chương 1: sân trong có máy phát điện → tìm đồng minh ở TẦNG 2 → căn phòng phía sau anh ta.",
    "Kit 2 — 'Hot on the Trail': tới bến tàu, diệt hết zombie → trong gian hàng có BIỂN XANH.",
    "Kit 3 — 'A Night On The Town': nghĩa trang → mở HẦM MỘ bên phải.",
    "Kit 4 — 'The Final Hell Tower': xong đợt zombie đầu → lên lầu → căn phòng nơi zombie GIÁP xuất hiện."
  ]},
  {mission:"ALL ROADS LEAD TO HELL", kits:4, spots:[
    "Kit 1 — Chương 1: hang động có nhà chứa kíp nổ → hang NGAY SAU nhà đó.",
    "Kit 2 — Chương 2: đi hết đường hầm tới ngã ba (phải/trái/thẳng) → hầm chiến đấu & nước.",
    "Kit 3 — Chương 3: tới safe house nhưng ĐỪNG vào → lên lầu → phía BÊN KIA cây cầu.",
    "Kit 4 — Chương cuối: sân trong, diệt hết zombie → cạnh VÒM MỞ."
  ]},
  {mission:"HELL BASE", kits:4, spots:[
    "Kit 1 — Chương 1: cứu người (Heroic Action) → thông cống → survivor mở cửa → kit bên trong.",
    "Kit 2 — 'War Machines': khi thấy zombie CƯA MÁY lao ra từ một cánh cửa → dọn sạch khu vực → vào cửa đó.",
    "Kit 3 — 'Let's Get Out Of Here': phòng thủ thang máy → cạnh CỬA HỎNG trước khi lên thang máy.",
    "Kit 4 — 'Steal The Relic': rời safe room → đi qua thánh tích tới khu máy → GÓC TỐI bên phải."
  ]},
  {mission:"HELL MACHINE", kits:3, spots:[
    "Kit 1 — Chương 1: bị quăng vào CỐNG MÁU → vào đường hầm nhỏ → trèo thang → kit trên đỉnh.",
    "Kit 2 — Ra khỏi ống nước lớn → rẽ phải → ống khác trên BỆ CAO → trèo thang gần đó.",
    "Kit 3 — Đoạn cuối màn: rẽ phải, trèo thang lên đỉnh → kit ở trên cao."
  ]}
];
