// Tổng quan v4.4: the three keystones as three layers of one person, each answering one question.
//   Cung Mọc  — how you step into a new situation, your first reaction, what others notice in how you approach people and tasks.
//   Mặt Trời  — what you value, want to pursue and shape through deliberate choices.
//   Mặt Trăng — how you feel and react, what makes you feel safe, how you get your balance back under stress.
// Each sign has one entry per layer. `theme` names the trait in two or three words; when the same theme comes up in two layers,
// the second one says where the trait shows this time (`angle`), instead of saying the same thing twice.
// Index 0 = Bạch Dương … 11 = Song Ngư. Plain Vietnamese, "mình–bạn", no technical words, no sign or star names in the text.

export interface Layer { theme: string; angle: string; text: string }
/** Where a theme lives in each layer, for the second time it comes up. */
export const WHERE: Record<"lagna" | "sun" | "moon", string> = {
  lagna: "trong cách bạn bước vào việc mới", sun: "trong những gì bạn chọn theo đuổi lâu dài", moon: "trong đời sống tình cảm và cách bạn tìm lại sự yên lòng",
};

export const LAGNA_LAYER: Layer[] = [
  { theme: "chủ động", angle: "phản xạ lao vào việc mới trước người khác",
    text: "Gặp một tình huống mới, phản xạ đầu tiên của bạn là làm ngay: bạn thích bắt tay vào trước rồi vừa làm vừa tính. Người khác dễ nhận ra ở bạn sự thẳng thắn, nhanh nhẹn và không ngại đứng ra đầu tiên. Với người lạ, bạn nói thẳng điều mình nghĩ, nên có người thấy bạn dễ hiểu, có người thấy bạn hơi vội." },
  { theme: "ổn định", angle: "sự chắc chắn khi bắt tay vào một việc mới",
    text: "Trước một điều mới, bạn thường quan sát và cân nhắc rồi mới bước vào, và không thích bị hối thúc. Người khác thấy ở bạn sự điềm tĩnh, chừng mực và đáng tin, như một người đã nhận việc thì sẽ làm tới nơi. Phản ứng đầu tiên của bạn có thể chậm, nhưng khi bạn đã gật đầu, người ta yên tâm giao việc." },
  { theme: "kết nối", angle: "cách bạn mở đầu mọi thứ bằng trò chuyện",
    text: "Bạn bước vào một nơi mới bằng câu hỏi: bắt chuyện, hỏi han, tìm hiểu xem mọi thứ vận hành ra sao. Người khác dễ nhận ra sự lanh lợi và cởi mở của bạn, và thấy bạn dễ nói chuyện. Phản ứng đầu tiên của bạn thường là tò mò hơn là e ngại, dù sự chú ý có thể chuyển sang điều khác khá nhanh." },
  { theme: "an toàn", angle: "sự dè dặt khi gặp người lạ, chỗ lạ",
    text: "Gặp người lạ hay chỗ lạ, bạn thường dè dặt một chút, dò xem bầu không khí có an toàn không rồi mới mở ra. Người khác cảm nhận được ở bạn sự ân cần: bạn để ý ai đang mệt, ai đang lạc lõng. Khi đã thấy thân, bạn chăm lo cho người xung quanh rất tự nhiên." },
  { theme: "được ghi nhận", angle: "cách bạn xuất hiện trước mọi người",
    text: "Bạn bước vào một nơi mới với sự tự tin khá rõ, và thường tự nhiên đứng vào vị trí người dẫn dắt hay người giữ lửa. Người khác nhận ra ở bạn sự ấm áp, hào phóng và một chút đĩnh đạc. Phản ứng đầu tiên của bạn là muốn làm cho ra dáng, nên bạn không thích bị đặt vào thế lúng túng trước mặt người khác." },
  { theme: "rõ ràng", angle: "thói quen xem xét kỹ trước khi nhận việc",
    text: "Trước một việc mới, bạn để ý chi tiết trước: việc này cần gì, chỗ nào dễ sai. Người khác thấy ở bạn sự chỉn chu, khiêm tốn và tinh ý, và hay nhờ bạn kiểm lại những thứ quan trọng. Phản ứng đầu tiên của bạn thường là thận trọng, vì bạn muốn hiểu rõ rồi mới hứa." },
  { theme: "hòa hợp", angle: "cách bạn giữ hòa khí khi mới gặp",
    text: "Vào một nơi mới, bạn nhanh chóng cảm được bầu không khí và tìm cách để mọi người thấy dễ chịu. Người khác nhận ra ở bạn sự lịch sự, có gu và biết cách cư xử. Phản ứng đầu tiên của bạn là cân nhắc các phía, nên bạn ít khi phản ứng gay gắt, nhưng cũng khó nói ngay một câu từ chối." },
  { theme: "chiều sâu", angle: "sự quan sát kỹ trước khi tin ai",
    text: "Trong tình huống mới, bạn quan sát nhiều hơn nói, và thường nhận ra điều người khác chưa nói thành lời. Người khác cảm thấy ở bạn sự kín đáo, tập trung và có sức nặng, đôi khi hơi khó đoán. Bạn chỉ mở lòng khi đã thấy người đối diện đáng tin, nhưng đã nhận việc thì làm rất dứt khoát." },
  { theme: "tự do", angle: "sự hào hứng khi gặp điều mới",
    text: "Điều mới làm bạn hứng khởi hơn là lo lắng: bạn bước vào với tinh thần lạc quan, muốn xem chuyện này dẫn tới đâu. Người khác thấy ở bạn sự thẳng thắn, phóng khoáng và hay khích lệ người khác. Bạn dễ làm quen, nhưng sẽ thấy ngột ngạt nếu bị bó vào quá nhiều quy định ngay từ đầu." },
  { theme: "ổn định", angle: "một cách bắt đầu có kế hoạch, ít mạo hiểm",
    text: "Bạn bước vào việc mới một cách nghiêm túc: tìm hiểu luật chơi, xem mình chịu trách nhiệm phần nào rồi mới làm. Người khác thấy ở bạn sự chín chắn, kiệm lời và đáng tin, lúc đầu có thể hơi xa cách. Bạn ít khi gây ấn tượng mạnh ngay buổi đầu, nhưng càng làm lâu người ta càng thấy bạn bền." },
  { theme: "độc lập", angle: "cách bạn giữ góc nhìn riêng giữa đám đông",
    text: "Trong tình huống mới, bạn thường đứng lùi lại một chút để quan sát, rồi đưa ra một góc nhìn khác hẳn mọi người. Người khác thấy ở bạn sự thân thiện nhưng có khoảng cách, và một cách nghĩ khá riêng. Bạn dễ hòa vào nhóm, nhưng không dễ bị cuốn theo số đông." },
  { theme: "đồng cảm", angle: "sự nhạy với người xung quanh ngay lần đầu gặp",
    text: "Gặp một điều mới, bạn cảm trước rồi mới nghĩ: bạn nhạy với tâm trạng của người đối diện và bầu không khí chung. Người khác thấy ở bạn sự hiền hòa, dễ gần và biết lắng nghe. Phản ứng đầu tiên của bạn thường mềm mỏng, nên đôi khi bạn để người khác dẫn trước dù trong lòng đã có ý riêng." },
];

