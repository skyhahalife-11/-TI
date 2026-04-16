export type PersonaId =
  | 'chenze' | 'wanzhu' | 'guitar' | 'huchenfeng'
  | 'kaoyan' | 'tafi' | 'feng' | 'yangdaniu'
  | 'laoba' | 'sakee'

export interface OptionWeights {
  [personaId: string]: number
}

export interface QuizOption {
  id: string       // 'A' | 'B' | 'C' | 'D' | 'E'
  text: string
  weights: OptionWeights
  // 彩蛋标记：命中此选项算一次彩蛋特征（laoba / sakee 需要累计 3 次）
  easterTag?: 'laoba' | 'sakee'
}

export interface Question {
  id: string       // 'q001' ...
  title: string
  options: QuizOption[]
}
