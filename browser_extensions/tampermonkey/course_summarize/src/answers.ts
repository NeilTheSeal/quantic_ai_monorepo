// Answer key for ungraded lessons, built from each frame's `tutor_bot_description`, or from
// its components when the API leaves that out.
//
// Graded content is excluded: a lesson goes in only when the API says `assessment: false` and
// `test: false` and its course isn't an `exam`. A missing flag counts as graded. As a second
// guard, titles that name graded formats (SmartCase, exam, assessment) are skipped too.

import { readStreams } from "./capture.ts";

export interface ChallengeKey {
  /** What the challenge asks about (a card's prompt), when there is one. */
  prompt: string | null;
  /** Text of every correct answer. */
  correct: string[];
}

export interface FrameKey {
  instructions: string | null;
  challenges: ChallengeKey[];
  /**
   * Answer component ids safe to highlight: correct in every challenge they appear in. In
   * "this or that" and matching frames one answer pool serves several cards with different
   * correct answers, so those ids are left to the panel.
   */
  highlightIds: string[];
}

export interface AnswerKey {
  /** Frame id → key, for ungraded lessons. */
  keys: Map<string, FrameKey>;
  /** Frame ids of every graded or unflagged lesson in the response. */
  gradedFrameIds: string[];
}

type JsonObject = Record<string, unknown>;

const GRADED_TITLE = /\bsmart\s*cases?\b|\bexams?\b|\bassessments?\b/i;

