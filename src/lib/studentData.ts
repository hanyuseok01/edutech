export type EmotionLabel = "좋아요" | "보통이에요" | "걱정돼요" | "화나요";

export type RoutineId = "bag" | "homework" | "hello";

export type EmotionRecord = {
  id: string;
  date: string;
  emotion: EmotionLabel;
  completedRoutines: number;
  completedRoutineIds: RoutineId[];
  memo: string;
  teacherView: {
    // 향후 교사용 대시보드 연계 가능: 위험 신호, 주간 흐름, 도움 요청 횟수로 확장합니다.
    riskLevel: "low" | "medium" | "high";
    weeklyEmotionTrend: "stable" | "needsCare" | "improving";
    sosCount: number;
  };
};

export type MissionRecord = {
  id: string;
  date: string;
  missionId: "bus" | "store" | "kiosk";
  missionTitle: string;
  completedSteps: number;
  totalSteps: number;
  rewardBadge: string;
};

export type ChatRecord = {
  id: string;
  date: string;
  scenario: string;
  selectedReplies: string[];
  feedback: string;
};

export type ReadingRecord = {
  id: string;
  date: string;
  storyTitle: string;
  completedSentences: number;
  keywords: string[];
};

export type SosRecord = {
  id: string;
  date: string;
  message: string;
};

export type StudentData = {
  emotions: EmotionRecord[];
  missions: MissionRecord[];
  chats: ChatRecord[];
  readings: ReadingRecord[];
  sos: SosRecord[];
};

export const STORAGE_KEY = "haemil-ieum-student-data-v1";

export const routineItems: Array<{ id: RoutineId; label: string }> = [
  { id: "bag", label: "가방 챙기기" },
  { id: "homework", label: "숙제 확인하기" },
  { id: "hello", label: "선생님께 인사하기" }
];

export const defaultData: StudentData = {
  emotions: [
    {
      id: "seed-emotion-1",
      date: getDateOffset(-1),
      emotion: "걱정돼요",
      completedRoutines: 1,
      completedRoutineIds: ["bag"],
      memo: "버스 안내가 조금 어려웠어요.",
      teacherView: {
        riskLevel: "medium",
        weeklyEmotionTrend: "stable",
        sosCount: 0
      }
    },
    {
      id: "seed-emotion-2",
      date: getDateOffset(-3),
      emotion: "보통이에요",
      completedRoutines: 2,
      completedRoutineIds: ["bag", "homework"],
      memo: "편의점 연습을 해봤어요.",
      teacherView: {
        riskLevel: "low",
        weeklyEmotionTrend: "stable",
        sosCount: 0
      }
    }
  ],
  missions: [
    {
      id: "seed-mission-1",
      date: getDateOffset(-2),
      missionId: "bus",
      missionTitle: "버스 타기",
      completedSteps: 5,
      totalSteps: 5,
      rewardBadge: "첫 버스 미션 성공!"
    }
  ],
  chats: [],
  readings: [],
  sos: []
};

export function getToday() {
  return getDateOffset(0);
}

export function getDateOffset(offset: number) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return date.toISOString().slice(0, 10);
}

export function createId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function readStudentData(): StudentData {
  if (typeof window === "undefined") {
    return defaultData;
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultData));
    return defaultData;
  }

  try {
    return { ...defaultData, ...JSON.parse(raw) } as StudentData;
  } catch {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultData));
    return defaultData;
  }
}

export function writeStudentData(data: StudentData) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function formatRelativeDate(date: string) {
  const today = getToday();
  if (date === today) return "오늘";
  if (date === getDateOffset(-1)) return "어제";
  return date;
}

export function getWeeklyEmotionCounts(records: EmotionRecord[]) {
  const weekDates = new Set(Array.from({ length: 7 }, (_, index) => getDateOffset(-index)));
  return records
    .filter((record) => weekDates.has(record.date))
    .reduce<Record<EmotionLabel, number>>(
      (counts, record) => {
        counts[record.emotion] += 1;
        return counts;
      },
      { 좋아요: 0, 보통이에요: 0, 걱정돼요: 0, 화나요: 0 }
    );
}
