import { describe, expect, it } from "vitest";
import { scoreAnswer, type ScoreState } from "./progress";

const mission = {
  id: "sample",
  questions: [{ answer: 0 }, { answer: 1 }, { answer: 2 }],
};
const empty: ScoreState = {
  points: 0,
  solvedQuestions: [],
  completedMissions: [],
};

describe("scoreAnswer", () => {
  it("does not award points for an incorrect answer", () => {
    const result = scoreAnswer(empty, mission, 0, 1);
    expect(result.correct).toBe(false);
    expect(result.points).toBe(0);
    expect(result.solvedQuestions).toEqual([]);
  });

  it("awards ten points for a correct challenge", () => {
    const result = scoreAnswer(empty, mission, 0, 0);
    expect(result.correct).toBe(true);
    expect(result.pointsEarned).toBe(10);
    expect(result.points).toBe(10);
    expect(result.solvedQuestions).toEqual(["sample:0"]);
  });

  it("adds the completion bonus only on the final unsolved challenge", () => {
    const almostDone: ScoreState = {
      points: 20,
      solvedQuestions: ["sample:0", "sample:1"],
      completedMissions: [],
    };
    const result = scoreAnswer(almostDone, mission, 2, 2);
    expect(result.missionCompletedNow).toBe(true);
    expect(result.pointsEarned).toBe(35);
    expect(result.points).toBe(55);
    expect(result.completedMissions).toEqual(["sample"]);
  });

  it("is idempotent for a challenge already solved", () => {
    const solved: ScoreState = {
      points: 10,
      solvedQuestions: ["sample:0"],
      completedMissions: [],
    };
    const result = scoreAnswer(solved, mission, 0, 0);
    expect(result.alreadySolved).toBe(true);
    expect(result.pointsEarned).toBe(0);
    expect(result.points).toBe(10);
  });

  it("ignores an invalid challenge index", () => {
    const result = scoreAnswer(empty, mission, 9, 0);
    expect(result.correct).toBe(false);
    expect(result.points).toBe(0);
  });
});
