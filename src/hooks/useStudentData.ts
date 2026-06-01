"use client";

import { useEffect, useMemo, useState } from "react";
import {
  createId,
  getToday,
  readStudentData,
  type ChatRecord,
  type EmotionLabel,
  type EmotionRecord,
  type MissionRecord,
  type ReadingRecord,
  type RoutineId,
  type SosRecord,
  type StudentData,
  writeStudentData
} from "@/lib/studentData";

export function useStudentData() {
  const [data, setData] = useState<StudentData | null>(null);

  useEffect(() => {
    setData(readStudentData());
  }, []);

  const saveData = (nextData: StudentData) => {
    setData(nextData);
    writeStudentData(nextData);
  };

  const actions = useMemo(
    () => ({
      saveEmotion(input: {
        emotion: EmotionLabel;
        completedRoutineIds: RoutineId[];
        memo: string;
      }) {
        if (!data) return;
        const today = getToday();
        const nextRecord: EmotionRecord = {
          id: createId("emotion"),
          date: today,
          emotion: input.emotion,
          completedRoutines: input.completedRoutineIds.length,
          completedRoutineIds: input.completedRoutineIds,
          memo: input.memo,
          teacherView: {
            // 향후 교사용 대시보드에서 주간 감정 흐름과 도움 요청 신호로 확장할 수 있습니다.
            riskLevel: input.emotion === "걱정돼요" || input.emotion === "화나요" ? "medium" : "low",
            weeklyEmotionTrend: "stable",
            sosCount: data.sos.filter((record) => record.date === today).length
          }
        };
        saveData({
          ...data,
          emotions: [nextRecord, ...data.emotions.filter((record) => record.date !== today)]
        });
      },
      saveMission(record: Omit<MissionRecord, "id" | "date">) {
        if (!data) return;
        saveData({
          ...data,
          missions: [{ id: createId("mission"), date: getToday(), ...record }, ...data.missions]
        });
      },
      saveChat(record: Omit<ChatRecord, "id" | "date">) {
        if (!data) return;
        saveData({
          ...data,
          chats: [{ id: createId("chat"), date: getToday(), ...record }, ...data.chats]
        });
      },
      saveReading(record: Omit<ReadingRecord, "id" | "date">) {
        if (!data) return;
        saveData({
          ...data,
          readings: [{ id: createId("reading"), date: getToday(), ...record }, ...data.readings]
        });
      },
      saveSos(message: string) {
        if (!data) return;
        const record: SosRecord = { id: createId("sos"), date: getToday(), message };
        saveData({ ...data, sos: [record, ...data.sos] });
      }
    }),
    [data]
  );

  return { data, ...actions };
}
