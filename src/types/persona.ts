export interface PersonaTheme {
  bgColor: string
  accentColor: string
  frameColor: string
  titleColor: string
  symbol: string
  sprite: string    // 占位路径，你后续替换真实像素立绘
}

export interface Persona {
  id: string
  name: string
  subtitle: string
  tags: string[]
  isHidden: boolean          // 彩蛋人格
  hiddenCondition?: string   // 彩蛋触发描述（用于 scoreEngine）
  shareTitle: string         // 分享卡片一句话
  description: string
  theme: PersonaTheme
}
