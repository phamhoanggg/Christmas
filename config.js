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

  // 3 LỰA CHỌN ĐỊA ĐIỂM — Thay tên, địa chỉ và mô tả thật của bạn tại đây
  venues: [
    {
      id: "option-1",
      tag: "Lựa chọn 01",
      icon: "candle",
      name: "Địa điểm 1 (Đang cập nhật)",
      vibe: "Lãng mạn • Ánh nến & rượu vang",
      address: "Địa chỉ sẽ được Santa cập nhật sau",
      description:
        "Không gian ấm cúng dưới ánh nến vàng dịu nhẹ, nhạc Giáng Sinh du dương và thực đơn Âu tinh tế.",
    },
    {
      id: "option-2",
      tag: "Lựa chọn 02",
      icon: "star",
      name: "Địa điểm 2 (Đang cập nhật)",
      vibe: "Ngắm phố đêm • Lung linh ánh đèn",
      address: "Địa chỉ sẽ được Santa cập nhật sau",
      description:
        "Góc nhìn trên cao lung linh sắc đèn đêm đông, gió se lạnh vừa đủ để ngồi sát bên nhau hơn.",
    },
    {
      id: "option-3",
      tag: "Lựa chọn 03",
      icon: "tree",
      name: "Địa điểm 3 (Đang cập nhật)",
      vibe: "Ấm áp • Riêng tư & ngọt ngào",
      address: "Địa chỉ sẽ được Santa cập nhật sau",
      description:
        "Một góc nhỏ ngập tràn không khí lễ hội với cây thông lấp lánh, cacao nóng và những câu chuyện không hồi kết.",
    },
  ],
};