export const SUN_LAYER: Layer[] = [
  { theme: "chủ động", angle: "quyền tự quyết con đường của mình",
    text: "Điều bạn coi trọng là được tự quyết và tự mở đường. Bạn muốn những gì mình có là do chính tay mình làm ra, và thấy mình có giá trị nhất khi dám đi trước một việc chưa ai làm. Khi phải chọn, bạn thường nghiêng về phương án cho mình quyền chủ động, kể cả khi nó khó hơn." },
  { theme: "ổn định", angle: "những mục tiêu dài hạn, xây chậm mà chắc",
    text: "Điều bạn coi trọng là xây được thứ gì đó bền: một nền tảng tài chính, một tay nghề, một mái nhà, những mối quan hệ lâu năm. Bạn không mê thành công nhanh; bạn muốn thứ mình làm ra vẫn còn đó sau nhiều năm. Những lựa chọn lớn của bạn thường được cân nhắc qua một câu hỏi: điều này có giữ được lâu không?" },
  { theme: "kết nối", angle: "việc học hỏi và trao đổi ý tưởng",
    text: "Điều bạn coi trọng là hiểu biết và sự trao đổi: được học, được nói, được nối những con người và ý tưởng lại với nhau. Bạn muốn định hình mình như một người hiểu nhiều và diễn đạt rõ. Khi chọn việc hay chọn môi trường, bạn ưu tiên nơi có nhiều điều mới để học và nhiều người để trò chuyện." },
  { theme: "an toàn", angle: "mong muốn tạo một mái ấm cho người mình thương",
    text: "Điều bạn coi trọng là chăm lo và che chở cho gia đình, cho những người bạn coi là người nhà. Bạn thấy đời mình có ý nghĩa khi những người thân cận được yên ổn nhờ có bạn. Những lựa chọn lớn của bạn thường xoay quanh câu hỏi: điều này có tốt cho những người mình gắn bó không?" },
  { theme: "được ghi nhận", angle: "mong muốn tạo ra điều mang dấu ấn riêng",
    text: "Điều bạn coi trọng là được sống đúng là mình và tạo ra điều gì đó mang dấu ấn riêng. Bạn muốn công sức của mình được nhìn thấy, không phải vì hư danh mà vì bạn đặt cả lòng tự trọng vào đó. Khi chọn hướng đi, bạn nghiêng về nơi cho phép bạn đứng ra gánh vác và tỏa sáng bằng chính việc mình làm." },
  { theme: "rõ ràng", angle: "mong muốn làm việc gì cũng đúng và có ích",
    text: "Điều bạn coi trọng là sự hữu ích và tay nghề: làm một việc cho đúng, cho kỹ, và thấy nó giúp được ai đó thật sự. Bạn định hình mình qua chất lượng công việc hơn là qua lời khen. Khi phải chọn, bạn thường chọn phương án thực tế, có thể cải thiện dần từng chút một." },
  { theme: "hòa hợp", angle: "sự công bằng trong các mối quan hệ",
    text: "Điều bạn coi trọng là sự công bằng và những mối quan hệ cân bằng, nơi hai bên cùng được tôn trọng và không ai phải chịu thiệt. Bạn muốn định hình mình như một người biết cư xử và biết kết nối. Những lựa chọn quan trọng của bạn thường tính đến người khác, đôi khi nhiều tới mức bạn mất khá lâu mới quyết được." },
  { theme: "chiều sâu", angle: "mong muốn hiểu tận gốc và làm chủ chính mình",
    text: "Điều bạn coi trọng là sự thật và chiều sâu: hiểu một chuyện tới tận gốc, và làm chủ được chính mình trong những lúc khó. Bạn không cần nhiều thứ, nhưng thứ bạn đã theo đuổi thì bạn theo đến cùng. Khi phải chọn, bạn tin vào điều mình tự kiểm chứng hơn là lời người khác." },
  { theme: "tự do", angle: "một lẽ sống và một chân trời rộng hơn",
    text: "Điều bạn coi trọng là niềm tin và ý nghĩa: bạn muốn sống theo những nguyên tắc mình thật sự tin, và muốn đời mình mở rộng ra qua việc học, đi xa, gặp người mới. Bạn thấy mình có giá trị khi được dẫn đường hay truyền cảm hứng cho người khác. Những lựa chọn lớn của bạn thường đi kèm câu hỏi: con đường này có đưa mình tới gần hơn điều mình tin không?" },
  { theme: "ổn định", angle: "một chỗ đứng vững vàng có được nhờ nỗ lực bền bỉ",
    text: "Điều bạn coi trọng là thành tựu bền và trách nhiệm: đi lên từng bước, gánh được việc, và có một chỗ đứng mà người khác công nhận. Bạn sẵn sàng bỏ qua cái dễ chịu trước mắt để đổi lấy thành quả lâu dài. Khi phải chọn, bạn thường chọn con đường chắc chắn hơn là con đường hào nhoáng." },
  { theme: "độc lập", angle: "quyền được nghĩ khác và góp sức cho cái chung",
    text: "Điều bạn coi trọng là tự do tư duy và những việc có ích cho nhiều người. Bạn muốn định hình mình như một người không đi theo lối mòn và có thể góp phần thay đổi điều gì đó. Khi phải chọn, bạn nghiêng về phương án công bằng cho cả nhóm, kể cả khi nó không có lợi nhất cho riêng bạn." },
  { theme: "đồng cảm", angle: "mong muốn sống tử tế và có ích theo cách lặng lẽ",
    text: "Điều bạn coi trọng là lòng tử tế, trí tưởng tượng và cảm giác được gắn với điều gì đó lớn hơn bản thân. Bạn muốn đời mình có ích cho người khác theo một cách lặng lẽ, không cần ồn ào. Khi phải chọn, bạn thường nghe theo trực giác, và cần học cách đặt ranh giới để không gánh thay người khác quá nhiều." },
];

