// بتحوّل التاريخ النصي "2023-02-18" لشكل مقروء "18 Feb 2023"، ولو فاضي ترجّع نص فاضي
// كلمة export هي اللي بتخلّي الملفات التانية تقدر تستورد الدالة دي
export const formatDate = (value: string | null) =>
  value
    ? new Date(value).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    : ''