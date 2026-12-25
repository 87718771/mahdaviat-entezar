export type ScoreState = {
  points: number;
  solvedQuestions: string[];
  completedMissions: string[];
};

export type QuizMission = {
  id: string;
  questions: { answer: number }[];
};

export type ScoreResult = ScoreState & {
  correct: boolean;
  alreadySolved: boolean;
  pointsEarned: number;
  missionCompletedNow: boolean;
};

/** Pure, idempotent scoring for a single-choice mission challenge. */
export function scoreAnswer(
  state: ScoreState,
  mission: QuizMission,
  questionIndex: number,
  choice: number
): ScoreResult {
  const question = mission.questions[questionIndex];
  if (!question) {
    return {
      ...state,
      correct: false,
      alreadySolved: false,
      pointsEarned: 0,
      missionCompletedNow: false,
    };
  }

  const key = `${mission.id}:${questionIndex}`;
  if (state.solvedQuestions.includes(key)) {
    return {
      ...state,
      correct: true,
      alreadySolved: true,
      pointsEarned: 0,
      missionCompletedNow: false,
    };
  }
  if (question.answer !== choice) {
    return {
      ...state,
      correct: false,
      alreadySolved: false,
      pointsEarned: 0,
      missionCompletedNow: false,
    };
  }

  const solvedQuestions = [...state.solvedQuestions, key];
  const allSolved = mission.questions.every((_, index) =>
    solvedQuestions.includes(`${mission.id}:${index}`)
  );
  const missionCompletedNow =
    allSolved && !state.completedMissions.includes(mission.id);
  const pointsEarned = 10 + (missionCompletedNow ? 25 : 0);

  return {
    points: state.points + pointsEarned,
    solvedQuestions,
    completedMissions: missionCompletedNow
      ? [...state.completedMissions, mission.id]
      : state.completedMissions,
    correct: true,
    alreadySolved: false,
    pointsEarned,
    missionCompletedNow,
  };
}