export const MOON_LAYER: Layer[] = [
  { theme: "chủ động", angle: "nhu cầu được làm gì đó ngay khi lòng xao động",
    text: "Cảm xúc của bạn đến nhanh và đi cũng nhanh: bạn bộc lộ thẳng, không vui thì nói, vui thì thể hiện. Điều giúp bạn an tâm là cảm giác mình vẫn tự quyết được, không bị ai trói tay. Khi căng thẳng, bạn lấy lại cân bằng bằng cách làm một việc cụ thể, vận động, hoặc giải quyết dứt điểm điều đang vướng thay vì ngồi nghĩ." },
  { theme: "ổn định", angle: "đời sống tình cảm cần sự quen thuộc và đều đặn",
    text: "Cảm xúc của bạn đằm và ổn: bạn không dễ bị lay theo chuyện nhất thời, nhưng đã buồn thì cũng buồn lâu. Điều giúp bạn an tâm là nhịp sống quen thuộc, một chỗ ở dễ chịu và những người gắn bó lâu năm. Khi căng thẳng, bạn hồi lại nhờ những điều giản dị: một bữa ăn ngon, một giấc ngủ đủ, một không gian quen, hoặc một việc làm bằng tay." },
  { theme: "kết nối", angle: "nhu cầu được nói ra để lòng nhẹ đi",
    text: "Bạn cảm nhận qua suy nghĩ: lòng có chuyện thì đầu cũng chạy liên tục để tìm lời giải thích. Điều giúp bạn an tâm là được trò chuyện, được hiểu rõ chuyện gì đang xảy ra. Khi căng thẳng, bạn lấy lại cân bằng bằng cách nói chuyện với một người hiểu mình, viết ra, hoặc đổi sang một việc khác để đầu óc được thở." },
  { theme: "an toàn", angle: "cảm giác được che chở trong tình cảm",
    text: "Cảm xúc của bạn sâu và gắn chặt với những người thân; bạn nhớ lâu cả điều tốt lẫn điều làm mình tổn thương. Điều giúp bạn an tâm là một mái nhà thật sự, nơi bạn được chăm sóc và chăm sóc lại. Khi căng thẳng, bạn cần rút về một chỗ quen thuộc, ở cạnh người thân, và được ai đó hỏi han mà không phán xét." },
  { theme: "được ghi nhận", angle: "nhu cầu được trân trọng trong tình cảm",
    text: "Cảm xúc của bạn ấm và rộng rãi; bạn thương bằng cả tấm lòng và hào phóng với người mình quý. Điều giúp bạn an tâm là cảm giác được trân trọng thật lòng, được người thân nhìn thấy những gì bạn đã bỏ ra. Khi căng thẳng, bạn hồi lại nhờ một lời ghi nhận đúng lúc, một việc sáng tạo, hoặc một hoạt động làm bạn thấy mình lại là chính mình." },
  { theme: "rõ ràng", angle: "nhu cầu thấy mọi thứ đã vào nếp mới yên lòng",
    text: "Bạn hay xử lý cảm xúc bằng cách sắp xếp lại mọi thứ: lòng rối thì tay muốn dọn dẹp, đầu muốn lập kế hoạch. Điều giúp bạn an tâm là sự rõ ràng, khi biết việc gì cần làm và nó đã được làm đúng. Khi căng thẳng, bạn dễ lo xa và tự trách; bạn lấy lại cân bằng nhờ chia việc lớn thành từng bước nhỏ và giữ một nếp sinh hoạt gọn gàng." },
  { theme: "hòa hợp", angle: "nhu cầu thấy các mối quan hệ quanh mình yên ổn",
    text: "Tâm trạng của bạn chịu ảnh hưởng nhiều từ không khí xung quanh; xích mích với người thân làm bạn bất an hơn những gì bạn để lộ. Điều giúp bạn an tâm là sự hòa thuận và cảm giác được đối xử công bằng. Khi căng thẳng, bạn hồi lại nhờ một không gian đẹp, dễ chịu, và một cuộc trò chuyện giúp hai bên hiểu nhau." },
  { theme: "chiều sâu", angle: "nhu cầu tin tưởng trọn vẹn rồi mới mở lòng",
    text: "Cảm xúc của bạn mạnh nhưng kín: bên ngoài có thể bình thản trong khi bên trong đang dậy sóng. Điều giúp bạn an tâm là sự tin cậy, biết rõ người bên cạnh thật lòng và không có điều gì giấu giếm. Khi căng thẳng, bạn cần thời gian ở một mình để tự gỡ, và một hai người đủ tin để nói thật lòng." },
  { theme: "tự do", angle: "nhu cầu có khoảng thở và một niềm tin để dựa",
    text: "Cảm xúc của bạn có khuynh hướng lạc quan; bạn ít khi chìm lâu trong nỗi buồn. Điều giúp bạn an tâm là có tự do và có một niềm tin, một lẽ sống để dựa vào. Khi căng thẳng, bạn hồi lại bằng cách đi đâu đó, học một điều mới, hoặc nhìn chuyện từ một góc rộng hơn để thấy nó không lớn như mình tưởng." },
  { theme: "ổn định", angle: "đời sống tình cảm cần cảm giác đã có chỗ đứng chắc chắn",
    text: "Bạn ít khi để lộ cảm xúc; bạn quen tự xử lý và giữ vẻ bình tĩnh trước mặt người khác. Điều giúp bạn an tâm là cảm giác đã nắm được tình hình và có một chỗ đứng chắc chắn. Khi căng thẳng, bạn thường lao vào làm việc; điều thật sự giúp bạn cân bằng lại là cho phép mình nghỉ và nhờ người khác gánh bớt một phần." },
  { theme: "độc lập", angle: "nhu cầu có một khoảng trời riêng",
    text: "Bạn cảm nhận khá điềm tĩnh và hay nhìn cảm xúc của mình từ một khoảng cách. Điều giúp bạn an tâm là có khoảng riêng và được là chính mình mà không bị ràng buộc. Khi căng thẳng, bạn cần lùi lại một chút, ở cạnh những người bạn đồng điệu, hoặc tìm một cách nghĩ mới về vấn đề." },
  { theme: "đồng cảm", angle: "sự nhạy cảm cần được bảo vệ",
    text: "Cảm xúc của bạn rất nhạy; bạn dễ thấm cả tâm trạng của người bên cạnh như thể đó là của mình. Điều giúp bạn an tâm là sự dịu dàng, là những người hiểu bạn mà không cần giải thích nhiều. Khi căng thẳng, bạn cần những khoảng lặng như nghe nhạc, ngủ, ra gần thiên nhiên, để tách mình khỏi những cảm xúc không phải của mình." },
];

