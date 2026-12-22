/**
 * CẤU HÌNH THIỆP MỜI GIÁNG SINH
 * Bạn chỉ cần chỉnh sửa thông tin trong file này (đặc biệt là mục `venues`)
 * là giao diện thiệp sẽ tự động cập nhật!
 */
const INVITATION_CONFIG = {
  // Cách xưng hô
  sender: "Santa",
  recipient: "Công chúa",

  // Username Telegram nhận câu trả lời trực tiếp (từ t.me/<username>)
  telegramUsername: "hoangpv1804",

  // (Tùy chọn) Gửi thông báo ngầm tự động về Telegram ngay khi Công chúa bấm xác nhận:
  // Điền Bot Token (từ @BotFather) và Chat ID của bạn (từ @userinfobot) nếu muốn dùng
  telegramBotToken: "",
  telegramChatId: "",

  // Nhạc nền Giáng Sinh:
  // Để trống "" để dùng bản hòa tấu "Silent Night" ấm cúng tích hợp sẵn,
  // hoặc điền tên file MP3 bạn chép vào thư mục C:\Christmas (ví dụ: "noel.mp3")
  customMusicUrl: "",

  // Thông tin thời gian
  eventDateISO: "2026-12-24T19:00:00+07:00",
  dateDisplay: "Thứ Năm, 24/12/2026",
  dateSubtext: "Đêm Giáng Sinh",
  timeDisplay: "19:00",
  timeSubtext: "Santa sẽ đến đón",
  dressCode: "Thật ấm áp & rạng rỡ",

  // Lời mời
  envelopeTitle: "Thư Mời Đêm Giáng Sinh",
  envelopeSubtitle: "Gửi riêng Công chúa của Santa",
  greeting: "Gửi Công chúa,",
  message:
    "Giáng Sinh năm nay, giữa bầu trời đêm đông se lạnh và ánh đèn vàng lấp lánh, điều Santa mong muốn nhất là được nắm tay Công chúa tận hưởng một buổi tối thật ấm áp và đáng nhớ. Công chúa hãy chọn một điểm hẹn mà mình thích nhất bên dưới nhé!",

  // 3 LỰA CHỌN ĐỊA ĐIỂM
  venues: [
    {
      id: "option-1",
      tag: "Lựa chọn 01",
      icon: "candle",
      name: "CTaste Restaurant — Classyc Hàng Thùng",
      vibe: "Tầng 10 Phố Cổ • Ánh nến & ẩm thực tinh tế",
      address: "Tầng 10, Classyc Hotel, 07–09 Hàng Thùng, Hoàn Kiếm, Hà Nội",
      description:
        "Không gian sang trọng trên cao giữa lòng Phố Cổ, ánh đèn vàng ấm áp và thực đơn tối lãng mạn cho đêm Giáng Sinh.",
    },
    {
      id: "option-2",
      tag: "Lựa chọn 02",
      icon: "star",
      name: "Maison Sens",
      vibe: "Biệt thự Pháp cổ • Buffet thịnh soạn & lung linh",
      address: "61 Trần Hưng Đạo, Hoàn Kiếm, Hà Nội",
      description:
        "Không gian biệt thự cổ điển rực rỡ sắc lễ hội với tiệc buffet đa dạng từ hải sản đến món Âu – Á hấp dẫn.",
    },
    {
      id: "option-3",
      tag: "Lựa chọn 03",
      icon: "tree",
      name: "Nấu ăn tại nhà",
      vibe: "Ấm áp • Riêng tư chỉ hai chúng ta",
      address: "Góc bếp nhỏ ấm cúng của hai đứa",
      description:
        "Cùng nhau đi chợ, tự tay nấu những món cả hai thích, mở nhạc Noel nhẹ nhàng và tận hưởng một buổi tối thật bình yên.",
    },
  ],
};
