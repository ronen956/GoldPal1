import type { Answers } from '../types'

export interface Recommendation {
  title: string
  ladderType: string
  material: string
  materialReason: string
  typeReason: string
  standard: string
  standardLabel: string
  standardReason: string
  reasons: string[]
  warning?: string
}

export function getRecommendation(answers: Answers): Recommendation | null {
  const { environment, height, usage } = answers
  if (!environment || !height || !usage) return null

  const reasons: string[] = []
  let warning: string | undefined

  // 1. Material selection
  let material: string
  let materialReason: string
  if (environment === 'electrical') {
    material = 'פיברגלס (Fibreglass)'
    materialReason = 'פיברגלס אינו מוליך חשמל, ולכן זהו החומר היחיד הבטוח לעבודה בסמוך לחשמל, חיווט או קווי מתח.'
    warning = 'לעולם אל תשתמש בסולם אלומיניום בקרבת חשמל - סכנת התחשמלות ממשית!'
  } else if (environment === 'attic_access') {
    material = 'עץ או אלומיניום (התקנה קבועה)'
    materialReason = 'סולם עלייה לעליית גג מותקן בדרך כלל באופן קבוע למבנה, ולכן נבחר לפי התאמה לחלל ולא לפי משקל בלבד.'
  } else {
    material = 'אלומיניום'
    materialReason = 'אלומיניום קל משקל, מה שמקל מאוד על הניוד, ההרמה והאחסון בעבודות שאינן בקרבת חשמל.'
  }

  // 2. Ladder type selection
  let ladderType: string
  let typeReason: string
  if (environment === 'attic_access') {
    ladderType = 'סולם עלייה מתקפל לעליית גג'
    typeReason = 'סולם המותקן קבוע ומתקפל אל תוך תקרת עליית הגג, ומספק גישה נוחה ובטוחה בכל עת.'
  } else if (environment === 'uneven_stairs') {
    ladderType = 'סולם שילוב (Combination) או רב-מצבי (Multi-position)'
    typeReason = 'סולם מסוג זה מאפשר כוונון גובה עצמאי לכל רגל, כך שהוא נשאר יציב גם על גרם מדרגות או משטח לא ישר.'
  } else if (environment === 'heights_roof' || height === 'high') {
    ladderType = 'סולם הארכה (Extension) או טלסקופי'
    typeReason = 'עבור גובה רב או הגעה לגג, סולם הארכה מספק את טווח הגובה הדרוש תוך שמירה על יציבות ותמיכה בקיר.'
  } else if (environment === 'light_home' || height === 'low') {
    ladderType = 'שרפרף שלבים (Step Stool) קומפקטי'
    typeReason = 'למשימות ביתיות קלות בגובה נמוך, שרפרף קומפקטי קל לאחסון ומספק בדיוק את הגובה הנדרש - בלי סיכון מיותר.'
  } else {
    ladderType = 'סולם מדרגות ביתי (Step Ladder)'
    typeReason = 'סולם מדרגות סטנדרטי מתאים לגובה עבודה בינוני ולשימוש כללי בבית או בעבודה קלה.'
  }

  // 3. Safety / duty rating
  let standard: string
  let standardLabel: string
  let standardReason: string
  if (usage === 'commercial') {
    standard = 'EN131 Professional'
    standardLabel = 'Type 1 / 1A / 1AA'
    standardReason = 'שימוש מסחרי או מקצועי דורש דירוג עומס גבוה שנבדק לעבודה אינטנסיבית וממושכת, כולל נשיאת כלים וציוד כבד.'
  } else {
    standard = 'EN131 Non-Professional'
    standardLabel = 'Type 3'
    standardReason = 'לשימוש ביתי קל, דירוג זה מספק את רמת הבטיחות הנדרשת מבלי לשלם על עמידות מקצועית שאינה נחוצה.'
  }

  reasons.push(materialReason, typeReason, standardReason)

  const title = `${ladderType} מ${material}`

  return {
    title,
    ladderType,
    material,
    materialReason,
    typeReason,
    standard,
    standardLabel,
    standardReason,
    reasons,
    warning,
  }
}