// ------------------------------------------------------------------ the whole picture (Bức tranh tổng thể)
// One core insight per chart, chosen by a rule in overview3.ts: a strength gap between the Sun and the Moon, two points in the
// same sign or element (they reinforce each other), or two points of clashing elements (a pull worth naming), and how it shows
// in everyday life. Elements: fire, earth, air, water.

type El = "fire" | "earth" | "air" | "water";
export type Point = "L" | "S" | "M";

/** What each point is, as a noun phrase. */
export const ROLE: Record<Point, string> = { L: "cách bạn bước vào việc", S: "điều bạn muốn theo đuổi", M: "điều lòng bạn cần" };
export const PART_NAME: Record<Point, string> = { L: "Cung Mọc", S: "Mặt Trời", M: "Mặt Trăng" };

/** The point, said through its element, as a clause. */
export const EL_CLAUSE: Record<Point, Record<El, string>> = {
  L: { fire: "bạn vào việc nhanh và thẳng", earth: "bạn vào việc chậm, chắc và có tính toán", air: "bạn vào việc bằng trò chuyện và câu hỏi", water: "bạn vào việc bằng cảm nhận, dò bầu không khí trước" },
  S: { fire: "bạn muốn tự quyết và để lại dấu ấn", earth: "bạn muốn xây những thứ bền và có thật", air: "bạn muốn hiểu, kết nối và được nghĩ tự do", water: "bạn muốn gắn bó và che chở những người mình thương" },
  M: { fire: "lòng bạn cần được hành động và xả ra ngay", earth: "lòng bạn cần nhịp quen và sự chắc chắn", air: "lòng bạn cần được nói ra và hiểu cho rõ", water: "lòng bạn cần được thấu hiểu và có khoảng lặng" },
};

