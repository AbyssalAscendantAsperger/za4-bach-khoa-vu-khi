/* ============================================================
   ZOMBIE ARMY 4 — DỮ LIỆU ZOMBIE & XẾP HẠNG SÚNG ĐỐI ĐẦU
   (Bản cập nhật — đối chiếu Zombie Army Wiki / Sniper Elite Wiki
   + video "All Enemy Intros" của game)
   Điểm đối đầu = chỉ số súng × hệ số khắc chế riêng của zombie.
   ============================================================ */

const ZOMBIES = [
{
  id:"grunt", name:"Zombie Grunt (Husks)", nameVi:"Zombie thường (Grunt)", cat:"Quân thường",
  img:"images/z-grunt.jpg",
  behavior:"Đối thủ phổ biến nhất: chậm chạp, tấn công theo bầy đàn đông. Biết dùng vũ khí: cận chiến, súng đạn (biến thể Ammo Carrier / Turret Zombie), thậm chí đèn khò (biến thể Engineer). Đôi khi TỰ HỒI SINH nếu xác không bị phá hủy hoàn toàn.",
  strong:"Áp đảo khi đông; nhiều biến thể vũ khí; tự hồi sinh nếu chỉ bắn body mà không phá xác.",
  weak:"CHẾT NGAY với phát bắn vào ĐẦU (headshot). Yếu trước sát thương nguyên tố (lửa, điện, nổ, thần thánh). Đi đơn lẻ thì vô hại.",
  tip:"Gom cụm rồi quét bằng shotgun/tiểu liên hoặc đạn nguyên tố. Headshot là cách diệt triệt để (không cho hồi sinh).",
  extra:"Biến thể: Ammo Carrier (mang đạn), Turret Zombie (tháp súng), Engineer (đèn khò).",
  profile:{wDmg:1, wDps:3, wRof:2, wMag:2.5, idealRange:2.2, rangePenalty:.22,
    typeMult:{sniper:.85, shotgun:1.12, smg:1.15, ar:1.12, pistol:.95, crossbow:.8, heavy:1.15},
    over:{mortar:1.15, blowtorch:1.2, ppsh:1.08, greasegun:1.05}}
},
{
  id:"enraged", name:"Enraged Zombie (Kích nộ)", nameVi:"Zombie cuồng nộ (Enraged)", cat:"Quân thường",
  img:"images/z-enraged.jpg",
  behavior:"Grunt bị Commander KÍCH NỘ: chạy NHANH hơn, đánh cận chiến ĐAU hơn, mắt và đầu rực sáng cam. Vẫn duy trì cuồng nộ kể cả sau khi Commander bị hạ.",
  strong:"Tốc độ và sát thương cao hơn Grunt thường; không cần Commander sống để duy trì trạng thái.",
  weak:"VŨ KHÍ THẦN THÁNH (Divine) hoặc DIVINE GRENADE làm DỊU trở lại thành Grunt thường, đồng thời CHỊU GẤP ĐÔI sát thương. Vẫn chết ngay khi headshot.",
  tip:"Mang vũ khí có Divine Mod (M1911, Thompson, M1 Carbine, Shotgun Pistol, nỏ Divine Bolt) hoặc Divine Grenade để giải nguy nhanh. Headshot là đủ nếu không có Divine.",
  extra:"Divine Grenade vừa làm dịu vừa hồi máu đồng đội — luôn giữ vài quả trong túi.",
  profile:{wDmg:2, wDps:3, wRof:2, wMag:2, idealRange:2.2, rangePenalty:.25,
    typeMult:{sniper:.85, shotgun:1.1, smg:1.12, ar:1.1, pistol:1.0, crossbow:1.05, heavy:1.1},
    over:{m1911:1.25, thompson:1.22, m1carbine:1.22, shotgunpistol:1.2, bigjoe:1.2, crossbowpistol:1.2},
    flat:{m1911:10, thompson:8, m1carbine:8, bigjoe:8, crossbowpistol:8}}
},
{
  id:"medic", name:"Zombie Medic", nameVi:"Zombie Quân y (Medic)", cat:"Quân thường",
  img:"images/z-medic.jpg",
  behavior:"Zombie quân y cầm CƯA XƯƠNG (bone saw) tấn công cận chiến. Dễ nhận biết từ xa nhờ MŨ BẢO HIỂM TRẮNG và BĂNG TAY TRẮNG chữ thập.",
  strong:"Đòn cưa xương cận chiến gây sát thương tốt.",
  weak:"Rất dễ nhận diện từ xa; chống chịu kém như Grunt. Sau khi hạ gục và GIẪM NÁT XÁC sẽ rơi MEDKIT hồi máu.",
  tip:"Ưu tiên hạ để lấy Medkit khi cần hồi máu — giẫm lên xác nó sau khi giết.",
  extra:"Medkit rơi ra là nguồn hồi máu miễn phí giữa các đợt tấn công.",
  profile:{wDmg:1.5, wDps:2.5, wRof:2, wMag:2, idealRange:2.2, rangePenalty:.22,
    typeMult:{sniper:.9, shotgun:1.1, smg:1.12, ar:1.1, pistol:1.0, crossbow:.9, heavy:1.1}}
},
{
  id:"hitlerzombie", name:"Hitler Zombies (Bản sao)", nameVi:"Zombie Hitler (Bản sao)", cat:"Quân thường",
  img:"images/z-hitlerzombie.jpg",
  behavior:"Bản sao zombie mang GƯƠNG MẶT HITLER — vũ khí của Hitler trong trận trùm cuối. Thực chất là Grunt thường (bản DLC có con mang súng như Ammo Carrier).",
  strong:"Số lượng lớn trong trận trùm; một số con có súng.",
  weak:"Chung mọi điểm yếu của Grunt: headshot, nguyên tố, chậm.",
  tip:"Trong trận Hitler: dọn sạch bản sao bằng vũ khí quét đám (SMG/shotgun) để làm Hitler suy yếu.",
  extra:"Tiêu diệt hết bản sao là bước bắt buộc để kết liễu Hitler thật.",
  profile:{wDmg:1, wDps:3, wRof:2, wMag:2.5, idealRange:2.2, rangePenalty:.22,
    typeMult:{sniper:.85, shotgun:1.12, smg:1.15, ar:1.12, pistol:.95, crossbow:.8, heavy:1.1}}
},
{
  id:"commander", name:"Zombie Officer — Commander", nameVi:"Sĩ quan Chỉ huy (Commander)", cat:"Sĩ quan",
  img:"images/z-officer.jpg",
  behavior:"Sĩ quan cầm súng lục C96, quấn băng kín mặt, hở TRÁI TIM phát sáng. Ra lệnh kích nộ Grunt (Enraged). BẤT TỬ trước sát thương thường và headshot — sẽ tự hồi sinh cho tới khi TRÁI TIM bị phá hủy.",
  strong:"Bảo vệ bởi bầy Grunt do chính nó kích nộ; tự hồi sinh nếu không bị phá tim; biến thể Armored Commander (DLC) có GIÁP NGỰC che tim + súng Webley.",
  weak:"Rất yếu khi bị CÔ LẬP. Bắn văng SUMMON SKULL (đầu lâu triệu hồi) khỏi tay để NGẮT chiêu kích nộ. Vũ khí Thần thánh làm dịu zombie bị kích nộ. BẮN VỠ TRÁI TIM (hoặc Takedown moi tim, hoặc giẫm nát xác) để giết vĩnh viễn.",
  tip:"Hạ Commander TRƯỚC tiên — bắn văng đầu lâu khỏi tay nó trước, rồi kết liễu bằng phát bắn tim. Súng bắn tỉa 1 phát trúng tim là xong.",
  extra:"Biến thể Occult Commander (giáo phái): đội ĐẦU LÂU SỌ HƯƠU có sừng — bắn rơi được. Armored Commander: giáp ngực che tim (DLC).",
  profile:{wDmg:3, wDps:1.5, wRof:.5, wMag:.5, idealRange:3.5, rangePenalty:.2,
    typeMult:{sniper:1.25, shotgun:.9, smg:.9, ar:1.05, pistol:.95, crossbow:1.1, heavy:1.05},
    over:{mosin:1.12, lee4:1.12, m1903:1.12, m1911:1.12, bigjoe:1.12},
    flat:{mosin:8, lee4:8, m1911:10, bigjoe:8, crossbowpistol:8}}
},
{
  id:"occult", name:"Occult Commander", nameVi:"Sĩ quan giáo phái (Occult)", cat:"Sĩ quan",
  img:"images/z-occult.jpg",
  behavior:"Biến thể Commander thuộc HELL CULT — đội ĐẦU LÂU SỌ HƯƠU có sừng, lồng ngực phát sáng, dùng ma thuật giáo phái. Vẫn là Zombie Officer với trái tim hở trước ngực.",
  strong:"Mạnh hơn Commander thường; được giáo phái bảo vệ; kích nộ Grunt như Commander.",
  weak:"Bắn rơi ĐẦU LÂU SỌ HƯƠU trên đầu để vô hiệu hóa sức mạnh. Phá TRÁI TIM để giết vĩnh viễn. Yếu khi bị cô lập.",
  tip:"Bắn rơi đầu lâu sọ hượu trước, sau đó nhắm tim. Vũ khí Thần thánh giải quyết đám Enraged xung quanh.",
  extra:"Xuất hiện trong các chương Hell (Hell Base / Hell Machine / Return to Hell).",
  profile:{wDmg:3, wDps:1.5, wRof:.5, wMag:.5, idealRange:3.4, rangePenalty:.2,
    typeMult:{sniper:1.25, shotgun:.9, smg:.9, ar:1.05, pistol:.95, crossbow:1.1, heavy:1.05},
    over:{mosin:1.12, lee4:1.12, m1911:1.12, bigjoe:1.12},
    flat:{mosin:8, lee4:8, m1911:10, bigjoe:8}}
},
{
  id:"necromancer", name:"Zombie Officer — Necromancer", nameVi:"Necromancer (Hồi sinh)", cat:"Sĩ quan",
  img:"images/z-necromancer.jpg",
  behavior:"Sĩ quan đội mũ kê-pi, da cháy đỏ, ngực phanh hở tim — HỒI SINH các zombie vừa bị hạ xung quanh (kể cả Zombie Officer khác), dùng đám xác hồi sinh làm lá chắn.",
  strong:"Quân số vô hạn nếu để lâu; dùng xác hồi sinh che chắn; tự hồi sinh nếu không bị phá tim.",
  weak:"Phá TRÁI TIM HỞ TRƯỚC NGỰC để giết vĩnh viễn. Rất dễ bị hạ khi đứng một mình. Xác bị PHÁ HỦY HOÀN TOÀN (nổ tung/mất chi) sẽ không thể hồi sinh.",
  tip:"Hạ Necromancer TRƯỚC khi nó 'đào mộ'. Đạn nổ/shotgun phá xác triệt để để nó mất nguyên liệu hồi sinh. Tim là mục tiêu duy nhất cần nhắm.",
  extra:"Càng để lâu, quân địch càng đông vô hạn — ưu tiên số 1 khi xuất hiện.",
  profile:{wDmg:2.5, wDps:2, wRof:.8, wMag:.8, idealRange:3.3, rangePenalty:.2,
    typeMult:{sniper:1.2, shotgun:.95, smg:.95, ar:1.05, pistol:.95, crossbow:1.1, heavy:1.05},
    over:{mosin:1.1, lee4:1.1, mortar:1.08, m1911:1.1},
    flat:{mosin:8, lee4:8, m1911:8}}
},
{
  id:"suicidergeneral", name:"Suicider General", nameVi:"Tướng cảm tử (Suicide General)", cat:"Sĩ quan",
  img:"images/z-suicidergeneral.jpg",
  behavior:"Tướng Luftwaffe thân hình to béo, áo khoác đen, hở tim phát sáng — TRIỆU HỒI bầy Suicider bảo vệ. Nếu bị áp sát, nó triệu hồi một VÒNG Suicider bao vây. Tự hồi sinh nếu bị bắn ngoài tim.",
  strong:"Bầy Suicider bảo vệ tùy ý; thuốc nổ trên người gây nổ lớn; tự hồi sinh ngoài tim.",
  weak:"Bắn vào ĐAI THUỐC NỔ DYNAMITE trên bụng/ngực gây sát thương cực lớn. Bắn văng SUMMON SKULL trên tay để chặn triệu hồi. Phá TRÁI TIM để giết dứt điểm. Lộ rõ khi đứng đơn độc.",
  tip:"Bắn ĐAI THUỐC NỔ từ xa = kết liễu nhanh nhất. Giữ khoảng cách với Suicider do nó triệu hồi — đừng lao vào tầm cận.",
  extra:"Suicider do nó triệu hồi có thể dùng ngược để nổ lan vào chính phe zombie.",
  profile:{wDmg:3, wDps:1.5, wRof:.5, wMag:.5, idealRange:3.5, rangePenalty:.2,
    typeMult:{sniper:1.2, shotgun:.85, smg:.9, ar:1.05, pistol:.9, crossbow:1.15, heavy:1.1},
    over:{mosin:1.12, lee4:1.12, mortar:1.15, flaregun:1.1, m1911:1.1},
    flat:{mosin:8, mortar:10, flaregun:8}}
},
{
  id:"flamer", name:"Heavy Flamer", nameVi:"Zombie phun lửa (Heavy Flamer)", cat:"Heavy",
  img:"images/z-flamer.jpg",
  behavior:"Elite bọc MŨ SẮT mang súng phun lửa thiêu đốt bất chấp đồng loại chắn đường. Biết LAO NHANH lên phía trước nếu mục tiêu ngoài tầm phun. Máu rất cao.",
  strong:"Súng phun lửa tầm ngắn chết người; máu trâu; lao nhanh khó đoán; đội mũ sắt bảo vệ đầu.",
  weak:"ELITE DUY NHẤT CÓ 2 ĐIỂM YẾU: (1) bắn RƠI MŨ để lộ phần ĐẦU dễ tổn thương; (2) bắn BÌNH NHIÊN LIỆU SAU LƯNG gây NỔ + đốt cháy zombie xung quanh. Khi nhận đủ sát thương sẽ QUỲ GỐI cho phép Takedown.",
  tip:"Bắn bình nhiên liệu từ xa trước khi nó áp sát. Súng bắn tỉa sát thương cao là khắc tinh số 1. Nếu nó quỳ — lao vào Takedown ngay.",
  extra:"Vụ nổ bình nhiên liệu lan lửa sang zombie lân cận — dồn nó vào giữa đám đông rồi bắn bình là lợi gấp đôi.",
  profile:{wDmg:3, wDps:1.5, wRof:.5, wMag:.5, idealRange:3.8, rangePenalty:.22,
    typeMult:{sniper:1.25, shotgun:1.0, smg:.85, ar:1.05, pistol:.8, crossbow:1.1, heavy:1.15},
    over:{mosin:1.12, lee4:1.12, m1903:1.1, blowtorch:.85},
    flat:{mosin:8, lee4:8}}
},
{
  id:"gunner", name:"Heavy Gunner", nameVi:"Zombie súng máy (Heavy Gunner)", cat:"Heavy",
  img:"images/z-gunner.jpg",
  behavior:"Elite cơ bắp cầm MG42 — VỪA ĐI VỪA XẢ SÚNG liên tục bất chấp zombie cản đường, XUYÊN QUA cả đồng loại. Có đòn ĐÁ mạnh cận chiến và thỉnh thoảng NÉM LỰU. Đội mũ sắt mặt nạ thép.",
  strong:"MG42 hỏa lực áp đảo (hạ người chơi rất nhanh nếu trúng trực diện); giáp đầu; máu cực cao.",
  weak:"BẮN TRƯỢT RẤT NHIỀU Ở TẦM XA. Bắn vỡ mũ sắt để lộ ĐẦU. Khi chịu đủ sát thương sẽ QUỲ XUỐNG — Takedown nhanh trước khi nó đứng dậy. Di chuyển chậm.",
  tip:"Đấu súng tầm XA với súng bắn tỉa — nó bắn trượt nhiều ở xa và bạn luôn chủ động. Không lao vào tầm MG42.",
  extra:"MG42 của nó bắn xuyên zombie đồng loại — đừng núm sau lưng zombie thường.",
  profile:{wDmg:3, wDps:1.5, wRof:.5, wMag:.5, idealRange:4.2, rangePenalty:.22,
    typeMult:{sniper:1.3, shotgun:.85, smg:.8, ar:1.0, pistol:.75, crossbow:1.1, heavy:1.2},
    over:{mosin:1.15, lee4:1.15, m1903:1.12, gewehr43:1.08},
    flat:{mosin:8, lee4:8, m1903:8}}
},
{
  id:"butcher", name:"Butcher (Buzzsaw)", nameVi:"Đồ tể cưa máy (Butcher)", cat:"Heavy",
  img:"images/z-butcher.jpg",
  behavior:"Elite béo phì đeo TẠP DỀ ĐỒ TỂ, đội mũ giáp mặt nạ thép, lao thẳng vào người chơi và vung MÁY CƯA ĐĨA công nghiệp chém diện rộng rất nhanh. Có đòn KẾT LIỄU (execution) giết ngay người chơi đang bị downed.",
  strong:"Cưa máy chém diện rộng cực nhanh; lưỡi cưa NẢY ĐẠN; máu cực cao; execution giết người downed.",
  weak:"THUẦN CẬN CHIẾN (không có đòn tầm xa). Bắn vỡ mũ sắt để lộ ĐẦU (có nhọt vàng). Bắn CHÂN/ĐẦU gây CHOÁNG khiến nó quỳ gối → Takedown.",
  tip:"Shotgun sát thương cao 'thổi bay' nó trước khi cưa chạm người. Giữ khoảng cách — tuyệt đối không bắn tỉa tầm gần. Nếu đồng đội bị ngã, hạ nó NGAY trước khi nó execution.",
  extra:"Lưỡi cưa nảy đạn — đừng bắn liên thanh vào lưỡi cưa ở cự ly gần.",
  profile:{wDmg:3, wDps:2, wRof:.8, wMag:.8, idealRange:1.9, rangePenalty:.22,
    typeMult:{sniper:1.05, shotgun:1.2, smg:.95, ar:1.0, pistol:.85, crossbow:1.0, heavy:1.15},
    over:{m30:1.15, trenchgun:1.1, mortar:1.08, shotgunpistol:1.1, preacher:1.15},
    flat:{m30:8, preacher:10}}
},
{
  id:"suicider", name:"Suicider", nameVi:"Zombie cảm tử (Suicider)", cat:"Đặc biệt",
  img:"images/z-suicider.jpg",
  behavior:"Zombie di chuyển RẤT NHANH, mất tay, quấn THUỐC NỔ (dynamite), MÌN TELLER trên ngực, NGẬM 2 LỰU ĐẠN M24 trong miệng, hét lớn khi lao tới và PHÁT NỔ khi áp sát người sống.",
  strong:"Tốc độ cao; phát nổ sát thương cực lớn; không có giáp nhưng nổ trước khi bạn kịp giết nếu để áp sát.",
  weak:"KHÔNG CÓ GIÁP; có ĐỘ TRỄ NGẮN trước khi nổ giúp kịp né; PHÁT NỔ NGAY CẢ KHI BỊ HẠ — dễ bị lợi dụng để NỔ LAN tiêu diệt cả bầy zombie xung quanh.",
  tip:"ƯU TIÊN SỐ 1 — hạ từ xa bằng bất cứ thứ gì bắn nhanh. Mẹo cao cấp: để nó lao vào giữa đám zombie RỒI mới bắn — vụ nổ quét sạch cả khu.",
  extra:"Suicider General có thể triệu hồi Suicider hàng loạt — theo dõi tiếng hét để phát hiện sớm.",
  profile:{wDmg:2.5, wDps:2.5, wRof:1.5, wMag:1, idealRange:2.9, rangePenalty:.25,
    typeMult:{sniper:1.1, shotgun:1.15, smg:1.05, ar:1.05, pistol:.9, crossbow:1.0, heavy:1.05},
    over:{trenchgun:1.1, m30:1.1, mp44:1.05}}
},
{
  id:"zombiesniper", name:"Zombie Sniper", nameVi:"Zombie bắn tỉa (Sniper)", cat:"Đặc biệt",
  img:"images/z-sniper.jpg",
  behavior:"Bóng ma trang bị Gewehr 43 — tấn công tầm xa sát thương cao, NHẢY XA qua lại giữa các điểm cao (mái nhà, ngọn cây) khiến khó ngắm. Biến thể: Rocket Sniper (Panzerschreck) và Red Sniper (MP44 gắn ống ngắm).",
  strong:"Sát thương tầm xa cao; di chuyển vị trí linh hoạt (nhảy cả trên không); khó nhắm khi đang nhảy.",
  weak:"KHÔNG CÓ GIÁP. Lộ vị trí qua TIẾNG CƯỜI QUỶ DỊ, làn KHÓI XANH (hoặc đỏ) và TIA LASER ngắm. Có thể bị hạ bằng phát bắn tỉa đáp trả — kể cả LÚC ĐANG NHẢY TRÊN KHÔNG.",
  tip:"Đấu súng bắn tỉa — súng săn ống ngắm mạnh thắng thế. Bắn XUYÊN ỐNG NGẮM khi thấy tia laser chiếu về phía bạn (cũng là mastery Gewehr 43). Nấp vật cản giữa các phát.",
  extra:"Rocket Sniper: né rocket bắn tới (bắn nổ giữa không trung nếu kịp). Red Sniper: súng MP44 — bắn liên thanh thay vì đơn phát.",
  profile:{wDmg:3, wDps:1, wRof:.5, wMag:.5, idealRange:4.5, rangePenalty:.25,
    typeMult:{sniper:1.35, shotgun:.7, smg:.7, ar:1.0, pistol:.75, crossbow:1.15, heavy:1.0},
    over:{gewehr43:1.2, mosin:1.15, lee4:1.15, m1903:1.15, m1895:1.1, bigjoe:1.08},
    flat:{gewehr43:10, mosin:8, lee4:8, m1903:8}}
},
{
  id:"shadowdemon", name:"Shadow Demon", nameVi:"Ác quỷ bóng tối (Shadow Demon)", cat:"Đặc biệt",
  img:"images/z-shadowdemon.jpg",
  behavior:"Thực thể bóng tối hình sĩ quan Nazi — dịch chuyển KHẮP BẢN ĐỒ rất nhanh, thả SINH VẬT BÓNG TỐI săn đuổi không ngừng để KÉO/BẮT thành viên trong đội từ xa lại gần, tung đòn cận chiến cực mạnh.",
  strong:"Dịch chuyển nhanh; sinh vật bóng tối kéo người chơi khỏi vị trí an toàn; đòn melee cực mạnh; khó bị đánh khi ẩn mình.",
  weak:"Dễ bị lộ và tiêu diệt khi đối phó bằng VŨ KHÍ TẦM XA. Sinh vật bóng tối đuổi theo người chơi có thể bị BẮN XUA ĐUỔI tạm thời (tự biến mất khi Shadow Demon chết).",
  tip:"Khi nó hiện hình, dồn burst sát thương lớn nhất trong thời gian ngắn. Nỏ Big Joe (hất ngã) và shotgun mạnh rất tốt. Bắn giải cứu đồng đội bị sinh vật bóng tối kéo.",
  extra:"Sinh vật bóng tối KHÔNG thể bị tiêu diệt vĩnh viễn — chỉ xua đuổi được. Tập trung vào bản thể Shadow Demon.",
  profile:{wDmg:3, wDps:1.5, wRof:.8, wMag:.5, idealRange:2.5, rangePenalty:.2,
    typeMult:{sniper:1.1, shotgun:1.15, smg:.95, ar:1.0, pistol:.9, crossbow:1.1, heavy:1.1},
    over:{bigjoe:1.15, m30:1.1, mortar:1.05},
    flat:{bigjoe:10}}
},
{
  id:"spitter", name:"Spitter / Water Grunt", nameVi:"Zombie phun axit (Spitter)", cat:"Đặc biệt",
  img:"images/z-spitter.jpg",
  behavior:"Zombie ngâm nước phủ RÊU XANH, ngực phát sáng, tấn công tầm xa bằng AXIT độc. Biến thể Water Grunt dùng chung ngoại hình — zombie ngâm nước 'thường' nhưng cũng nguy hiểm.",
  strong:"Đòn tấn công tầm xa bằng axit gây sát thương; biến thể Water Grunt MIỄN NHIỆM SÁT THƯƠNG LỬA (Fire).",
  weak:"Biến thể ngâm nước YẾU TRƯỚC SÁT THƯƠNG ĐIỆN (Electricity). Có thể tiêu diệt nhanh bằng headshot. Yếu khi bị áp sát (axit tầm gần vẫn đau nhưng bị gián đoạn).",
  tip:"Dùng vũ khí/nguyên tố ĐIỆN (Gewehr 43, Trench Gun, PPSH, Wehrmacht P08, nỏ Electric Bolt, lựu điện). ĐỪNG dùng lửa — vô tác dụng với Water Grunt. Headshot từ xa là an toàn nhất.",
  extra:"Xuất hiện nhiều ở chương 'Deeper Than Hell' (DLC) — vùng nước ngầm. Đứng trên bờ bắn xuống là lợi thế.",
  profile:{wDmg:2.5, wDps:2, wRof:1, wMag:1, idealRange:3.2, rangePenalty:.22,
    typeMult:{sniper:1.15, shotgun:1.0, smg:1.0, ar:1.05, pistol:.9, crossbow:1.05, heavy:1.0},
    over:{gewehr43:1.2, trenchgun:1.18, ppsh:1.18, p08:1.18, bigjoe:1.15, crossbowpistol:1.15, blowtorch:.5, flaregun:.8},
    flat:{gewehr43:12, trenchgun:10, ppsh:10, p08:10, bigjoe:8}}
},
{
  id:"creeper", name:"Creeper", nameVi:"Bò sát đất (Creeper)", cat:"Đặc biệt",
  img:"images/z-creeper.jpg",
  behavior:"Zombie mất da bò bằng TỨ CHI, tốc độ CỰC NHANH, trọng tâm thấp sát mặt đất khiến rất khó ngắm. Luôn đi săn THEO BẦY, cực kỳ hung hãn.",
  strong:"Tốc độ cực cao; khó nhắm khi bò sát đất; số lượng đông; áp sát nhanh.",
  weak:"HOÀN TOÀN KHÔNG CÓ GIÁP. Yếu với lửa/điện diện rộng và shotgun quét ngang.",
  tip:"Shotgun và tiểu liên quét ngang là giải pháp số 1. Đạn lửa/điện diệt cả đàn. FG-42 cần giết Creeper để mở mod (15 con / 100 headshot!).",
  extra:"Xuất hiện dày ở Molten Nightmare. Takedown có thể dùng khi chúng bò ngang qua.",
  profile:{wDmg:1, wDps:3, wRof:3, wMag:2, idealRange:1.8, rangePenalty:.3,
    typeMult:{sniper:.75, shotgun:1.3, smg:1.2, ar:1.1, pistol:1.0, crossbow:.7, heavy:1.15},
    over:{blowtorch:1.25, m30:1.15, trenchgun:1.15, shotgunpistol:1.15, ppsh:1.1, fg42:1.08},
    flat:{m30:8, trenchgun:8, shotgunpistol:8}}
},
{
  id:"grenadier", name:"Grenadier", nameVi:"Zombie lựu đạn (Grenadier)", cat:"Đặc biệt",
  img:"images/z-grenadier.jpg",
  behavior:"Zombie trùm mũ cầm KHIÊN SẮT GAI (gắn bàn tay) che chắn, ném liên tục lựu đạn Frag hoặc Incendiary — số lượng GẦN NHƯ VÔ HẠN.",
  strong:"Khiên sắt bọc giáp che chắn gần như hoàn hảo phía trước; lựu đạn ném liên tục tầm xa; sát thương diện rộng.",
  weak:"Di chuyển CHẬM CHẠP, nặng nề. Có thói quen NGÓ ĐẦU RA KHỎI KHIÊN khi chuẩn bị ném lựu — lộ đầu để bắn hạ. Vũ khí CỦA CHÍNH NÓ cũng dùng được để chống lại nó.",
  tip:"Chờ khoảnh khắc nó NGÓ ĐẦU RA để headshot (súng bắn tỉa là số 1). Đạn nổ/điện diện rộng phá được thế phòng thủ. Ném lại lựu của nó nếu nhặt được. Di chuyển liên tục để né lựu.",
  extra:"Lựu Incendiary của nó gây cháy lan — nếu đứng trong vùng cháy thì lùi ngay.",
  profile:{wDmg:2.5, wDps:1.5, wRof:1, wMag:.8, idealRange:3.2, rangePenalty:.2,
    typeMult:{sniper:1.25, shotgun:.95, smg:.9, ar:1.05, pistol:.85, crossbow:1.1, heavy:1.1},
    over:{gewehr43:1.15, mosin:1.12, mortar:1.15, eggars:1.1},
    flat:{gewehr43:12, mosin:10, mortar:10}}
},
{
  id:"blindscreamer", name:"Blind Screamer", nameVi:"Screamer mù (Blind Screamer)", cat:"Đặc biệt",
  img:"images/z-blindscreamer.jpg",
  behavior:"Quái vật bị bịt mắt bằng KHUNG SẮT GAI, săn theo ÂM THANH. Lượng máu cao; khi phát hiện sẽ HÉT LÊN và lao tới gây sát thương cực lớn. KHÔNG CÓ ĐÒN TẤN CÔNG TẦM XA.",
  strong:"Máu cao; sát thương cận chiến cực lớn khi lao tới; phản ứng nhanh với tiếng động.",
  weak:"BỊ MÙ — có thể ĐI LÉN tránh gây tiếng động. KHÔNG có đòn tầm xa. ĐIỂM YẾU CHÍ MẠNG NẰM Ở SAU LƯNG (cụm phát sáng vàng trên lưng) — hạ lén từ phía sau bằng Takedown. CỰC KỴ địa hình có bục thấp phải TRÈO LÊN — nó mất rất nhiều thời gian leo trèo.",
  tip:"(1) HACK NÃO ĐỊA HÌNH: tìm khu vực có BỤC THẤP PHẢI TRÈO/VAULT — chạy ngang qua bục rồi nhảy xuống ngay trước mặt nó, Screamer mù sẽ phải lò mò TRÈO LÊN trong khi bạn đã sang bên kia — tranh thủ quay lại bắn nó trong lúc đang trèo. Lặp lại là thắng không tốn giọt máu. (2) Ưu tiên đánh ở địa hình CHÊNH LỆCH CAO ĐỘ có động tác trèo lên/xuống — đây là khắc chế trực tiếp của nó. (3) Nếu đánh thường: bắn ĐIỂM YẾU TRÊN LƯNG hoặc dồn burst trước khi nó vung tay.",
  extra:"KHẮC CHẾ TRỰC TIẾP: địa hình chênh lệch cao độ + động tác trèo lên/xuống (vault). Nó nghe tiếng động nên đừng chạy lung tung khi ở gần — chỉ chạy qua bục khi đã có kế hoạch 'lùa' nó theo.",
  profile:{wDmg:3, wDps:2, wRof:.8, wMag:.8, idealRange:2, rangePenalty:.22,
    typeMult:{sniper:.85, shotgun:1.2, smg:.95, ar:1.0, pistol:.85, crossbow:1.0, heavy:1.15},
    over:{m30:1.18, shotgunpistol:1.12, mortar:1.1, trenchgun:1.1},
    flat:{m30:10, shotgunpistol:8}}
},
{
  id:"shark", name:"Zombie Shark", nameVi:"Cá mập zombie (Shark)", cat:"Đặc biệt",
  img:"images/z-shark.jpg",
  behavior:"Cá mập zombie khổng lồ lao lên từ dưới nước — gây sát thương RẤT CAO và có thể TÁI SỬ DỤNG làm bẫy diệt bầy zombie (khi kích điện).",
  strong:"Sát thương cực cao; cú lao khổng lồ; có thể 'dùng' để húc cả zombie lẫn người chơi.",
  weak:"Chỉ hoạt động được trong MÔI TRƯỜNG NƯỚC. Có thể bị điều hướng tấn công zombie địch (kích điện gần bầy zombie). Yếu với sát thương dồn cao và đạn nổ.",
  tip:"Lùa nó vào ĐÁM ZOMBIE thay vì đánh trực diện — bật công tắc điện khi nó ở giữa bầy. Nếu phải đánh: dồn burst — shotgun/súng trường mạnh + đạn nổ.",
  extra:"CẢNH BÁO CO-OP: bẫy cá mập kích gần đồng đội sẽ tấn công cả đồng đội!",
  profile:{wDmg:3, wDps:2, wRof:.5, wMag:.5, idealRange:3, rangePenalty:.2,
    typeMult:{sniper:1.2, shotgun:.9, smg:.9, ar:1.05, pistol:.8, crossbow:1.15, heavy:1.15},
    over:{mortar:1.2, flaregun:1.15, mosin:1.1, bigjoe:1.1},
    flat:{mortar:26, flaregun:18, eggars:14, bigjoe:10}}
},
{
  id:"giant", name:"Armored Giant", nameVi:"Khổng lồ giáp nặng (Armored Giant)", cat:"Đặc biệt",
  img:"images/z-giant.jpg",
  behavior:"Người khổng lồ phủ gần như KÍN TOÀN THÂN bằng giáp sắt cực dày, gây sát thương cận chiến rất lớn. Di chuyển CHẬM như Grunt thường, không có đòn tầm xa.",
  strong:"Giáp sắt cực dày; sát thương melee khổng lồ; ĐI XUYÊN LỬA VÀ ĐIỆN MÀ KHÔNG BỊ CHOÁNG (miễn nhiễm stagger lửa/điện).",
  weak:"Di chuyển chậm, KHÔNG có đòn tầm xa. Dễ bị ĐÁNH KHỰNG (stagger) bằng hỏa lực. Yếu trước THUỐC NỔ (explosives) để phá giáp. Có thể hạ gục KHÔNG CẦN PHÁ GIÁP bằng Takedown. Một số mũ có KHE MẮT để bắn xuyên vào đầu.",
  tip:"Súng bắn tỉa sát thương cao + ĐẠN NỔ bóc giáp hiệu quả nhất. VỪA LÙI VỪA BẮN. Nhắm khe mắt mũ khi có cơ hội. Takedown khi nó khựng lại.",
  extra:"LỬA và ĐIỆN không làm nó khựng — đừng phí mod nguyên tố gây choáng.",
  profile:{wDmg:3, wDps:2, wRof:.5, wMag:1, idealRange:3, rangePenalty:.2,
    typeMult:{sniper:1.2, shotgun:1.05, smg:.85, ar:1.0, pistol:.8, crossbow:1.1, heavy:1.15},
    over:{mortar:1.2, eggars:1.15, mosin:1.1, lee4:1.1, blowtorch:.55},
    flat:{mortar:18, eggars:14, mosin:8, lee4:8}}
},
{
  id:"halftrack", name:"Zombie Half-Track", nameVi:"Xe bán xích zombie (Half-Track)", cat:"Xe & Boss",
  img:"images/z-halftrack.jpg",
  behavior:"Xe thiết giáp bán xích bọc THỊT/NỘI TẠNG SỐNG — giáp cực dày, di chuyển liên tục, trang bị pháo tự động KwK 30 hỏa lực mạnh và THẢ LÍNH ZOMBIE xuống chiến trường. Hiệu quả nhất ở tầm trung.",
  strong:"Giáp cực dày; di chuyển liên tục khó nhắm; pháo KwK 30 mạnh; thả thêm quân.",
  weak:"Chỉ hiệu quả ở TẦM TRUNG. Có ĐIỂM YẾU SINH HỌC BÊN TRONG: dùng vũ khí hạng nặng hoặc đạn nổ PHÁ GIÁP HÔNG rồi bắn vỡ 1 TRÁI TIM = nổ tung. Nếu xe đứng yên, áp sát vào HÔNG XE sẽ tránh được góc bắn.",
  tip:"Mortar Shotgun / Bomb Lance / đạn nổ phá giáp hông → nhắm TRÁI TIM bên trong. Áp sát hông xe khi nó dừng. Vừa di chuyển vừa bắn.",
  extra:"CẢNH BÁO CO-OP: vụ nổ khi phá hủy xe có thể GIẾT NGAY người chơi đứng quá gần!",
  profile:{wDmg:3, wDps:2, wRof:.5, wMag:1, idealRange:3.5, rangePenalty:.2,
    typeMult:{sniper:1.15, shotgun:.8, smg:.8, ar:1.05, pistol:.7, crossbow:1.1, heavy:1.3},
    over:{mortar:1.2, eggars:1.15, flaregun:1.1, mosin:1.05},
    flat:{mortar:22, eggars:16, flaregun:12, bigjoe:8}}
},
{
  id:"tank", name:"Zombie Tank", nameVi:"Xe tăng zombie (Panzer III)", cat:"Xe & Boss",
  img:"images/z-tank.jpg",
  behavior:"Xe tăng Panzer III kết hợp xác thịt và TRÁI TIM ĐẬP bên sườn — giáp cực dày, 4 súng máy MG42 + pháo chính KwK 38 bắn ĐẦU LƯỚI LỬA (mất nửa bình máu nếu trúng trực diện). Di chuyển chậm, hiệu quả ở tầm trung.",
  strong:"Giáp Panzer III cực dày; 4× MG42 hỏa lực áp đảo; pháo đầu lâu lửa sát thương khổng lồ; phải phá CẢ 2 TRÁI TIM hai bên sườn mới tiêu diệt được.",
  weak:"Di chuyển CHẬM; chỉ hiệu quả tầm trung. 2 TRÁI TIM sau lớp giáp sườn (dùng đạn nổ/vũ khí nặng phá giáp). 4 ụ MG42 CÓ THỂ BỊ BẮN HỎNG. Tháp pháo xoay CHẬM — áp sát sườn là nó không bắn tới. ĐẦU LƯỚI LỬA có thể bị BẮN NỔ GIỮA KHÔNG TRUNG.",
  tip:"Đạn nổ (Mortar, Bomb Lance) phá giáp sườn → nhắm 2 trái tim. Bắn hỏng từng ụ MG42 trước. Né rocket đầu lâu — hoặc bắn nổ giữa không trung. Áp sát hông (blind spot của tháp pháo).",
  extra:"Phá 1 tim chưa đủ — phải vỡ CẢ HAI (mỗi bên sườn một trái).",
  profile:{wDmg:3, wDps:2, wRof:.5, wMag:1, idealRange:3.8, rangePenalty:.2,
    typeMult:{sniper:1.15, shotgun:.75, smg:.7, ar:1.0, pistol:.65, crossbow:1.1, heavy:1.35},
    over:{mortar:1.3, eggars:1.25, flaregun:1.2, mosin:1.1},
    flat:{mortar:32, eggars:26, flaregun:22, bigjoe:10, mosin:8}}
},
{
  id:"hellmachine", name:"Hell Machine", nameVi:"Pháo đài địa ngục (Hell Machine)", cat:"Xe & Boss",
  img:"images/z-hellmachine.jpg",
  behavior:"Pháo đài bánh xích khổng lồ bọc thịt của Hitler — trang bị 15 HỆ THỐNG VŨ KHÍ: súng máy, pháo bắn đầu lâu nổ, súng cối bắn đạn chứa SUICIDER, cổng dịch chuyển và dàn tên lửa hủy diệt UBERWAFFE.",
  strong:"15 hệ thống vũ khí hỏa lực áp đảo; giáp khổng lồ; súng cối thả Suicider từ trên trời.",
  weak:"Bắn phá các ĐÈN PHA (spotlights) sẽ giúp quân Kháng chiến thả tiếp tế SÚNG MÁY THẦN THÁNH (Divine MGs). 15 Ụ VŨ KHÍ là điểm yếu quyết định — PHÁ HẾT TOÀN BỘ VŨ KHÍ BÊN NGOÀI = cả pháo đài NỔ TUNG. Đạn cối chứa Suicider có thể bị BẮN HẠ trước khi phát nổ.",
  tip:"Ưu tiên: (1) bắn đèn pha gọi Divine MG; (2) bắn hạ đạn cối Suicider trên không; (3) lần lượt phá từng ụ vũ khí. Đạn nổ + súng bắn tỉa cho từng mục tiêu nhỏ.",
  extra:"Đây là 'trùm xe' lớn nhất game — chiến trường nhiều giai đoạn, hãy di chuyển liên tục.",
  profile:{wDmg:3, wDps:2, wRof:.5, wMag:1, idealRange:3.6, rangePenalty:.18,
    typeMult:{sniper:1.15, shotgun:.75, smg:.7, ar:1.0, pistol:.65, crossbow:1.1, heavy:1.35},
    over:{mortar:1.35, eggars:1.3, flaregun:1.25, mosin:1.12},
    flat:{mortar:36, eggars:30, flaregun:26, mosin:12, bigjoe:10}}
},
{
  id:"hitler", name:"Adolf Hitler (Zombie Hitler)", nameVi:"Hitler — Trùm cuối", cat:"Xe & Boss",
  img:"images/z-hitler.jpg",
  behavior:"Trùm cuối — được hồi sinh bằng nghi lễ, thông thạo MA THUẬT HẮC ÁM, điều khiển cả đạo quân xác sống và tạo ra VÔ SỐ BẢN SAO Hitler Zombie. Xuất hiện nhiều giai đoạn (ban công Pháo đài, quả cầu ma thuật...).",
  strong:"Ma thuật hắc ám; quân đoàn bản sao; nhiều giai đoạn; sát thương đa dạng (cận chiến + ma thuật).",
  weak:"Tính khí NÓNG NẢY và CHỦ QUAN. Sau khi tiêu diệt HẾT CÁC BẢN SAO, hắn sẽ SUY YẾU và bị hạ gục vĩnh viễn bởi THÁNH VẬT AGARTHA RELIC (đâm xuyên tim phá hủy hoàn toàn cơ thể).",
  tip:"Giai đoạn bản sao: dùng SMG/shotgun quét sạch Hitler Zombies. Khi hắn suy yếu: làm theo QTE/động cơ cốt truyện — đâm Agartha Relic. Loadout cân bằng: súng bắn tỉa mạnh + tiểu liên duy trì DPS.",
  extra:"Các mốc trận đấu: 05:18 chân dung lửa → ban công Pháo đài → Hell Machine → quả cầu bản sao → Agartha Relic.",
  profile:{wDmg:2.5, wDps:2.5, wRof:1, wMag:1, idealRange:3, rangePenalty:.18,
    typeMult:{sniper:1.2, shotgun:1.0, smg:1.05, ar:1.1, pistol:.9, crossbow:1.0, heavy:1.1},
    over:{mosin:1.1, mp44:1.05, greasegun:1.05},
    flat:{mortar:12, mosin:8}}
}
];

