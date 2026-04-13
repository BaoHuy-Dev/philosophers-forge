// =============================================
// QUIZ DATA — 30 Câu hỏi Triết học Mác-Lênin
// Phép biện chứng duy vật
// =============================================

export const QUIZ_LEVELS = [
  {
    id: 'level1',
    name: 'Khởi Động',
    subtitle: 'Lý thuyết cơ bản',
    icon: '🟢',
    color: '#22c55e',
    bgGradient: 'linear-gradient(135deg, rgba(34,197,94,0.15), rgba(34,197,94,0.03))',
    borderColor: 'rgba(34,197,94,0.4)',
    questions: [
      {
        id: 1,
        question: 'Phép biện chứng duy vật được coi là gì trong hệ thống lý luận Mác-Lênin?',
        options: {
          A: 'Cơ sở hạ tầng của lý luận.',
          B: '"Linh hồn sống" của học thuyết.',
          C: 'Phương pháp luận bổ trợ.',
          D: 'Hệ thống các quy tắc logic.'
        },
        answer: 'B',
        explanation: 'Phép biện chứng duy vật là "linh hồn sống" của chủ nghĩa Mác-Lênin, là phương pháp luận khoa học và cách mạng.'
      },
      {
        id: 2,
        question: 'Nội dung của phép biện chứng duy vật bao gồm mấy quy luật cơ bản?',
        options: {
          A: '2 quy luật.',
          B: '3 quy luật.',
          C: '4 quy luật.',
          D: '5 quy luật.'
        },
        answer: 'B',
        explanation: '3 quy luật: Lượng - Chất, Mâu thuẫn, Phủ định của phủ định.'
      },
      {
        id: 3,
        question: 'Có bao nhiêu cặp phạm trù cơ bản trong phép biện chứng duy vật?',
        options: {
          A: '4 cặp phạm trù.',
          B: '5 cặp phạm trù.',
          C: '6 cặp phạm trù.',
          D: '7 cặp phạm trù.'
        },
        answer: 'C',
        explanation: '6 cặp: Cái riêng - Cái chung; Nguyên nhân - Kết quả; Tất nhiên - Ngẫu nhiên; Nội dung - Hình thức; Bản chất - Hiện tượng; Khả năng - Hiện thực.'
      },
      {
        id: 4,
        question: 'Phạm trù nào chỉ tổng hợp các mặt, mối liên hệ tất nhiên, ổn định bên trong sự vật?',
        options: {
          A: 'Hiện tượng.',
          B: 'Hình thức.',
          C: 'Nội dung.',
          D: 'Bản chất.'
        },
        answer: 'D',
        explanation: 'Bản chất là tổng hợp tất cả các mặt, mối liên hệ tất nhiên, tương đối ổn định bên trong sự vật.'
      },
      {
        id: 5,
        question: 'Hiện tượng là gì?',
        options: {
          A: 'Là những đặc điểm không ổn định của sự vật.',
          B: 'Là sự biểu hiện của bản chất ra bên ngoài.',
          C: 'Là tổng hợp các yếu tố cấu thành sự vật.',
          D: 'Là những cái ngẫu nhiên xảy ra.'
        },
        answer: 'B',
        explanation: 'Hiện tượng là sự biểu hiện ra bên ngoài của bản chất.'
      },
      {
        id: 6,
        question: 'Cái chưa có, chưa tới nhưng sẽ tới khi có điều kiện thích hợp gọi là gì?',
        options: {
          A: 'Hiện thực.',
          B: 'Ngẫu nhiên.',
          C: 'Khả năng.',
          D: 'Kết quả.'
        },
        answer: 'C',
        explanation: 'Khả năng là cái chưa có, chưa tới nhưng sẽ tới khi có các điều kiện thích hợp.'
      },
      {
        id: 7,
        question: 'Cái đang tồn tại thực sự được gọi là gì?',
        options: {
          A: 'Hiện thực.',
          B: 'Bản chất.',
          C: 'Tất nhiên.',
          D: 'Khả năng.'
        },
        answer: 'A',
        explanation: 'Hiện thực là tất cả những gì đang tồn tại thực sự.'
      },
      {
        id: 8,
        question: 'Quy luật nào chỉ ra cách thức của sự vận động và phát triển?',
        options: {
          A: 'Quy luật mâu thuẫn.',
          B: 'Quy luật chuyển hóa từ những sự thay đổi về lượng thành những sự thay đổi về chất và ngược lại.',
          C: 'Quy luật phủ định của phủ định.',
          D: 'Quy luật về sự phù hợp của quan hệ sản xuất.'
        },
        answer: 'B',
        explanation: 'Quy luật Lượng - Chất chỉ ra cách thức của sự vận động và phát triển.'
      },
      {
        id: 9,
        question: 'Quy luật nào được coi là "hạt nhân" của phép biện chứng?',
        options: {
          A: 'Quy luật lượng - chất.',
          B: 'Quy luật phủ định của phủ định.',
          C: 'Quy luật thống nhất và đấu tranh giữa các mặt đối lập (mâu thuẫn).',
          D: 'Quy luật về mối liên hệ phổ biến.'
        },
        answer: 'C',
        explanation: 'Quy luật mâu thuẫn là "hạt nhân" của phép biện chứng duy vật.'
      },
      {
        id: 10,
        question: 'Quy luật nào chỉ ra khuynh hướng của sự phát triển (tiến lên theo đường xoáy ốc)?',
        options: {
          A: 'Quy luật phủ định của phủ định.',
          B: 'Quy luật mâu thuẫn.',
          C: 'Quy luật lượng - chất.',
          D: 'Quy luật từ hiện thực đến khả năng.'
        },
        answer: 'A',
        explanation: 'Quy luật phủ định của phủ định chỉ ra khuynh hướng phát triển tiến lên theo đường xoáy ốc.'
      }
    ]
  },
  {
    id: 'level2',
    name: 'Vượt Chướng Ngại',
    subtitle: 'Thông hiểu',
    icon: '🟡',
    color: '#eab308',
    bgGradient: 'linear-gradient(135deg, rgba(234,179,8,0.15), rgba(234,179,8,0.03))',
    borderColor: 'rgba(234,179,8,0.4)',
    questions: [
      {
        id: 11,
        question: 'Trong quy luật Lượng - Chất, "Điểm nút" là gì?',
        options: {
          A: 'Khoảng giới hạn mà sự thay đổi về lượng chưa làm chất đổi.',
          B: 'Thời điểm mà sự thay đổi về lượng dẫn đến sự thay đổi về chất.',
          C: 'Sự kết thúc hoàn toàn một quá trình vận động.',
          D: 'Trạng thái đứng im tương đối của sự vật.'
        },
        answer: 'B',
        explanation: 'Điểm nút là thời điểm mà tại đó sự tích lũy về lượng đã đủ để làm thay đổi về chất.'
      },
      {
        id: 12,
        question: 'Sự thay đổi về chất diễn ra thông qua cái gì?',
        options: {
          A: 'Sự tích lũy dần dần về lượng.',
          B: 'Bước nhảy.',
          C: 'Sự phủ định sạch trơn cái cũ.',
          D: 'Sự vận động đứng im.'
        },
        answer: 'B',
        explanation: 'Bước nhảy là sự thay đổi căn bản về chất của sự vật do sự tích lũy về lượng đạt tới điểm nút.'
      },
      {
        id: 13,
        question: 'Theo quy luật phủ định của phủ định, sự phát triển diễn ra theo hình dạng nào?',
        options: {
          A: 'Đường thẳng đi lên.',
          B: 'Đường tròn khép kín.',
          C: 'Đường xoáy trôn ốc.',
          D: 'Đường gấp khúc.'
        },
        answer: 'C',
        explanation: 'Sự phát triển diễn ra theo đường xoáy trôn ốc — kế thừa, tiến lên, nhưng dường như quay lại.'
      },
      {
        id: 14,
        question: 'Bản chất và hiện tượng có bao giờ tách rời nhau không?',
        options: {
          A: 'Có, chúng tồn tại độc lập ở những không gian khác nhau.',
          B: 'Không, bản chất luôn bộc lộ qua hiện tượng và hiện tượng là biểu hiện của bản chất.',
          C: 'Chỉ tách rời khi sự vật chưa phát triển hoàn thiện.',
          D: 'Có, vì bản chất là cái bên trong còn hiện tượng là cái bên ngoài.'
        },
        answer: 'B',
        explanation: 'Bản chất và hiện tượng thống nhất biện chứng, không tách rời nhau.'
      },
      {
        id: 15,
        question: 'Vì sao con người có thể nhận thức được bản chất của sự vật?',
        options: {
          A: 'Thông qua quan sát trực tiếp bằng mắt thường.',
          B: 'Thông qua tư duy trừu tượng và tổng kết thực tiễn.',
          C: 'Nhờ vào trực giác tâm linh.',
          D: 'Bản chất tự phơi bày mà không cần suy luận.'
        },
        answer: 'B',
        explanation: 'Con người nhận thức bản chất qua tư duy trừu tượng, tổng kết thực tiễn, phân tích hiện tượng.'
      },
      {
        id: 16,
        question: 'Động lực bên trong của sự phát triển theo quy luật mâu thuẫn là gì?',
        options: {
          A: 'Sự can thiệp của các yếu tố bên ngoài.',
          B: 'Sự thống nhất và đấu tranh của các mặt đối lập.',
          C: 'Sự dung hòa hoàn toàn các mâu thuẫn.',
          D: 'Sự tiêu biến của các mặt đối lập.'
        },
        answer: 'B',
        explanation: 'Sự thống nhất và đấu tranh giữa các mặt đối lập tạo nên động lực bên trong của mọi sự phát triển.'
      },
      {
        id: 17,
        question: 'Một sự vật có thể có nhiều khả năng khác nhau không?',
        options: {
          A: 'Không, mỗi sự vật chỉ có duy nhất một khả năng phát triển.',
          B: 'Có, tùy thuộc vào các điều kiện khách quan và chủ quan cụ thể.',
          C: 'Chỉ có khả năng khi con người tác động vào.',
          D: 'Khả năng là do sự may rủi quyết định.'
        },
        answer: 'B',
        explanation: 'Sự vật có thể có nhiều khả năng, khả năng nào biến thành hiện thực phụ thuộc điều kiện cụ thể.'
      },
      {
        id: 18,
        question: 'Khi chất mới ra đời, nó có tác động lại lượng không?',
        options: {
          A: 'Không, lượng chỉ đóng vai trò quyết định chất.',
          B: 'Có, nó quy định một quy mô và tốc độ phát triển mới cho lượng.',
          C: 'Chỉ tác động khi chất mới đó yếu hơn chất cũ.',
          D: 'Có, nó làm cho lượng biến mất hoàn toàn.'
        },
        answer: 'B',
        explanation: 'Chất mới ra đời sẽ tác động trở lại lượng — quy định quy mô và tốc độ phát triển mới.'
      }
    ]
  },
  {
    id: 'level3',
    name: 'Về Đích',
    subtitle: 'Vận dụng & Ca dao tục ngữ',
    icon: '🔴',
    color: '#ef4444',
    bgGradient: 'linear-gradient(135deg, rgba(239,68,68,0.15), rgba(239,68,68,0.03))',
    borderColor: 'rgba(239,68,68,0.4)',
    questions: [
      {
        id: 19,
        question: 'Câu tục ngữ "Nước chảy đá mòn" thể hiện quy luật nào?',
        options: {
          A: 'Quy luật mâu thuẫn.',
          B: 'Quy luật lượng - chất.',
          C: 'Quy luật phủ định của phủ định.',
          D: 'Quy luật về sự phù hợp của quan hệ sản xuất.'
        },
        answer: 'B',
        explanation: '"Nước chảy đá mòn" — sự tích lũy liên tục về lượng (nước chảy) sẽ dẫn đến thay đổi về chất (đá mòn).'
      },
      {
        id: 20,
        question: 'Thành ngữ "Ếch ngồi đáy giếng" là biểu hiện của phương pháp tư duy nào?',
        options: {
          A: 'Tư duy biện chứng.',
          B: 'Tư duy logic.',
          C: 'Tư duy siêu hình.',
          D: 'Tư duy trừu tượng.'
        },
        answer: 'C',
        explanation: 'Tư duy siêu hình — nhìn nhận sự vật trong trạng thái cô lập, phiến diện, không thấy được bức tranh toàn cảnh.'
      },
      {
        id: 21,
        question: 'Câu "Không có lửa sao có khói" thể hiện cặp phạm trù nào?',
        options: {
          A: 'Cái riêng và cái chung.',
          B: 'Nguyên nhân và kết quả.',
          C: 'Nội dung và hình thức.',
          D: 'Khả năng và hiện thực.'
        },
        answer: 'B',
        explanation: 'Lửa là nguyên nhân, khói là kết quả — thể hiện cặp phạm trù Nguyên nhân - Kết quả.'
      },
      {
        id: 22,
        question: 'Việc một học sinh ôn thi chăm chỉ, tích lũy kiến thức mỗi ngày là biểu hiện của sự tích lũy về mặt nào?',
        options: {
          A: 'Tích lũy về lượng.',
          B: 'Thay đổi về chất.',
          C: 'Thực hiện bước nhảy.',
          D: 'Phủ định cái cũ.'
        },
        answer: 'A',
        explanation: 'Việc học mỗi ngày là sự tích lũy dần dần về lượng (kiến thức) — chưa thay đổi chất (vẫn là học sinh).'
      },
      {
        id: 23,
        question: 'Khi bạn từ "Học sinh" trở thành "Sinh viên", xét theo quy luật lượng - chất, bạn đã thực hiện điều gì?',
        options: {
          A: 'Tích lũy về lượng.',
          B: 'Điểm nút.',
          C: 'Bước nhảy.',
          D: 'Độ.'
        },
        answer: 'C',
        explanation: 'Từ "Học sinh" → "Sinh viên" là một bước nhảy — sự thay đổi căn bản về chất.'
      },
      {
        id: 24,
        question: 'Tại sao khi giải quyết vấn đề, ta không nên "Trông mặt mà bắt hình dong"?',
        options: {
          A: 'Vì hiện tượng luôn luôn đối lập với bản chất.',
          B: 'Vì hiện tượng có thể không phản ánh đúng bản chất (giả tượng).',
          C: 'Vì bản chất không bao giờ bộc lộ ra bên ngoài.',
          D: 'Vì hiện tượng là cái ổn định, bản chất là cái hay thay đổi.'
        },
        answer: 'B',
        explanation: 'Hiện tượng đôi khi không phản ánh đúng bản chất (giả tượng), nên cần phân tích sâu.'
      },
      {
        id: 25,
        question: 'Để biến "Khả năng" (ví dụ: đậu đại học) thành "Hiện thực", con người cần gì?',
        options: {
          A: 'Chỉ cần sự may mắn ngẫu nhiên.',
          B: 'Chỉ cần điều kiện khách quan thuận lợi.',
          C: 'Chỉ cần nỗ lực chủ quan của bản thân.',
          D: 'Điều kiện khách quan và nỗ lực (nhân tố) chủ quan.'
        },
        answer: 'D',
        explanation: 'Biến khả năng thành hiện thực cần kết hợp cả điều kiện khách quan lẫn nỗ lực chủ quan.'
      },
      {
        id: 26,
        question: '"Học đi đôi với hành" phản ánh quan điểm nào về mối quan hệ giữa nhận thức và thực tiễn?',
        options: {
          A: 'Nhận thức là cái có trước, quyết định thực tiễn.',
          B: 'Thực tiễn là cơ sở, động lực và tiêu chuẩn của chân lý.',
          C: 'Lý luận có thể tồn tại độc lập không cần thực tiễn.',
          D: 'Thực tiễn chỉ là công cụ để minh họa cho lý luận.'
        },
        answer: 'B',
        explanation: 'Thực tiễn là cơ sở, động lực, mục đích và tiêu chuẩn của chân lý — "Học đi đôi với hành".'
      },
      {
        id: 27,
        question: '"Dĩ hòa vi quý" (né tránh đấu tranh) vi phạm yêu cầu nào của quy luật mâu thuẫn?',
        options: {
          A: 'Mâu thuẫn là nguồn gốc và động lực của sự phát triển.',
          B: 'Các mặt đối lập luôn luôn bài trừ nhau.',
          C: 'Thống nhất là trạng thái duy nhất của mâu thuẫn.',
          D: 'Sự phát triển là một đường thẳng tắp.'
        },
        answer: 'A',
        explanation: 'Đấu tranh giữa các mặt đối lập là động lực phát triển. Né tránh đấu tranh = cản trở phát triển.'
      },
      {
        id: 28,
        question: '"Phủ định sạch trơn" (không kế thừa cái tốt của cái cũ) là biểu hiện của loại phủ định nào?',
        options: {
          A: 'Phủ định biện chứng.',
          B: 'Phủ định của phủ định.',
          C: 'Phủ định siêu hình.',
          D: 'Phủ định khách quan.'
        },
        answer: 'C',
        explanation: 'Phủ định siêu hình coi phủ định là sự chấm dứt hoàn toàn sự phát triển, không kế thừa.'
      },
      {
        id: 29,
        question: 'Một người có ý tưởng kinh doanh rất hay nhưng không thực hiện thì ý tưởng đó mãi ở phạm trù nào?',
        options: {
          A: 'Hiện thực.',
          B: 'Khả năng.',
          C: 'Kết quả.',
          D: 'Tất nhiên.'
        },
        answer: 'B',
        explanation: 'Ý tưởng chưa thực hiện mãi chỉ là "khả năng" — chưa chuyển hóa thành "hiện thực".'
      },
      {
        id: 30,
        question: 'Trong tình yêu, việc đột ngột thay đổi thái độ sau một thời gian dài tích lũy mâu thuẫn nhỏ được gọi là gì?',
        options: {
          A: 'Độ.',
          B: 'Điểm nút.',
          C: 'Bước nhảy.',
          D: 'Lượng.'
        },
        answer: 'C',
        explanation: 'Sự "đột ngột thay đổi" là bước nhảy — kết quả của quá trình tích lũy lượng đạt đến điểm nút.'
      }
    ]
  }
];