/** Everyday scenes, as clauses after "Chẳng hạn, …". */
export const SCENE_START: Record<El, string> = {
  fire: "bạn có thể nhận lời một việc mới chỉ sau vài phút suy nghĩ",
  earth: "bạn có thể cân nhắc khá lâu trước khi nhận một việc mới",
  air: "bạn có thể làm quen cả nhóm và nắm được mọi chuyện ngay buổi đầu",
  water: "bạn có thể mất một thời gian quan sát mọi người trước khi thật sự nhập cuộc",
};
export const SCENE_AIM: Record<El, string> = {
  fire: "điều bạn thật sự muốn là được tự cầm lái",
  earth: "điều bạn thật sự muốn là một kết quả chắc chắn, giữ được lâu",
  air: "điều bạn thật sự muốn là học thêm và mở rộng các mối quan hệ",
  water: "điều bạn thật sự muốn là những người xung quanh được yên ổn",
};
export const SCENE_HEART_PULL: Record<El, string> = {
  fire: "lòng bạn lại muốn thấy kết quả ngay, nên sự chờ đợi làm bạn bứt rứt",
  earth: "lòng bạn chỉ yên khi mọi thứ đã vào nếp",
  air: "lòng bạn chỉ nhẹ khi đã được nói ra và hỏi cho rõ",
  water: "lòng bạn cần thời gian để thấy mình thật sự hợp với nó",
};
export const SCENE_HEART_WITH: Record<El, string> = {
  fire: "lòng bạn cũng hứng khởi theo, nên bạn làm được rất nhiều trong thời gian ngắn",
  earth: "lòng bạn cũng thấy yên khi mọi thứ đi đúng nhịp đã tính",
  air: "lòng bạn cũng nhẹ hơn khi có người để trao đổi",
  water: "lòng bạn cũng gắn bó rất nhanh với người và việc ấy",
};
export const SCENE_CHOICE: Record<El, string> = {
  fire: "bạn nghiêng về con đường cho mình tự quyết", earth: "bạn nghiêng về con đường chắc chắn",
  air: "bạn nghiêng về con đường có nhiều điều mới để học", water: "bạn nghiêng về con đường tốt cho người thân",
};
export const SCENE_CHOICE_HEART: Record<El, string> = {
  fire: "lòng bạn lại nôn nóng muốn làm ngay", earth: "lòng bạn lại ngại rời bỏ những gì quen thuộc",
  air: "lòng bạn lại cần một khoảng tự do cho riêng mình", water: "lòng bạn lại lo người thân sẽ buồn",
};

