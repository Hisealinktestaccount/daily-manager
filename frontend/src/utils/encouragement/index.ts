export const encouragements: { [key: string]: string[] } = {
  default: [
    "太棒了！又一个目标达成，继续保持！",
    "完成就是进步，你今天真的很棒！",
    "小小的进步，大大的成就，今天的你很优秀！",
    "又完成一项，给自己点个赞！",
    "执行力满分！这就是成长的样子。",
  ],
  work: [
    "工作效率拉满！职场达人就是你！",
    "又一个任务搞定，升职加薪在向你招手！",
    "工作出色，生活才会更精彩！",
    "专业的你，做什么都靠谱！",
    "今日KPI达成，成就感满满！",
  ],
  exercise: [
    "运动打卡成功！你的身体会感谢今天的努力！",
    "汗水浇灌的身体最健康，你做到了！",
    "今日运动目标达成，健康账户又充值了！",
    "自律给你自由，又完成一次打卡！",
    "运动达人认证！继续保持！",
  ],
  learning: [
    "学习让你更强大，今天又进步了一点！",
    "知识就是力量，你的积累终将爆发！",
    "学无止境，你的努力时光都记得！",
    "终身学习者就是你，持续成长！",
    "今天的你，比昨天更优秀！",
  ],
  custom: []
};

export const getRandomEncouragement = (category: string = 'default'): string => {
  const categoryLower = category.toLowerCase();
  let pool = encouragements.default;

  if (categoryLower.includes('工作') || categoryLower === 'work') {
    pool = encouragements.work;
  } else if (categoryLower.includes('运动') || categoryLower === 'exercise') {
    pool = encouragements.exercise;
  } else if (categoryLower.includes('学习') || categoryLower === 'learning') {
    pool = encouragements.learning;
  }

  if (encouragements.custom.length > 0) {
    pool = [...pool, ...encouragements.custom];
  }

  const randomIndex = Math.floor(Math.random() * pool.length);
  return pool[randomIndex];
};

export const addCustomEncouragement = (phrase: string) => {
  if (!encouragements.custom.includes(phrase)) {
    encouragements.custom.push(phrase);
  }
};
