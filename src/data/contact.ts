export type ContactItem = {
  id: string
  label: string
  value: string
  verified: true
  note: string | null
}

export type ContactNotice = {
  id: string
  label: string
  note: string
  verified: false
}

export type AnyContactItem = ContactItem | ContactNotice

export const contactItems: AnyContactItem[] = [
  {
    id: 'location',
    label: 'الموقع',
    value: 'مأرب، اليمن — يخدم أبناء محافظة مأرب وإقليم سبأ.',
    verified: true,
    note: null,
  },
  {
    id: 'phone',
    label: 'الهاتف',
    note: 'سيتم تحديث معلومات الهاتف بعد التحقق من المصادر الرسمية.',
    verified: false,
  },
  {
    id: 'email',
    label: 'البريد الإلكتروني',
    note: 'سيتم تحديث البريد الإلكتروني بعد التحقق من المصادر الرسمية.',
    verified: false,
  },
]