/** What a clash between two points means in practice, by pair. */
export const PULL_NOTE: Record<"LS" | "LM" | "SM", string> = {
  LM: "Vì vậy, cách bạn thể hiện ra ngoài không phải lúc nào cũng cho thấy bạn đang cần gì, và người khác dễ đoán sai điều đó, đôi khi chính bạn cũng vậy. Khi thấy mệt mà không rõ vì sao, hãy thử hỏi: mình đang làm theo phản xạ, hay đang làm điều lòng mình cần?",
  LS: "Vì vậy, ấn tượng đầu tiên người khác có về bạn chưa nói hết điều bạn muốn đi tới, và ai chỉ gặp bạn vài lần dễ đánh giá sai mục tiêu thật của bạn. Bạn sẽ đỡ bị hiểu lầm hơn nếu nói rõ điều mình muốn thay vì chờ người khác tự nhận ra.",
  SM: "Những lựa chọn có chủ đích của bạn và nhu cầu của lòng không phải lúc nào cũng cùng chiều. Quyết định khiến bạn yên lâu dài thường là cái đáp ứng được cả hai, chứ không phải cái bỏ hẳn một bên.",
};

/** When two points share an element: the gain, and what nobody inside you will remind you of. */
export const ALIKE_NOTE: Record<El, string> = {
  fire: "Cái lợi là bạn ít khi phải giằng co với chính mình: nghĩ là làm. Điều cần để ý là khi mọi phần trong bạn cùng chạy nhanh, không phần nào nhắc bạn dừng lại nghỉ, nên hãy để một người bên cạnh hoặc một lịch nghỉ cố định làm việc đó.",
  earth: "Cái lợi là điều bạn làm và điều bạn cần khớp nhau, nên bạn bền hơn nhiều người. Điều cần để ý là khi hoàn cảnh thay đổi, không phần nào trong bạn muốn đổi theo; hãy tập những thay đổi nhỏ trước khi bị buộc phải đổi lớn.",
  air: "Cái lợi là bạn hiểu khá rõ mình và nói ra được điều đó. Điều cần để ý là bạn dễ nghĩ và bàn nhiều hơn làm; một hạn chót cụ thể sẽ giúp ý tưởng thành việc.",
  water: "Cái lợi là bạn sống thật với cảm nhận của mình và người khác cảm được điều đó. Điều cần để ý là khi buồn, mọi phần trong bạn cùng chìm theo; hãy giữ vài thói quen đều đặn để có chỗ bám những lúc ấy.",
};
/** When two points have elements that feed each other (fire with air, earth with water). */
export const FEED_NOTE: Record<"fire-air" | "earth-water", string> = {
  "fire-air": "Hai phần này nuôi nhau: ý tưởng cho bạn hướng đi, còn sự hăng hái giúp ý tưởng thành việc. Điều cần để ý là cả hai đều ưa cái mới, nên bạn dễ bắt đầu nhiều hơn hoàn thành; hãy chọn ít việc hơn và đi tới cùng.",
  "earth-water": "Hai phần này nuôi nhau: sự thực tế giữ cho cảm xúc có chỗ bám, còn sự nhạy cảm giúp những gì bạn xây có hơi ấm. Điều cần để ý là cả hai đều ưa sự quen thuộc, nên bạn dễ ở lại quá lâu ở một chỗ đã chật; thỉnh thoảng hãy tự hỏi điều này còn hợp với mình không.",
};

