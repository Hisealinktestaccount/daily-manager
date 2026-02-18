export interface ParsedResult {
  date?: Date;
  category?: string;
  isAllDay: boolean;
}

export const parseDateTime = (input: string): ParsedResult => {
  const result: ParsedResult = { isAllDay: false };
  const lowerInput = input.toLowerCase();

  const weekDays: { [key: string]: number } = {
    '星期天': 0, '周日': 0, '星期日': 0,
    '星期一': 1, '周一': 1,
    '星期二': 2, '周二': 2,
    '星期三': 3, '周三': 3,
    '星期四': 4, '周四': 4,
    '星期五': 5, '周五': 5,
    '星期六': 6, '周六': 6,
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (lowerInput.includes('今天') || lowerInput.includes('今日')) {
    result.date = new Date(today);
  } else if (lowerInput.includes('明天') || lowerInput.includes('明日')) {
    result.date = new Date(today);
    result.date.setDate(result.date.getDate() + 1);
  } else if (lowerInput.includes('后天')) {
    result.date = new Date(today);
    result.date.setDate(result.date.getDate() + 2);
  } else {
    for (const [dayName, dayIndex] of Object.entries(weekDays)) {
      if (lowerInput.includes(dayName)) {
        result.date = new Date(today);
        const currentDay = result.date.getDay();
        let daysUntil = dayIndex - currentDay;
        if (daysUntil <= 0) daysUntil += 7;
        result.date.setDate(result.date.getDate() + daysUntil);
        break;
      }
    }
  }

  const timePatterns = [
    /(\d{1,2}):(\d{2})\s*(am|pm|上午|下午|晚上)?/i,
    /(\d{1,2})\s*点\s*(\d{1,2})?\s*(am|pm|上午|下午|晚上)?/i,
  ];

  for (const pattern of timePatterns) {
    const match = input.match(pattern);
    if (match) {
      if (!result.date) result.date = new Date(today);
      let hours = parseInt(match[1]);
      const minutes = match[2] ? parseInt(match[2]) : 0;
      const period = match[3]?.toLowerCase();
      if (period === '下午' || period === '晚上' || period === 'pm') {
        if (hours < 12) hours += 12;
      }
      result.date.setHours(hours, minutes, 0, 0);
      result.isAllDay = false;
      break;
    }
  }

  if (result.date && result.isAllDay === false && !input.match(/\d+点|\d+:/)) {
    result.isAllDay = true;
  }

  const categoryKeywords: { [key: string]: string[] } = {
    '运动': ['跑步', '健身', '游泳', '瑜伽', '骑行', '打球', '运动', '锻炼'],
    '工作': ['开会', '报告', '会议', '项目', '任务', '工作', '上班'],
    '学习': ['学习', '读书', '课程', '考试', '背单词', '阅读'],
    '生活': ['购物', '做饭', '清洁', '洗衣', '看医生', '预约'],
  };

  for (const [category, keywords] of Object.entries(categoryKeywords)) {
    if (keywords.some(kw => lowerInput.includes(kw))) {
      result.category = category;
      break;
    }
  }

  return result;
};

export const formatDateDisplay = (date: Date): string => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const targetDate = new Date(date);
  targetDate.setHours(0, 0, 0, 0);

  const diffDays = Math.floor((targetDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return '今天';
  if (diffDays === 1) return '明天';
  if (diffDays === 2) return '后天';
  if (diffDays > 0 && diffDays <= 7) {
    const weekDays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    return weekDays[date.getDay()];
  }
  return `${date.getMonth() + 1}月${date.getDate()}日`;
};

export const formatTimeDisplay = (date: Date, isAllDay: boolean): string => {
  if (isAllDay) return '全天';
  return `${date.getHours()}:${date.getMinutes().toString().padStart(2, '0')}`;
};