/* ===== ENGINE XẾP HẠNG SÚNG ĐỐI ĐẦU ===== */
const RANGE_VAL = {"Rất ngắn":.5, "Cận chiến":1, "Ngắn–Trung":1.8, "Ngắn":1.5, "Trung bình":2.5,
  "Trung–Xa":3.5, "Xa":4, "Rất xa":5, "Trung bình (khi ngắm: cao)":2.8, "Cone lửa":1};
const ROF_VAL = {"Rất thấp":1, "Thấp":2, "Trung bình":3, "Cao":4, "Rất cao":5, "Liên tục (phun lửa)":5};

function zombieScore(w, z){
  const p = z.profile;
  const magNum = parseInt(w.mag) || 6;
  const rof = ROF_VAL[w.rof] ?? 3;
  const range = RANGE_VAL[w.range] ?? 2.5;
  const W = p.wDmg + p.wDps + p.wRof + p.wMag;
  const base = (p.wDmg*w.dmg + p.wDps*w.dps + p.wRof*(rof*20) + p.wMag*Math.min(magNum/30,1)*100) / W;
  const rangeFit = Math.max(.55, 1 - Math.abs(range - p.idealRange) * (p.rangePenalty || .2));
  const tm = (p.typeMult && p.typeMult[w.type]) || 1;
  const ov = (p.over && p.over[w.id]) || 1;
  const fl = (p.flat && p.flat[w.id]) || 0;
  return Math.round(Math.min(100, base * rangeFit * tm * ov * 1.18 + fl));
}

function zombieRanking(z){
  const arr = WEAPONS.map(w => ({w, s: zombieScore(w, z)}));
  arr.sort((a,b)=>b.s-a.s);
  const n = arr.length;
  arr.forEach((e,i)=>{
    const pct = i/n;
    e.tier = pct < .12 ? "S" : pct < .32 ? "A" : pct < .58 ? "B" : pct < .82 ? "C" : "D";
    e.rank = i+1;
  });
  return arr;
}