function isObject(value: unknown): value is JsonObject {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function text(value: unknown): string | null {
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : null;
}

/** `isn\'t` → `isn't`: user-input answers arrive with backslash-escaped quotes. Other
 * backslashes (`\n` in a line of Python) are left alone. */
export function unescapeAnswer(value: string): string {
  return value.replace(/\\(['"])/g, "$1");
}

function readFrame(description: JsonObject): FrameKey {
  const challenges: ChallengeKey[] = [];
  const correctIn = new Map<string, number>();
  const seenIn = new Map<string, number>();

  const rawChallenges = Array.isArray(description.challenges) ? description.challenges : [];
  for (const challenge of rawChallenges) {
    if (!isObject(challenge)) continue;
    const correct: string[] = [];
    const typed = text(challenge.correct_answer_text);
    if (typed !== null) correct.push(unescapeAnswer(typed));
    const answers = Array.isArray(challenge.answers) ? challenge.answers : [];
    for (const answer of answers) {
      if (!isObject(answer) || typeof answer.id !== "string") continue;
      seenIn.set(answer.id, (seenIn.get(answer.id) ?? 0) + 1);
      if (answer.is_correct === true) {
        correctIn.set(answer.id, (correctIn.get(answer.id) ?? 0) + 1);
        correct.push(text(answer.text) ?? "(image answer)");
      }
    }
    // Card prompts ("this or that", matching). A fill-in blank's `blank_text` is the answer
    // itself, so it isn't a prompt.
    if (correct.length > 0) challenges.push({ prompt: text(challenge.prompt_text), correct });
  }

  const highlightIds = [...correctIn].filter(([id, n]) => seenIn.get(id) === n).map(([id]) => id);
  return { instructions: text(description.instructions), challenges, highlightIds };
}

/** Last segment of a `ComponentizedFrame.X` type. */
function componentType(component: JsonObject): string {
  return typeof component.component_type === "string"
    ? (component.component_type.split(".").at(-1) ?? "")
    : "";
}

function stringArray(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((v): v is string => typeof v === "string") : [];
}

/**
 * The same key, read from the frame's component graph. Some lessons arrive without
 * `tutor_bot_description`; their answers are only here:
 * `Challenges.challenge_ids` → challenge → `validator_id` → `ChallengeValidator`
 * → `expected_answer_matcher_ids` → `SimilarToSelectableAnswer` (an answer button) or
 * `MatchesExpectedText` (a typed answer).
 */
export function readFrameComponents(rawComponents: unknown): FrameKey {
  const byId = new Map<string, JsonObject>();
  for (const component of Array.isArray(rawComponents) ? rawComponents : []) {
    if (isObject(component) && typeof component.id === "string") {
      byId.set(component.id, component);
    }
  }
  const textOf = (id: unknown): string | null => {
    if (typeof id !== "string") return null;
    const component = byId.get(id);
    return component === undefined ? null : text(component.text);
  };

  // Card prompts by challenge id: tiles, matching buttons, and "this or that" cards (an
  // overlay whose text is the prompt, holding the challenge's blank).
  const prompts = new Map<string, string>();
  for (const component of byId.values()) {
    const type = componentType(component);
    if (type === "TilePrompt" || type === "MatchingChallengeButton") {
      const prompt = textOf(component.text_id);
      if (typeof component.challenge_id === "string" && prompt !== null) {
        prompts.set(component.challenge_id, prompt);
      }
    } else if (type === "InteractiveCards") {
      for (const overlayId of stringArray(component.overlay_ids)) {
        const overlay = byId.get(overlayId);
        const prompt = overlay === undefined ? null : textOf(overlay.text_id);
        if (overlay === undefined || prompt === null) continue;
        for (const blankId of stringArray(overlay.overlay_component_ids)) {
          const challengeId = byId.get(blankId)?.challenge_id;
          if (typeof challengeId === "string") prompts.set(challengeId, prompt);
        }
      }
    }
  }

  const challenges: ChallengeKey[] = [];
  const correctIn = new Map<string, number>();
  const seenIn = new Map<string, number>();
  const challengeIds = [...byId.values()]
    .filter((component) => componentType(component) === "Challenges")
    .flatMap((component) => stringArray(component.challenge_ids));

  for (const challengeId of challengeIds) {
    const challenge = byId.get(challengeId);
    if (challenge === undefined) continue;
    const validator = byId.get(
      typeof challenge.validator_id === "string" ? challenge.validator_id : "",
    );
    const correct: string[] = [];
    const correctIds = new Set<string>();
    for (const matcherId of stringArray(validator?.expected_answer_matcher_ids)) {
      const matcher = byId.get(matcherId);
      if (matcher === undefined) continue;
      const type = componentType(matcher);
      if (type === "MatchesExpectedText") {
        const typed = text(matcher.expectedText);
        if (typed !== null) correct.push(unescapeAnswer(typed));
      } else if (type === "SimilarToSelectableAnswer" && typeof matcher.answer_id === "string") {
        correctIds.add(matcher.answer_id);
      }
    }
    // Every answer the challenge offers, in button order, so ids shared across cards can be
    // counted and the panel lists answers in the order they appear.
    const listId = challenge.answer_list_id;
    const offered = new Set(
      stringArray(typeof listId === "string" ? byId.get(listId)?.answer_ids : undefined),
    );
    for (const id of correctIds) offered.add(id);
    for (const id of offered) {
      seenIn.set(id, (seenIn.get(id) ?? 0) + 1);
      if (!correctIds.has(id)) continue;
      correctIn.set(id, (correctIn.get(id) ?? 0) + 1);
      correct.push(textOf(byId.get(id)?.text_id) ?? "(image answer)");
    }
    if (correct.length > 0) challenges.push({ prompt: prompts.get(challengeId) ?? null, correct });
  }

  const highlightIds = [...correctIn].filter(([id, n]) => seenIn.get(id) === n).map(([id]) => id);
  return { instructions: null, challenges, highlightIds };
}

/** Answer keys for the ungraded lessons with content in a lesson_streams body. */
export function buildAnswerKey(body: unknown): AnswerKey {
  const result: AnswerKey = { keys: new Map(), gradedFrameIds: [] };
  for (const stream of readStreams(body)) {
    const gradedCourse = stream.raw.exam !== false || GRADED_TITLE.test(stream.title);
    for (const lesson of stream.lessons) {
      if (lesson.frames === null) continue;
      const graded =
        gradedCourse ||
        lesson.raw.assessment !== false ||
        lesson.raw.test !== false ||
        GRADED_TITLE.test(lesson.title);
      for (const frame of lesson.frames) {
        if (!isObject(frame) || typeof frame.id !== "string") continue;
        if (graded) {
          result.gradedFrameIds.push(frame.id);
          continue;
        }
        const description = frame.tutor_bot_description;
        const frameKey = isObject(description)
          ? readFrame(description)
          : readFrameComponents(frame.components);
        if (frameKey.challenges.length > 0) result.keys.set(frame.id, frameKey);
      }
    }
  }
  return result;
}
