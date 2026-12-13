/* ============================================================
   CÂY NÂNG CẤP TỪNG MOD — TẤT CẢ VŨ KHÍ (dịch từ NamuWiki
   — dữ liệu văn bản trong game, Korean official text)
   Cấu trúc mỗi nhánh: 4 mod — mod 3 & 4 là LỰA CHỌN CẤP 3 (chọn 1).
   u = điều kiện mở khóa mod.
   ============================================================ */

const KIT = "🧰 Upgrade Kit";
const KIT2 = "🧰 Upgrade Kit • ⭐Rank 10";
const KIT3 = "🧰 Upgrade Kit • ⭐Rank 20 — CHỌN 1/2";
const DLCU = "⚡ Thử thách riêng của súng";

const TREES = {
gewehr43: { note:"Game gốc — tốn Upgrade Kit. Mở khóa theo Rank 10 / Rank 20.", branches:[
  {name:"Thùng điện (Electrified Barrel)", mods:[
    {m:"Electric Mod I", d:"Van tích điện theo thời gian. Khi đầy, phát bắn kế tiếp gây GIẬT ĐIỆN.", u:KIT},
    {m:"Electric Mod II", d:"Mở rộng mod: các hồ điện tạo ra từ zombie trúng đạn.", u:KIT2},
    {m:"Damage Mod", d:"Tăng nhẹ sát thương.", u:KIT3},
    {m:"Electric Mod III", d:"Thêm van: tăng số hồ điện giữa các zombie.", u:KIT3}]},
  {name:"Băng đạn (Magazine)", mods:[
    {m:"Extended Mag I", d:"Băng lớn 15 viên.", u:KIT},
    {m:"Extended Mag II", d:"Băng 20 viên.", u:KIT2},
    {m:"Extended Mag III", d:"Băng 30 viên.", u:KIT3},
    {m:"Full Auto", d:"Chế độ bắn tự động hoàn toàn.", u:KIT3}]},
  {name:"Ống ngắm (Scope)", mods:[
    {m:"Scope I", d:"Phóng đại tối đa x4.", u:KIT},
    {m:"Scope II", d:"Phóng đại tối đa x8.", u:KIT2},
    {m:"Vampyr Scope", d:"Mỗi phát CHÍ MẠNG hồi máu.", u:KIT3},
    {m:"Electric Bayonet", d:"Khi tích đủ điện, đòn melee kế tiếp gây giật điện.", u:KIT3}]}
]},
m1garand: { note:"Game gốc — tốn Upgrade Kit. Mở khóa theo Rank 10 / Rank 20.", branches:[
  {name:"Thùng lửa (Flame Barrel)", mods:[
    {m:"Incendiary Mod I", d:"Thùng nóng dần theo thời gian. Khi nóng đỏ, phát bắn kế tiếp là ĐẠN LỬA.", u:KIT},
    {m:"Incendiary Mod II", d:"Tăng nhẹ bán kính nổ lửa.", u:KIT2},
    {m:"Recoil Grip", d:"Giảm giật (băng dính thêm trên súng).", u:KIT3},
    {m:"Incendiary Mod III", d:"Tăng mạnh bán kính nổ lửa.", u:KIT3}]},
  {name:"Kẹp đạn (Clip)", mods:[
    {m:"Clip Mod I", d:"Kẹp đạn 10 viên.", u:KIT},
    {m:"Clip Mod II", d:"Kẹp 12 viên.", u:KIT2},
    {m:"Clip Mod III", d:"Kẹp 16 viên.", u:KIT3},
    {m:"Reload Anytime", d:"Nạp đạn bất kỳ lúc nào, không cần bắn hết kẹp (đặc trưng M1 Garand).", u:KIT3}]},
  {name:"Ống ngắm (Scope)", mods:[
    {m:"Scope I", d:"Phóng đại tối đa x6.", u:KIT},
    {m:"Scope II", d:"Phóng đại tối đa x10.", u:KIT2},
    {m:"Vampyr Scope", d:"Mỗi phát chí mạng hồi máu.", u:KIT3},
    {m:"Flame Bayonet", d:"Khi tích đủ nhiệt, melee kế tiếp ĐỐT CHÁY địch.", u:KIT3}]}
]},
mosin: { note:"Game gốc — tốn Upgrade Kit. Mở khóa theo Rank 10 / Rank 20.", branches:[
  {name:"Đạn nổ (Explosive Rounds)", mods:[
    {m:"Explosive Mod I", d:"Tích điện theo thời gian. Khi đầy, phát bắn kế tiếp là ĐẠN NỔ.", u:KIT},
    {m:"Explosive Mod II", d:"Tăng bán kính nổ.", u:KIT2},
    {m:"Explosive Mod III", d:"Tăng mạnh bán kính nổ.", u:KIT3},
    {m:"Damage Mod", d:"Tăng nhẹ sát thương.", u:KIT3}]},
  {name:"Bolt Mod (Băng đạn)", mods:[
    {m:"Bolt Mod I", d:"Giảm nhẹ thời gian nạp đạn (thay bolt).", u:KIT},
    {m:"Bolt Mod II", d:"Giảm vừa thời gian nạp.", u:KIT2},
    {m:"Bolt Mod III", d:"Giảm mạnh thời gian nạp.", u:KIT3},
    {m:"Bolt Mod IV", d:"Giảm RẤT MẠNH thời gian nạp đạn.", u:KIT3}]},
  {name:"Ống ngắm (Scope)", mods:[
    {m:"Scope I", d:"Phóng đại tối đa x8.", u:KIT},
    {m:"Scope II", d:"Phóng đại tối đa x12.", u:KIT2},
    {m:"Vampyr Scope", d:"Mỗi phát chí mạng hồi máu.", u:KIT3},
    {m:"Heavy Bayonet", d:"Tăng sát thương melee + tỉ lệ HẤT NGÃ địch.", u:KIT3}]}
]},
bigjoe: { note:"DLC — mỗi mod mở bằng THỬ THÁCH riêng (hiện tại bàn nâng cấp trong game).", branches:[
  {name:"Mũi tên (Bolt)", mods:[
    {m:"Incendiary Bolt", d:"Tăng tỉ lệ mũi tên kế tiếp là mũi tên LỬA.", u:DLCU},
    {m:"Electric Bolt", d:"Tăng tỉ lệ mũi tên ĐIỆN.", u:DLCU},
    {m:"Divine Bolt", d:"Tăng tỉ lệ mũi tên THẦN THÁNH.", u:DLCU},
    {m:"Serrated Bayonet", d:"Tăng sát thương melee + tỉ lệ cụt chi.", u:DLCU}]},
  {name:"Băng nỏ (Magazine)", mods:[
    {m:"Extended Mag I", d:"Tăng nhẹ sức chứa mũi tên.", u:DLCU},
    {m:"Extended Mag II", d:"Tăng vừa sức chứa.", u:DLCU},
    {m:"Extended Mag III", d:"Tăng mạnh sức chứa.", u:DLCU},
    {m:"Crank Handle", d:"Tay quay cao cấp: tăng tốc nạp nỏ.", u:DLCU}]},
  {name:"Ống ngắm (Scope)", mods:[
    {m:"Scope I", d:"Phóng đại tối đa x4.", u:DLCU},
    {m:"Scope II", d:"Phóng đại tối đa x8.", u:DLCU},
    {m:"Explosive Bolt", d:"Tăng tỉ lệ mũi tên NỔ.", u:DLCU},
    {m:"Triple Shot Bolt", d:"Mũi tên tách làm 3 khi bay — phủ rộng hơn.", u:DLCU}]}
]},
lee4: { note:"DLC — mỗi mod mở bằng THỬ THÁCH riêng (mini-mission trong game).", branches:[
  {name:"Sát thương (Damage)", mods:[
    {m:"Damage Mod I", d:"Tăng nhẹ sát thương.", u:DLCU},
    {m:"Damage Mod II", d:"Tăng vừa sát thương + TĂNG XUYÊN ZOMBIE.", u:DLCU},
    {m:"Damage Mod III", d:"Tăng mạnh sát thương.", u:DLCU},
    {m:"Super Headshot Rounds", d:"Đạn đặc biệt: PHÁ GIÁP, cụt chi, hủy não — nhưng gần như KHÔNG gây sát thương nếu không trúng đầu!", u:DLCU}]},
  {name:"Băng đạn (Magazine)", mods:[
    {m:"Reload Speed I", d:"Tăng nhẹ tốc độ nạp.", u:DLCU},
    {m:"Reload Speed II", d:"Tăng vừa tốc độ nạp.", u:DLCU},
    {m:"Extended Mag", d:"Băng 10 viên — nạp gấp đôi trong nửa thời gian.", u:DLCU},
    {m:"Serrated Bayonet", d:"Tăng sát thương melee + tỉ lệ cụt chi.", u:DLCU}]},
  {name:"Ống ngắm (Scope)", mods:[
    {m:"Scope I", d:"Phóng đại tối đa x4.", u:DLCU},
    {m:"Scope II", d:"Phóng đại tối đa x8.", u:DLCU},
    {m:"Scope III", d:"Phóng đại tối đa x12.", u:DLCU},
    {m:"Recoil Grip", d:"Ổn định hơn: giảm giật khi bắn hông, tăng chính xác.", u:DLCU}]}
]},
svt: { note:"DLC — mỗi mod mở bằng THỬ THÁCH riêng (mini-mission trong game).", branches:[
  {name:"Sát thương (Damage)", mods:[
    {m:"Damage Mod I", d:"Tăng nhẹ sát thương.", u:DLCU},
    {m:"Damage Mod II", d:"Tăng vừa sát thương + tăng xuyên zombie.", u:DLCU},
    {m:"Damage Mod III", d:"Tăng mạnh sát thương.", u:DLCU},
    {m:"Super Headshot Rounds", d:"Đạn phá giáp + cụt chi + hủy não — chỉ có tác dụng khi TRÚNG ĐẦU.", u:DLCU}]},
  {name:"Băng đạn (Magazine)", mods:[
    {m:"Extended Mag I", d:"Tăng nhẹ sức chứa băng.", u:DLCU},
    {m:"Extended Mag II", d:"Tăng vừa sức chứa băng.", u:DLCU},
    {m:"Extended Mag III", d:"Tăng mạnh sức chứa băng.", u:DLCU},
    {m:"Full Auto", d:"Chế độ bắn tự động hoàn toàn.", u:DLCU}]},
  {name:"Độ chính xác (Accuracy)", mods:[
    {m:"Recoil Grip I", d:"Tăng nhẹ chính xác, giảm giật.", u:DLCU},
    {m:"Recoil Grip II", d:"Tăng vừa chính xác, giảm giật.", u:DLCU},
    {m:"Recoil Grip III", d:"Tăng mạnh chính xác, giảm giật.", u:DLCU},
    {m:"Serrated Bayonet", d:"Tăng sát thương melee + tỉ lệ cụt chi.", u:DLCU}]}
]},
m1895: { note:"DLC — mỗi mod mở bằng THỬ THÁCH riêng (mini-mission trong game).", branches:[
  {name:"Thùng lửa (Flame Barrel)", mods:[
    {m:"Incendiary Mod I", d:"Thùng nóng dần — phát bắn kế tiếp gây cháy.", u:DLCU},
    {m:"Incendiary Mod II", d:"Tăng nhẹ bán kính nổ lửa.", u:DLCU},
    {m:"Incendiary Mod III", d:"Tăng thêm bán kính nổ lửa.", u:DLCU},
    {m:"Damage Mod", d:"Tăng nhẹ sát thương.", u:DLCU}]},
  {name:"Băng đạn (Magazine)", mods:[
    {m:"Extended Mag I", d:"Băng 6 viên.", u:DLCU},
    {m:"Extended Mag II", d:"Băng 7 viên.", u:DLCU},
    {m:"Extended Mag III", d:"Băng 10 viên.", u:DLCU},
    {m:"Rapid Fire Grip", d:"Grip cải tiến: tăng tốc độ bắn.", u:DLCU}]},
  {name:"Ống ngắm (Scope)", mods:[
    {m:"Scope I", d:"Phóng đại tối đa x8.", u:DLCU},
    {m:"Scope II", d:"Phóng đại tối đa x12.", u:DLCU},
    {m:"Ammo Attachment Mod", d:"Quấn thêm băng: vũ khí nguyên tố cầm tay bắn được nhiều hơn.", u:DLCU},
    {m:"Flame Bayonet", d:"Khi tích đủ nhiệt, melee gây cháy.", u:DLCU}]}
]},
m1carbine: { note:"DLC — mỗi mod mở bằng THỬ THÁCH riêng (mini-mission trong game).", branches:[
  {name:"Thùng thần thánh (Divine Barrel)", mods:[
    {m:"Divine Mod I", d:"Lọ tích dần — khi phát sáng, các phát bắn kế tiếp gây GẤP ĐÔI sát thương.", u:DLCU},
    {m:"Divine Mod II", d:"Tăng nhẹ số phát thần thánh khi tích đủ.", u:DLCU},
    {m:"Divine Mod III", d:"Tăng mạnh số phát thần thánh.", u:DLCU},
    {m:"Burst Part", d:"Bắn NHANH 3 LIÊN PHÁT mỗi lần bóp cò.", u:DLCU}]},
  {name:"Băng đạn (Magazine)", mods:[
    {m:"Extended Mag I", d:"Tăng nhẹ sức chứa băng.", u:DLCU},
    {m:"Extended Mag II", d:"Tăng vừa sức chứa băng.", u:DLCU},
    {m:"Extended Mag III", d:"Tăng mạnh sức chứa băng.", u:DLCU},
    {m:"Damage Mod", d:"Tăng nhẹ sát thương.", u:DLCU}]},
  {name:"Ống ngắm (Scope)", mods:[
    {m:"Scope I", d:"Phóng đại tối đa x6.", u:DLCU},
    {m:"Scope II", d:"Phóng đại tối đa x10.", u:DLCU},
    {m:"Vampyr Scope", d:"Mỗi phát chí mạng hồi máu.", u:DLCU},
    {m:"Serrated Bayonet", d:"Tăng sát thương melee + tỉ lệ cụt chi.", u:DLCU}]}
]},
m1903: { note:"DLC — mỗi mod mở bằng THỬ THÁCH riêng (mini-mission trong game).", branches:[
  {name:"Sát thương (Damage)", mods:[
    {m:"Damage Mod I", d:"Tăng nhẹ sát thương.", u:DLCU},
    {m:"Damage Mod II", d:"Tăng vừa sát thương.", u:DLCU},
    {m:"Damage Mod III", d:"Tăng mạnh sát thương.", u:DLCU},
    {m:"Super Headshot Rounds", d:"Đạn phá giáp + cụt chi + hủy não — chỉ hiệu quả khi TRÚNG ĐẦU.", u:DLCU}]},
  {name:"Băng đạn (Bolt Mod)", mods:[
    {m:"Bolt Mod I", d:"Giảm nhẹ thời gian nạp.", u:DLCU},
    {m:"Bolt Mod II", d:"Giảm vừa thời gian nạp.", u:DLCU},
    {m:"Bolt Mod III", d:"Giảm mạnh thời gian nạp.", u:DLCU},
    {m:"Serrated Bayonet", d:"Tăng sát thương melee + tỉ lệ cụt chi.", u:DLCU}]},
  {name:"Ống ngắm (Scope)", mods:[
    {m:"Scope I", d:"Phóng đại tối đa x4.", u:DLCU},
    {m:"Scope II", d:"Phóng đại tối đa x8.", u:DLCU},
    {m:"Scope III", d:"Phóng đại tối đa x12.", u:DLCU},
    {m:"Recoil Grip", d:"Giảm giật khi bắn hông, tăng chính xác.", u:DLCU}]}
]},
mp44: { note:"Game gốc — tốn Upgrade Kit. Mở khóa theo Rank 10 / Rank 20.", branches:[
  {name:"Đạn nổ (Explosive Rounds)", mods:[
    {m:"Explosive Mod I", d:"Tích điện — khi đầy, phát bắn kế tiếp gây NỔ.", u:KIT},
    {m:"Explosive Mod II", d:"Tăng bán kính nổ.", u:KIT2},
    {m:"Semi-Auto Mod", d:"Chế độ bán tự động: TĂNG TỈ LỆ CHÍ MẠNG.", u:KIT3},
    {m:"Explosive Mod III", d:"Tăng mạnh bán kính nổ.", u:KIT3}]},
  {name:"Sát thương (Damage)", mods:[
    {m:"Damage Mod I", d:"Tăng nhẹ sát thương.", u:KIT},
    {m:"Damage Mod II", d:"Tăng vừa sát thương.", u:KIT2},
    {m:"Extended Mag", d:"Băng 45 viên.", u:KIT3},
    {m:"Heavy Bayonet", d:"Tăng sát thương melee + hất ngã địch.", u:KIT3}]},
  {name:"Độ chính xác (Accuracy)", mods:[
    {m:"Grip I", d:"Tăng nhẹ chính xác, giảm giật.", u:KIT},
    {m:"Grip II", d:"Tăng vừa chính xác, giảm giật.", u:KIT2},
    {m:"Scope", d:"Gắn ống ngắm — bắn tỉa chính xác.", u:KIT3},
    {m:"Vampyr Scope", d:"Mỗi phát chí mạng hồi máu.", u:KIT3}]}
]},
m30: { note:"Game gốc — tốn Upgrade Kit. Mở khóa theo Rank 10 / Rank 20.", branches:[
  {name:"Thùng lửa (Flame Barrel)", mods:[
    {m:"Incendiary Mod I", d:"Thùng nóng dần — phát bắn kế tiếp gây cháy.", u:KIT},
    {m:"Incendiary Mod II", d:"Tăng nhẹ bán kính nổ lửa.", u:KIT2},
    {m:"Sawn Off", d:"CẮT NGẮN NÒNG: giảm giật, tăng spread, TĂNG TỐC NẠP.", u:KIT3},
    {m:"Incendiary Mod III", d:"Tăng mạnh bán kính nổ lửa.", u:KIT3}]},
  {name:"Tầm bắn (Range)", mods:[
    {m:"Gun Sight I", d:"Tăng nhẹ tầm bắn.", u:KIT},
    {m:"Gun Sight II", d:"Tăng vừa tầm bắn.", u:KIT2},
    {m:"Trigger Mod", d:"MỘT LẦN BÓP CÒ BẮN CẢ 3 NÒNG.", u:KIT3},
    {m:"Flame Bayonet", d:"Khi tích đủ nhiệt, melee gây cháy.", u:KIT3}]},
  {name:"Sát thương (Damage)", mods:[
    {m:"Damage Mod I", d:"Tăng nhẹ số đạn bi mỗi vỏ.", u:KIT},
    {m:"Damage Mod II", d:"Tăng vừa số đạn bi.", u:KIT2},
    {m:"Damage Mod III", d:"Tăng mạnh số đạn bi.", u:KIT3},
    {m:"Slug Rounds", d:"Thay đạn bi bằng 1 viên SLUG mạnh: tăng chính xác, tầm xa, cụt chi.", u:KIT3}]}
]},
thompson: { note:"Game gốc — tốn Upgrade Kit. Mở khóa theo Rank 10 / Rank 20.", branches:[
  {name:"Thùng thần thánh (Divine Barrel)", mods:[
    {m:"Divine Mod I", d:"Lọ tích dần — khi phát sáng, phát bắn kế tiếp gây GẤP ĐÔI sát thương.", u:KIT},
    {m:"Divine Mod II", d:"Tăng nhẹ số phát thần thánh khi tích đủ.", u:KIT2},
    {m:"Rapid Fire Bolt", d:"Tăng MẠNH tốc độ bắn.", u:KIT3},
    {m:"Divine Mod III", d:"Tăng mạnh số phát thần thánh.", u:KIT3}]},
  {name:"Băng đạn (Magazine)", mods:[
    {m:"Extended Mag I", d:"Băng 30 viên.", u:KIT},
    {m:"Extended Mag II", d:"Băng 40 viên.", u:KIT2},
    {m:"Drum Magazine", d:"BĂNG TRỐNG 60 VIÊN.", u:KIT3},
    {m:"Serrated Bayonet", d:"Tăng sát thương melee + tỉ lệ cụt chi.", u:KIT3}]},
  {name:"Sát thương (Damage)", mods:[
    {m:"Damage Mod I", d:"Tăng nhẹ sát thương.", u:KIT},
    {m:"Damage Mod II", d:"Tăng vừa sát thương.", u:KIT2},
    {m:"Grip", d:"Tăng chính xác, giảm giật.", u:KIT3},
    {m:"Ammo Attachment Mod", d:"Tăng dung lượng vũ khí nguyên tố cầm tay.", u:KIT3}]}
]},
trenchgun: { note:"Game gốc — tốn Upgrade Kit. Mở khóa theo Rank 10 / Rank 20.", branches:[
  {name:"Thùng điện (Electrified Barrel)", mods:[
    {m:"Electric Mod I", d:"Van tích điện — khi đầy, phát bắn kế tiếp gây GIẬT ĐIỆN.", u:KIT},
    {m:"Electric Mod II", d:"Tăng sát thương.", u:KIT2},
    {m:"Electric Mod III", d:"HỒ ĐIỆN LAN sang zombie xung quanh.", u:KIT3},
    {m:"Speed Grip", d:"Grip cải tiến: TĂNG TỐC ĐỘ BẮN.", u:KIT3}]},
  {name:"Băng đạn (Cartridge Rail)", mods:[
    {m:"Cartridge Rail I", d:"Nạp 6 vỏ.", u:KIT},
    {m:"Cartridge Rail II", d:"Nạp 7 vỏ.", u:KIT2},
    {m:"Cartridge Rail III", d:"Nạp 8 vỏ + tăng tốc nạp.", u:KIT3},
    {m:"Electric Bayonet", d:"Khi tích đủ điện, melee gây giật điện.", u:KIT3}]},
  {name:"Sát thương (Damage)", mods:[
    {m:"Damage Mod I", d:"Tăng nhẹ số đạn bi.", u:KIT},
    {m:"Damage Mod II", d:"Tăng vừa số đạn bi.", u:KIT2},
    {m:"Damage Mod III", d:"Tăng mạnh số đạn bi.", u:KIT3},
    {m:"Slug Rounds", d:"Đạn slug: chính xác, tầm xa, cụt chi.", u:KIT3}]}
]},
mortar: { note:"DLC — mỗi mod mở bằng THỬ THÁCH riêng. Ví dụ cộng đồng ghi nhận: các chuỗi '80 triple kill' được xem là khó nhất.", branches:[
  {name:"Độ chính xác (Accuracy)", mods:[
    {m:"Gun Sight I", d:"Tăng nhẹ tầm bắn.", u:DLCU},
    {m:"Gun Sight II", d:"Tăng vừa tầm bắn.", u:DLCU},
    {m:"Heavy Bayonet", d:"Tăng sát thương melee + hất ngã.", u:DLCU},
    {m:"Incendiary Pellets", d:"Tăng tỉ lệ đạn bi LỬA trong phát bắn.", u:DLCU}]},
  {name:"Đạn nổ (Ammo Damage)", mods:[
    {m:"Ammo Damage I", d:"Nổ ra thêm MŨI TÊN NỔ phụ.", u:DLCU},
    {m:"Ammo Damage II", d:"Tăng số mũi tên nổ phụ.", u:DLCU},
    {m:"Ammo Damage III", d:"Tăng RẤT NHIỀU mũi tên nổ phụ.", u:DLCU},
    {m:"Short Fuse", d:"Đạn bi nổ NGAY KHI CHẠM — sức phá hủy kinh hoàng.", u:DLCU}]},
  {name:"Tốc độ nạp (Reload Speed)", mods:[
    {m:"Reload Speed I", d:"Tăng nhẹ tốc độ nạp.", u:DLCU},
    {m:"Reload Speed II", d:"Tăng vừa tốc độ nạp.", u:DLCU},
    {m:"Reload Speed III", d:"Tăng mạnh tốc độ nạp.", u:DLCU},
    {m:"Electric Pellets", d:"Tăng tỉ lệ đạn bi ĐIỆN trong phát bắn.", u:DLCU}]}
]},
eggars: { note:"DLC — mỗi mod mở bằng THỬ THÁCH riêng (mini-mission trong game).", branches:[
  {name:"Sát thương (Damage)", mods:[
    {m:"Damage Mod I", d:"Tăng nhẹ sát thương.", u:DLCU},
    {m:"Damage Mod II", d:"Tăng vừa sát thương.", u:DLCU},
    {m:"Damage Mod III", d:"Tăng mạnh sát thương.", u:DLCU},
    {m:"Cluster Bomb", d:"MŨI TÊN MANG BOM CHÙM — không chỉ ghim mà xé toang nội tạng địch.", u:DLCU}]},
  {name:"Tốc độ bắn (Rate of Fire)", mods:[
    {m:"RoF Mod I", d:"Tăng nhẹ tốc độ bắn.", u:DLCU},
    {m:"RoF Mod II", d:"Tăng vừa tốc độ bắn.", u:DLCU},
    {m:"RoF Mod III", d:"Tăng mạnh tốc độ bắn.", u:DLCU},
    {m:"Trigger Upgrade", d:"Cò cải tiến: tăng tốc bắn + TĂNG TẦM phóng lao.", u:DLCU}]},
  {name:"Độ chính xác (Accuracy)", mods:[
    {m:"Recoil Grip I", d:"Giảm nhẹ giật.", u:DLCU},
    {m:"Recoil Grip II", d:"Giảm vừa giật.", u:DLCU},
    {m:"Recoil Grip III", d:"Giảm mạnh giật.", u:DLCU},
    {m:"Gun Sight", d:"Tăng mạnh độ chính xác khi bắn.", u:DLCU}]}
]},
fg42: { note:"DLC — mỗi mod mở bằng THỬ THÁCH riêng. CỘNG ĐỒNG GHI NHẬN: nâng băng 10→15 viên = GIẾT 15 CREEPER; nâng băng tiếp theo = 100 CREEPER HEADSHOT; grip mod rất khó.", branches:[
  {name:"Thùng lửa (Flame Barrel)", mods:[
    {m:"Incendiary Mod I", d:"Thùng nóng dần — phát bắn kế tiếp gây cháy.", u:DLCU},
    {m:"Incendiary Mod II", d:"Tăng nhẹ bán kính nổ lửa.", u:DLCU},
    {m:"Semi-Auto Mod", d:"Bán tự động — TĂNG TỈ LỆ CHÍ MẠNG.", u:DLCU},
    {m:"Incendiary Mod III", d:"Tăng thêm bán kính nổ lửa.", u:DLCU}]},
  {name:"Băng đạn (Magazine)", mods:[
    {m:"Extended Mag I", d:"Băng 15 viên.", u:"⚡ Giết 15 Creeper bằng FG-42"},
    {m:"Extended Mag II", d:"Băng 20 viên.", u:"⚡ 100 Creeper HEADSHOT (cộng đồng ghi nhận)"},
    {m:"Extended Mag III", d:"Băng 30 viên.", u:DLCU},
    {m:"Recoil Grip", d:"Giảm MẠNH giật — biến FG-42 thành cỗ máy thật sự.", u:"⚡ Thử thách được đánh giá KHÓ"}]},
  {name:"Sát thương (Damage)", mods:[
    {m:"Damage Mod I", d:"Tăng nhẹ sát thương.", u:DLCU},
    {m:"Damage Mod II", d:"Tăng vừa sát thương.", u:DLCU},
    {m:"Scope", d:"Gắn ống ngắm — bắn xa chính xác.", u:DLCU},
    {m:"Flame Bayonet", d:"Khi tích đủ nhiệt, melee gây cháy.", u:DLCU}]}
]},
ppsh: { note:"DLC — mỗi mod mở bằng THỬ THÁCH riêng (mini-mission trong game).", branches:[
  {name:"Thùng điện (Electrified Barrel)", mods:[
    {m:"Electric Mod I", d:"Van tích điện — khi đầy, phát bắn kế tiếp gây GIẬT ĐIỆN.", u:DLCU},
    {m:"Electric Mod II", d:"Hồ điện tạo ra từ zombie trúng đạn.", u:DLCU},
    {m:"Electric Mod III", d:"Thêm van: tăng số hồ điện giữa các zombie.", u:DLCU},
    {m:"Rapid Fire Bolt", d:"Tăng MẠNH tốc độ bắn.", u:DLCU}]},
  {name:"Băng đạn & Sát thương", mods:[
    {m:"Damage Mod I", d:"Tăng nhẹ sát thương.", u:DLCU},
    {m:"Damage Mod II", d:"Tăng vừa sát thương.", u:DLCU},
    {m:"Sight Mod", d:"Tăng mạnh độ chính xác.", u:DLCU},
    {m:"Drum Magazine", d:"BĂNG TRỐNG — dung lượng tăng RẤT NHIỀU (đến 71 viên).", u:DLCU}]},
  {name:"Giật (Recoil)", mods:[
    {m:"Recoil Grip I", d:"Grip thường: giảm giật.", u:DLCU},
    {m:"Recoil Grip II", d:"Grip cải tiến: giảm giật tốt hơn.", u:DLCU},
    {m:"Recoil Grip III", d:"Grip deluxe: GIẢM GIẬT TỐI ĐA.", u:DLCU},
    {m:"Electric Bayonet", d:"Khi tích đủ điện, melee gây giật điện.", u:DLCU}]}
]},
sten: { note:"DLC — mỗi mod mở bằng THỬ THÁCH riêng (mini-mission trong game).", branches:[
  {name:"Sát thương (Damage)", mods:[
    {m:"Damage Mod I", d:"Tăng nhẹ sát thương.", u:DLCU},
    {m:"Damage Mod II", d:"Tăng vừa sát thương.", u:DLCU},
    {m:"Damage Mod III", d:"Tăng mạnh sát thương.", u:DLCU},
    {m:"Super Headshot Rounds", d:"Đạn phá giáp + cụt chi + hủy não — chỉ hiệu quả khi TRÚNG ĐẦU.", u:DLCU}]},
  {name:"Tốc độ nạp (Reload Speed)", mods:[
    {m:"Reload Speed I", d:"Tăng nhẹ tốc độ nạp.", u:DLCU},
    {m:"Reload Speed II", d:"Tăng vừa tốc độ nạp.", u:DLCU},
    {m:"Reload Speed III", d:"Tăng mạnh tốc độ nạp.", u:DLCU},
    {m:"Rapid Fire Bolt", d:"Tăng mạnh tốc độ bắn.", u:DLCU}]},
  {name:"Độ chính xác (Accuracy)", mods:[
    {m:"Sight Mod I", d:"Báng gỗ thay thế: tăng nhẹ chính xác + giảm giật.", u:DLCU},
    {m:"Sight Mod II", d:"Báng kim loại nhẹ: tăng vừa chính xác + giảm giật.", u:DLCU},
    {m:"Sight Mod III", d:"Thêm báng da: tăng mạnh chính xác + giảm giật.", u:DLCU},
    {m:"Scope", d:"Gắn ống ngắm — bắn chính xác mục tiêu.", u:DLCU}]}
]},
greasegun: { note:"DLC — mỗi mod mở bằng THỬ THÁCH riêng (mini-mission trong game).", branches:[
  {name:"Sát thương (Damage)", mods:[
    {m:"Damage Mod I", d:"Tăng nhẹ sát thương.", u:DLCU},
    {m:"Damage Mod II", d:"Tăng vừa sát thương.", u:DLCU},
    {m:"Damage Mod III", d:"Tăng mạnh sát thương.", u:DLCU},
    {m:"Super Headshot Rounds", d:"Đạn phá giáp + cụt chi + hủy não — chỉ hiệu quả khi TRÚNG ĐẦU.", u:DLCU}]},
  {name:"Băng đạn (Magazine)", mods:[
    {m:"Extended Mag I", d:"Băng 36 viên.", u:DLCU},
    {m:"Extended Mag II", d:"Băng 45 viên.", u:DLCU},
    {m:"Extended Mag III", d:"Băng 60 viên.", u:DLCU},
    {m:"Heavy Bayonet", d:"Tăng sát thương melee + hất ngã địch.", u:DLCU}]},
  {name:"Giật (Recoil)", mods:[
    {m:"Recoil Mod I", d:"Tăng nhẹ chính xác, giảm giật.", u:DLCU},
    {m:"Recoil Mod II", d:"Tăng vừa chính xác, giảm giật.", u:DLCU},
    {m:"Recoil Mod III", d:"Tăng mạnh chính xác, giảm giật.", u:DLCU},
    {m:"Ammo Attachment Mod", d:"Tăng dung lượng vũ khí nguyên tố cầm tay.", u:DLCU}]}
]},
blowtorch: { note:"DLC — mỗi mod mở bằng THỬ THÁCH riêng (mini-mission trong game).", branches:[
  {name:"Sát thương (Damage)", mods:[
    {m:"Damage Mod I", d:"Tăng nhẹ sát thương + kéo dài thời gian cháy.", u:DLCU},
    {m:"Damage Mod II", d:"Tăng vừa sát thương + cháy lâu hơn.", u:DLCU},
    {m:"Damage Mod III", d:"Tăng mạnh sát thương.", u:DLCU},
    {m:"Advanced Vent", d:"Khe hút khí cải tiến (công suất tốt hơn).", u:DLCU}]},
  {name:"Tầm bắn (Range)", mods:[
    {m:"Fuel Pump Regulator I", d:"Bộ điều chỉnh nhiên liệu: tăng nhẹ tầm phun lửa.", u:DLCU},
    {m:"Fuel Pump Regulator II", d:"Tăng vừa tầm phun lửa.", u:DLCU},
    {m:"Fuel Pump Regulator III", d:"Tăng tầm phun lửa TỐI ĐA.", u:DLCU},
    {m:"Wide Welding Head", d:"Đầu phun RỘNG: lửa phủ ngang, tầm ngắn lại, nạp nhanh hơn.", u:DLCU}]},
  {name:"Bình nhiên liệu (Fuel Canister)", mods:[
    {m:"Fuel Efficiency I", d:"Tăng nhẹ lượng nhiên liệu dự trữ.", u:DLCU},
    {m:"Fuel Efficiency II", d:"Tăng vừa lượng nhiên liệu.", u:DLCU},
    {m:"Fuel Efficiency III", d:"Tăng lượng nhiên liệu TỐI ĐA.", u:DLCU},
    {m:"Flame Bayonet", d:"Khi tích đủ nhiệt, melee gây cháy.", u:DLCU}]}
]},
mab38: { note:"DLC — mỗi mod mở bằng THỬ THÁCH riêng (mini-mission trong game).", branches:[
  {name:"Sát thương (Damage)", mods:[
    {m:"Damage Mod I", d:"Tăng nhẹ sát thương.", u:DLCU},
    {m:"Damage Mod II", d:"Tăng vừa sát thương.", u:DLCU},
    {m:"Damage Mod III", d:"Tăng mạnh sát thương.", u:DLCU},
    {m:"Super Headshot Rounds", d:"Đạn phá giáp + cụt chi + hủy não — chỉ hiệu quả khi TRÚNG ĐẦU.", u:DLCU}]},
  {name:"Băng đạn (Magazine)", mods:[
    {m:"Extended Mag I", d:"Băng 20 viên.", u:DLCU},
    {m:"Extended Mag II", d:"Băng 30 viên.", u:DLCU},
    {m:"Extended Mag III", d:"Băng 40 viên.", u:DLCU},
    {m:"Electric Bayonet", d:"Khi tích đủ điện, melee gây giật điện.", u:DLCU}]},
  {name:"Tốc độ bắn (Rate of Fire)", mods:[
    {m:"Bolt Mod I", d:"Tăng nhẹ tốc độ bắn.", u:DLCU},
    {m:"Bolt Mod II", d:"Tăng vừa tốc độ bắn.", u:DLCU},
    {m:"Semi-Auto Mod", d:"Bán tự động — tăng tỉ lệ chí mạng.", u:DLCU},
    {m:"Sight Mod", d:"Ống ngắm cải tiến: tăng tầm hiệu dụng + chính xác.", u:DLCU}]}
]},
webley: { note:"Game gốc — tốn Upgrade Kit. Lưu ý: KHÔNG có nâng cấp băng đạn (6 viên cố định).", branches:[
  {name:"Đạn nổ (Explosive Rounds)", mods:[
    {m:"Explosive Mod I", d:"Tích điện — khi đầy, phát bắn kế tiếp gây NỔ.", u:KIT},
    {m:"Explosive Mod II", d:"Tăng bán kính nổ.", u:KIT2},
    {m:"Explosive Mod III", d:"Tăng mạnh bán kính nổ.", u:KIT3},
    {m:"Damage Mod", d:"Tăng nhẹ sát thương.", u:KIT3}]},
  {name:"Độ chính xác (Accuracy)", mods:[
    {m:"Sight Mod I", d:"Tăng nhẹ độ chính xác.", u:KIT},
    {m:"Sight Mod II", d:"Tăng vừa độ chính xác.", u:KIT2},
    {m:"Sight Mod III", d:"Tăng mạnh độ chính xác.", u:KIT3},
    {m:"Speed Loader", d:"GIẢM MẠNH thời gian nạp đạn.", u:KIT3}]},
  {name:"Giật (Recoil)", mods:[
    {m:"Grip I", d:"Giảm nhẹ giật.", u:KIT},
    {m:"Grip II", d:"Giảm vừa giật.", u:KIT2},
    {m:"Grip III", d:"Giảm mạnh giật.", u:KIT3},
    {m:"Heavy Bayonet", d:"Tăng sát thương melee + hất ngã địch.", u:KIT3}]}
]},
c96: { note:"Game gốc — tốn Upgrade Kit. Mở khóa theo Rank 10 / Rank 20.", branches:[
  {name:"Thùng lửa (Flame Barrel)", mods:[
    {m:"Incendiary Mod I", d:"Thùng nóng dần — phát bắn kế tiếp gây cháy.", u:KIT},
    {m:"Incendiary Mod II", d:"Tăng nhẹ bán kính nổ lửa.", u:KIT2},
    {m:"Incendiary Mod III", d:"Tăng thêm bán kính nổ lửa.", u:KIT3},
    {m:"Full Auto", d:"Bắn tự động hoàn toàn.", u:KIT3}]},
  {name:"Băng đạn (Magazine)", mods:[
    {m:"Extended Mag I", d:"Băng 15 viên.", u:KIT},
    {m:"Extended Mag II", d:"Băng 20 viên.", u:KIT2},
    {m:"Drum Magazine", d:"BĂNG TRỐNG 30 VIÊN.", u:KIT3},
    {m:"Flame Bayonet", d:"Khi tích đủ nhiệt, melee gây cháy.", u:KIT3}]},
  {name:"Sát thương (Damage)", mods:[
    {m:"Damage Mod I", d:"Tăng nhẹ sát thương.", u:KIT},
    {m:"Damage Mod II", d:"Tăng vừa sát thương.", u:KIT2},
    {m:"Damage Mod III", d:"Tăng thêm sát thương.", u:KIT3},
    {m:"Recoil Grip", d:"Giảm mạnh giật.", u:KIT3}]}
]},
m1911: { note:"Game gốc — tốn Upgrade Kit. Mở khóa theo Rank 10 / Rank 20.", branches:[
  {name:"Thùng thần thánh (Divine Barrel)", mods:[
    {m:"Divine Mod I", d:"Lọ tích dần — khi phát sáng, phát bắn kế tiếp gây GẤP ĐÔI sát thương.", u:KIT},
    {m:"Divine Mod II", d:"Tăng nhẹ số phát thần thánh.", u:KIT2},
    {m:"Divine Mod III", d:"Tăng mạnh số phát thần thánh.", u:KIT3},
    {m:"Scope", d:"Gắn ống ngắm — bắn chính xác mục tiêu.", u:KIT3}]},
  {name:"Băng đạn (Magazine)", mods:[
    {m:"Extended Mag I", d:"Băng 8 viên.", u:KIT},
    {m:"Extended Mag II", d:"Băng 9 viên.", u:KIT2},
    {m:"Extended Mag III", d:"Băng 12 viên.", u:KIT3},
    {m:"Barrel Mod", d:"Tăng MẠNH tầm bắn.", u:KIT3}]},
  {name:"Sát thương (Damage)", mods:[
    {m:"Damage Mod I", d:"Tăng nhẹ sát thương.", u:KIT},
    {m:"Damage Mod II", d:"Tăng vừa sát thương.", u:KIT2},
    {m:"Serrated Bayonet", d:"Tăng sát thương melee + tỉ lệ cụt chi.", u:KIT3},
    {m:"Grip", d:"Tăng chính xác.", u:KIT3}]}
]},
crossbowpistol: { note:"DLC — mỗi mod mở bằng THỬ THÁCH riêng (mini-mission trong game).", branches:[
  {name:"Mũi tên (Bolt)", mods:[
    {m:"Incendiary Bolt", d:"Tăng tỉ lệ mũi tên LỬA.", u:DLCU},
    {m:"Electric Bolt", d:"Tăng tỉ lệ mũi tên ĐIỆN.", u:DLCU},
    {m:"Divine Bolt", d:"Tăng tỉ lệ mũi tên THẦN THÁNH (hồi máu khi trúng).", u:DLCU},
    {m:"Serrated Bayonet", d:"Tăng sát thương melee + tỉ lệ cụt chi.", u:DLCU}]},
  {name:"Băng nỏ (Magazine)", mods:[
    {m:"Extended Mag I", d:"Tăng nhẹ sức chứa mũi tên.", u:DLCU},
    {m:"Extended Mag II", d:"Tăng vừa sức chứa.", u:DLCU},
    {m:"Extended Mag III", d:"Tăng mạnh sức chứa.", u:DLCU},
    {m:"Scope", d:"Gắn ống ngắm.", u:DLCU}]},
  {name:"Tốc độ bắn (Rate of Fire)", mods:[
    {m:"RoF Mod I", d:"Tăng nhẹ tốc độ bắn.", u:DLCU},
    {m:"RoF Mod II", d:"Tăng vừa tốc độ bắn.", u:DLCU},
    {m:"RoF Mod III", d:"Tăng mạnh tốc độ bắn.", u:DLCU},
    {m:"Explosive Bolt", d:"Tăng tỉ lệ mũi tên NỔ.", u:DLCU}]}
]},
flaregun: { note:"DLC — mỗi mod mở bằng THỬ THÁCH riêng (mini-mission trong game).", branches:[
  {name:"Sát thương (Damage)", mods:[
    {m:"Damage Mod I", d:"Tăng nhẹ sát thương + vùng ảnh hưởng.", u:DLCU},
    {m:"Damage Mod II", d:"Tăng thêm sát thương + vùng ảnh hưởng.", u:DLCU},
    {m:"Delayed Fuse", d:"Ngòi nổ TRỄ: pháo sáng nổ khi hết ngòi thay vì khi chạm — tăng sát thương.", u:DLCU},
    {m:"Explosive Flare", d:"Đạn pháo sáng nổ THAY VÌ cháy — tăng tỉ lệ cụt chi.", u:DLCU}]},
  {name:"Độ chính xác (Accuracy)", mods:[
    {m:"Recoil Part I", d:"Giảm nhẹ giật.", u:DLCU},
    {m:"Recoil Part II", d:"Giảm vừa giật.", u:DLCU},
    {m:"Scope", d:"Ống ngắm: tăng độ phóng đại + tầm hiệu dụng.", u:DLCU},
    {m:"Flame Bayonet", d:"Khi tích đủ nhiệt, melee gây cháy.", u:DLCU}]},
  {name:"Tốc độ nạp (Reload Speed)", mods:[
    {m:"Reload Speed I", d:"Tăng nhẹ tốc độ nạp.", u:DLCU},
    {m:"Reload Speed II", d:"Tăng vừa tốc độ nạp.", u:DLCU},
    {m:"Reload Speed III", d:"Tăng mạnh tốc độ nạp.", u:DLCU},
    {m:"Cluster Flare", d:"Bắn 3 PHÁO SÁNG chùm — phủ rộng hơn, chính xác kém hơn.", u:DLCU}]}
]},
shotgunpistol: { note:"DLC — mỗi mod mở bằng THỬ THÁCH riêng (mini-mission trong game).", branches:[
  {name:"Thùng thần thánh (Divine Barrel)", mods:[
    {m:"Divine Mod I", d:"Lọ tích dần — khi phát sáng, các phát bắn kế tiếp gây GẤP ĐÔI sát thương.", u:DLCU},
    {m:"Divine Mod II", d:"Tăng nhẹ số phát thần thánh.", u:DLCU},
    {m:"Divine Mod III", d:"Tăng mạnh số phát thần thánh.", u:DLCU},
    {m:"Trigger Mod", d:"MỘT LẦN BÓP CÒ BẮN CẢ 2 NÒNG.", u:DLCU}]},
  {name:"Sát thương (Damage)", mods:[
    {m:"Damage Mod I", d:"Tăng nhẹ số đạn bi.", u:DLCU},
    {m:"Damage Mod II", d:"Tăng vừa số đạn bi.", u:DLCU},
    {m:"Damage Mod III", d:"Tăng mạnh số đạn bi.", u:DLCU},
    {m:"Slug Rounds", d:"Đạn slug: chính xác, tầm xa, cụt chi.", u:DLCU}]},
  {name:"Tốc độ nạp (Reload Speed)", mods:[
    {m:"Reload Speed I", d:"Tăng nhẹ tốc độ nạp.", u:DLCU},
    {m:"Reload Speed II", d:"Tăng vừa tốc độ nạp.", u:DLCU},
    {m:"Reload Speed III", d:"Tăng mạnh tốc độ nạp.", u:DLCU},
    {m:"Serrated Bayonet", d:"Tăng sát thương melee + tỉ lệ cụt chi.", u:DLCU}]}
]},
p08: { note:"DLC — mỗi mod mở bằng THỬ THÁCH riêng. CỘNG ĐỒNG GHI NHẬN: nhánh 1 (thùng điện) hay gắn với nhiệm vụ diệt Grunt; thử thách cuối nhánh 2 mở BĂNG 32 VIÊN; thử thách cuối nhánh 3 max kiểm soát.", branches:[
  {name:"Thùng điện (Electrified Barrel)", mods:[
    {m:"Electric Mod I", d:"Van tích điện — khi đầy, phát bắn kế tiếp gây GIẬT ĐIỆN.", u:"⚡ Thử thách (Grunt)"},
    {m:"Electric Mod II", d:"Hồ điện tạo ra từ zombie trúng đạn.", u:DLCU},
    {m:"Electric Mod III", d:"Thêm van: tăng số hồ điện giữa các zombie.", u:DLCU},
    {m:"Gun Sight", d:"Tăng mạnh độ chính xác.", u:DLCU}]},
  {name:"Băng đạn (Magazine)", mods:[
    {m:"Drum Mag I", d:"Trống nhỏ: tăng nhẹ số đạn.", u:DLCU},
    {m:"Drum Mag II", d:"Trống vừa: tăng vừa số đạn.", u:DLCU},
    {m:"Drum Mag III", d:"Trống lớn: TĂNG MẠNH số đạn (32 viên).", u:"⚡ Thử thách cuối nhánh — mở băng 32 viên"},
    {m:"Burst Part", d:"MỘT LẦN BÓP CÒ BẮN NHIỀU VIÊN.", u:DLCU}]},
  {name:"Sát thương (Damage)", mods:[
    {m:"Damage Mod I", d:"Tăng nhẹ sát thương.", u:DLCU},
    {m:"Damage Mod II", d:"Tăng vừa sát thương.", u:DLCU},
    {m:"Electric Bayonet", d:"Khi tích đủ điện, melee gây giật điện.", u:DLCU},
    {m:"Grip", d:"Giảm MẠNH giật — max kiểm soát.", u:"⚡ Thử thách cuối nhánh — max kiểm soát"}]}
]},
polizei: { note:"DLC — mỗi mod mở bằng THỬ THÁCH riêng (mini-mission trong game).", branches:[
  {name:"Sát thương (Damage)", mods:[
    {m:"Damage Mod I", d:"Tăng nhẹ sát thương.", u:DLCU},
    {m:"Damage Mod II", d:"Tăng vừa sát thương.", u:DLCU},
    {m:"Damage Mod III", d:"Tăng mạnh sát thương.", u:DLCU},
    {m:"Super Headshot Rounds", d:"Đạn phá giáp + cụt chi + hủy não — chỉ hiệu quả khi TRÚNG ĐẦU.", u:DLCU}]},
  {name:"Kẹp đạn (Clip)", mods:[
    {m:"RoF Mod I", d:"Tăng nhẹ tốc độ bắn.", u:DLCU},
    {m:"RoF Mod II", d:"Tăng vừa tốc độ bắn.", u:DLCU},
    {m:"Medium Clip", d:"Kẹp cỡ vừa — tăng số đạn.", u:DLCU},
    {m:"High-Velocity Rounds", d:"Thay 7 viên thường bằng 6 viên ĐẠN CAO TỐC — XUYÊN THỊT XƯƠNG.", u:DLCU}]},
  {name:"Độ chính xác (Accuracy)", mods:[
    {m:"Recoil Grip I", d:"Tăng nhẹ chính xác.", u:DLCU},
    {m:"Recoil Grip II", d:"Tăng mạnh chính xác.", u:DLCU},
    {m:"Critical Grip", d:"Băng grip: TĂNG TỈ LỆ CHÍ MẠNG.", u:DLCU},
    {m:"Ammo Attachment Mod", d:"Tăng dung lượng vũ khí nguyên tố cầm tay.", u:DLCU}]}
]},
nagant: { note:"DLC — mỗi mod mở bằng THỬ THÁCH riêng (mini-mission trong game).", branches:[
  {name:"Sát thương (Damage)", mods:[
    {m:"Damage Mod I", d:"Tăng nhẹ sát thương.", u:DLCU},
    {m:"Damage Mod II", d:"Tăng vừa sát thương.", u:DLCU},
    {m:"Damage Mod III", d:"Tăng mạnh sát thương.", u:DLCU},
    {m:"Super Headshot Rounds", d:"Đạn phá giáp + cụt chi + hủy não — chỉ hiệu quả khi TRÚNG ĐẦU.", u:DLCU}]},
  {name:"Tốc độ bắn (Rate of Fire)", mods:[
    {m:"RoF Mod I", d:"Tăng nhẹ tốc độ bắn.", u:DLCU},
    {m:"RoF Mod II", d:"Tăng vừa tốc độ bắn.", u:DLCU},
    {m:"RoF Mod III", d:"Tăng mạnh tốc độ bắn.", u:DLCU},
    {m:"Knuckle Duster", d:"Găng đấm kim loại: tăng sát thương melee + hất ngã.", u:DLCU}]},
  {name:"Giật (Recoil)", mods:[
    {m:"Recoil Grip I", d:"Tăng nhẹ chính xác, giảm giật.", u:DLCU},
    {m:"Recoil Grip II", d:"Tăng vừa chính xác, giảm giật.", u:DLCU},
    {m:"Grip Mod III", d:"Tăng mạnh chính xác, giảm giật.", u:DLCU},
    {m:"Scope", d:"Gắn ống ngắm.", u:DLCU}]}
]},
m1934: { note:"DLC — mỗi mod mở bằng THỬ THÁCH riêng (mini-mission trong game).", branches:[
  {name:"Độ chính xác (Accuracy)", mods:[
    {m:"Grip I", d:"Grip giảm nhẹ giật.", u:DLCU},
    {m:"Grip II", d:"Tăng chính xác, giảm giật.", u:DLCU},
    {m:"RoF Mod", d:"Búa cải tiến: bắn NHANH HƠN.", u:DLCU},
    {m:"Gun Sight", d:"Tăng tầm hiệu dụng + độ chính xác.", u:DLCU}]},
  {name:"Sát thương (Damage)", mods:[
    {m:"Damage Mod I", d:"Tăng nhẹ sát thương.", u:DLCU},
    {m:"Damage Mod II", d:"Tăng vừa sát thương.", u:DLCU},
    {m:"Super Headshot Rounds", d:"Đạn phá giáp + cụt chi + hủy não — chỉ hiệu quả khi TRÚNG ĐẦU.", u:DLCU},
    {m:"Heavy Bayonet", d:"Tăng sát thương melee + hất ngã địch.", u:DLCU}]},
  {name:"Băng đạn (Magazine)", mods:[
    {m:"Extended Mag I", d:"Trống nhỏ — tăng số đạn.", u:DLCU},
    {m:"Extended Mag II", d:"Trống vừa — tăng thêm số đạn.", u:DLCU},
    {m:"Drum Magazine", d:"Trống LỚN — tăng mạnh số đạn.", u:DLCU},
    {m:"Reload Speed Part", d:"Khóa băng cao cấp: nạp đạn NHANH HƠN.", u:DLCU}]}
]}
};

