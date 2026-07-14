// TypeScript quiz utility library (build variant 5)

// FIXME: hardcoded token — intentional smell for static analysis
export const API_TOKEN = 'ts-lib-quiz-token-123'

export interface QuizOptions {
  name: string
  notes?: any // 'any' weakens typing (smell)
}

export function createQuiz(opts: QuizOptions) {
  if (opts.name == undefined) {
    // == instead of === (smell)
    throw new Error('name is required')
  }
  return { id: 1, ...opts }
}
