import type { ReactNode } from 'react'
import type { EnvironmentAnswer, HeightAnswer, QuestionOption, UsageAnswer } from '../types'
import ElectricalSafety from '../illustrations/ElectricalSafety'
import HeightMeasure from '../illustrations/HeightMeasure'
import LoadCapacity from '../illustrations/LoadCapacity'

export interface QuestionInfo {
  text: string
  illustration: ReactNode
}

export interface Question<T extends string> {
  id: 'environment' | 'height' | 'usage'
  title: string
  subtitle: string
  options: QuestionOption<T>[]
  info: QuestionInfo
}

export const environmentQuestion: Question<EnvironmentAnswer> = {
  id: 'environment',
  title: 'מהו סוג הפרויקט או סביבת העבודה?',
  subtitle: 'זה עוזר לנו לבחור את החומר הבטוח ביותר עבורך',
  options: [
    { id: 'electrical', emoji: '⚡', title: 'עבודה ליד חשמל', subtitle: 'קרבה לחיווט או קווי מתח' },
    { id: 'heights_roof', emoji: '🏠', title: 'הגעה לגג', subtitle: 'עבודה חיצונית בגובה משמעותי' },
    { id: 'uneven_stairs', emoji: '🪜', title: 'משטח לא ישר', subtitle: 'עבודה בגרם מדרגות' },
    { id: 'attic_access', emoji: '🔺', title: 'גישה לעליית גג', subtitle: 'שימוש קבוע בבית' },
    { id: 'light_home', emoji: '💡', title: 'משימות ביתיות קלות', subtitle: 'ארונות גבוהים, החלפת נורה' },
  ],
  info: {
    text: 'סביבת העבודה מכתיבה את סוג הסולם ואת החומר ממנו הוא עשוי, על מנת למנוע סיכוני חיים. סולם אלומיניום מוליך חשמל, לכן ליד קווי מתח יש להשתמש רק בסולם פיברגלס.',
    illustration: <ElectricalSafety />,
  },
}

export const heightQuestion: Question<HeightAnswer> = {
  id: 'height',
  title: 'מהו גובה העבודה המקסימלי שתצטרך להגיע אליו?',
  subtitle: 'גובה נכון מונע ניסיון "להימתח" יתר על המידה',
  options: [
    { id: 'low', emoji: '📏', title: 'נמוך מאוד', subtitle: 'עד 2.5 מטר' },
    { id: 'medium', emoji: '📐', title: 'בינוני', subtitle: 'עד 3-3.5 מטר' },
    { id: 'high', emoji: '🏗️', title: 'רב', subtitle: 'מעל 4 מטרים ועד גגות' },
  ],
  info: {
    text: '"גובה עבודה" מחושב לפי גובהו הממוצע של אדם (כ-1.75 מ׳) בתוספת המדרגה הבטוחה הגבוהה ביותר שמותר לעמוד עליה. אסור לעמוד על 3 השלבים העליונים בסולם מדרגות, ועל 4 השלבים העליונים בסולם הארכה - כדי למנוע נפילה מניסיון להגיע רחוק מדי (Overreach).',
    illustration: <HeightMeasure />,
  },
}

export const usageQuestion: Question<UsageAnswer> = {
  id: 'usage',
  title: 'האם הסולם מיועד לשימוש ביתי או מסחרי?',
  subtitle: 'קובע את דירוג העומס והבטיחות המתאים',
  options: [
    { id: 'home', emoji: '🏡', title: 'שימוש ביתי', subtitle: 'תחזוקה שוטפת קלה' },
    { id: 'commercial', emoji: '🏭', title: 'שימוש מסחרי / מקצועי', subtitle: 'אתרי בנייה, עבודה יומיומית' },
  ],
  info: {
    text: 'כושר העומס של הסולם (Duty Rating) חייב לכלול את משקל הגוף שלך בתוספת משקל כל הכלים והחומרים שתישא איתך למעלה - כמו פחי צבע או כלי עבודה כבדים.',
    illustration: <LoadCapacity />,
  },
}

export const questions = [environmentQuestion, heightQuestion, usageQuestion] as const