/* Patch mastery (dữ liệu mới từ NamuWiki — văn bản trong game) */
const MASTERY_PATCH = {
  m1903: {ch:"Giết 10 zombie ở khoảng cách TRÊN 100m", diff:"Trung bình",
    tip:"Các map có tầm nhìn xa: Molten Nightmare (chương 1) — đứng chân dốc nhìn qua hàng rào thấy cả khu zombie kế tiếp (kể cả Giant giáp), tha hồ bắn từ xa."},
  mab38: {ch:"Giết 50 zombie bằng HEADSHOT, mỗi kill cách nhau ≤3 giây", diff:"Trung bình",
    tip:"Giữ nhịp headshot đều ≤3 giây — đừng ngừng quá lâu giữa hai kill."},
  blowtorch: {ch:"Giết 50 zombie mà KHÔNG đổi súng hay dùng melee", diff:"Dễ",
    tip:"Chỉ phun lửa suốt màn — không lôi dao, không đổi súng. Zombie Grunt đi thành đám là xong."},
  flaregun: {ch:"Giết 50 zombie bằng DISMEMBERMENT (cụt chi), mỗi kill ≤4 giây", diff:"Trung bình",
    tip:"Nâng Delayed Fuse + Explosive Flare để tăng cụt chi; nhắm chân/tay zombie, giữ nhịp ≤4 giây."},
  m1934: {ch:"Giết 50 zombie bằng HEADSHOT, mỗi kill cách nhau ≤4 giây", diff:"Trung bình",
    tip:"Súng lục bắn nhanh, giật thấp — headshot liên tục giữ nhịp là ổn."},
  greasegun: {ch:"Giết 50 zombie bằng CHÍ MẠNG ở cự ly dưới 7m, không đổi súng/melee (một số nguồn ghi: trong 7 giây)", diff:"Trung bình",
    tip:"Lại gần đám zombie Grunt rồi headshot chí mạng liên tục. Horde mode hoặc map đông zombie là lý tưởng."},
  mortar: {ch:"Giết 50–60 zombie bằng DISMEMBERMENT, mỗi kill cách nhau ≤4 giây (nguồn ghi khác nhau)", diff:"Trung bình",
    tip:"Dồn zombie vào chỗ hẹp rồi bắn đạn chùm — mỗi phát nổ ra nhiều mảnh. Giữ nhịp kill đều."}
};