/** The third point, when it sides with one of the two that pull apart: which way you usually go. */
export const SIDE_NOTE: Record<string, string> = {
  "S:L": "Điều bạn coi trọng cũng nghiêng về cùng phía với cách bạn bước vào việc, nên khi hai bên kéo hai hướng, bạn dễ gạt nhu cầu của lòng sang một bên; đó là chỗ mình mong bạn để ý nhất.",
  "S:M": "Điều bạn coi trọng lại đứng về phía lòng bạn, nên dù phản xạ ban đầu thế nào, cuối cùng bạn thường quay về chọn điều lòng mình cần.",
  "M:L": "Lòng bạn cũng cùng nhịp với cách bạn bước vào việc, nên những lúc vui vẻ, hào hứng, bạn dễ quên mất mục tiêu dài hơn của mình.",
  "M:S": "Lòng bạn đứng về phía điều bạn coi trọng, nên càng đi lâu, bạn càng giống với mục tiêu thật của mình hơn là với ấn tượng ban đầu.",
  "L:S": "Cách bạn bước vào việc cũng cùng chiều với điều bạn coi trọng, nên người ngoài thường chỉ thấy phần ý chí; ít ai đoán được lòng bạn cần gì.",
  "L:M": "Cách bạn bước vào việc lại mang màu của lòng bạn, nên người ngoài dễ thấy bạn đang cảm gì, nhưng khó đoán bạn đang nhắm tới đâu.",
};

/** A clear gap in strength between the Sun and the Moon. */
export const GAP_NOTE = {
  willOverHeart: "Điều đáng chú ý nhất là ý chí của bạn mạnh hơn sức bền cảm xúc. Trong đời thường, điều này hay hiện ra thành những giai đoạn bạn làm rất hăng, rồi tự nhiên thấy cạn, mất hứng mà không hiểu vì sao: ý chí vẫn muốn đi tiếp nhưng lòng đã cần nghỉ. Biết điều đó, bạn sẽ coi việc nghỉ ngơi là một phần của mục tiêu, chứ không phải phần thưởng sau khi xong việc.",
  heartOverWill: "Điều đáng chú ý nhất là lòng bạn vững hơn ý chí khẳng định mình. Bạn chịu đựng tốt, ít khi gục vì cảm xúc và thường là chỗ dựa cho người khác; nhưng khi phải đứng ra đòi điều mình muốn, hay nói rõ đây là lựa chọn của mình, bạn lại ngần ngừ. Sự vững vàng ấy là nền tốt để bạn tập khẳng định mình nhiều hơn, bắt đầu từ những lựa chọn nhỏ bạn tự quyết mà không cần hỏi ý ai.",
};
