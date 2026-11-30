import { Question, Subject, Topic } from "../types/quizora";
import { SUBJECTS, TOPICS } from "./curriculumCore";
import { QUESTIONS_PART_1 } from "./questionsPart1";
import { QUESTIONS_PART_2 } from "./questionsPart2";
import { QUESTIONS_PART_3 } from "./questionsPart3";

export { SUBJECTS, TOPICS };

export const BASE_QUESTIONS: Question[] = [
  ...QUESTIONS_PART_1,
  ...QUESTIONS_PART_2,
  ...QUESTIONS_PART_3,
];

export const SUBJECT_MAP: Record<string, Subject> = Object.fromEntries(
  SUBJECTS.map((s) => [s.id, s]),
);

export const TOPIC_MAP: Record<string, Topic> = Object.fromEntries(
  TOPICS.map((t) => [t.id, t]),
);

export function getTopicsBySubject(subjectId: string): Topic[] {
  return TOPICS.filter((t) => t.subjectId === subjectId);
}