/* Mở khóa mod súng DLC — ghi nhận từ cộng đồng */
const DLC_UNLOCK_EXAMPLES = [
  {w:"FG-42", ex:"Băng 10→15 viên: GIẾT 15 CREEPER • Băng tiếp theo: 100 CREEPER HEADSHOT • Grip mod (giảm giật): thử thách rất KHÓ"},
  {w:"Wehrmacht P08", ex:"Nhánh thùng điện: thử thách với Grunt zombie • Thử thách cuối nhánh băng đạn: mở BĂNG 32 VIÊN • Thử thách cuối nhánh còn lại: max kiểm soát"},
  {w:"Các kiểu thử thách thường gặp", ex:"'Bắn 10 trái tim Captain' • 'Đốt 70 zombie bằng súng này' • '40 double kill bằng súng này' • 'Cụt 50 chi' • '60 kill ở tầm trên 50m' • '50 Creeper headshot' • '80 triple kill' (khét tiếng khó)"},
  {w:"💡 Mẹo xem thử thách", ex:"Vào WORKBENCH (bàn nâng cấp trong phòng an toàn) → chọn súng → rê chuột vào TỪNG MOD ở bảng bên trái để xem chính xác thử thách cần làm. Làm thử thách trong Horde cũng được tính tiến độ."},
  {w:"🔁 Mẹo cày", ex:"Chọn map có loại zombie cần giết (VD: Creeper xuất hiện dày ở Molten Nightmare), độ khó DỄ + 4-player để zombie đông nhất. 'Kill X của Y theo cách Z' thì chơi lại chương giới thiệu loại zombie đó."},
  {w:"⚠️ Lưu ý", ex:"Sau khi hoàn thành, thử thách KHÔNG còn hiển thị lại — hãy chụp ảnh/giữ ghi chú trước khi hoàn thành. Một số mod có bug tracker (đếm không hiện) nhưng tiến độ vẫn cộng."}
];
