import { Mail, Calendar, GraduationCap, MapPin, Phone, Hash } from 'lucide-react';
import { Card } from './ui/card';

interface PersonalInfoProps {
  fullName: string;
  email: string;
  phone: string;
  institution: string;
  academicYear: string;
  studentId: string;
  onPhoneChange: (v: string) => void;
  onInstitutionChange: (v: string) => void;
  onAcademicYearChange: (v: string) => void;
  onStudentIdChange: (v: string) => void;
}

const fieldClass =
  'w-full px-4 py-3 text-right border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all text-sm bg-white';
const readonlyClass =
  'w-full px-4 py-3 text-right bg-gray-50 rounded-lg text-gray-900 font-medium text-sm select-all';

export function PersonalInfo({
  fullName, email,
  phone, institution, academicYear, studentId,
  onPhoneChange, onInstitutionChange, onAcademicYearChange, onStudentIdChange,
}: PersonalInfoProps) {
  return (
    <Card className="p-8 border-gray-100">
      <h3 className="text-xl font-bold text-gray-900 mb-6 text-right">מידע אישי</h3>

      <div className="space-y-5">
        {/* Name + Email — read-only from auth */}
        <div className="grid grid-cols-2 gap-5">
          <div className="text-right">
            <label className="text-sm text-gray-500 block mb-1.5">שם מלא</label>
            <div className={readonlyClass}>{fullName}</div>
          </div>
          <div className="text-right">
            <label className="text-sm text-gray-500 block mb-1.5">דואר אלקטרוני</label>
            <div className="relative">
              <div className={`${readonlyClass} pl-10`}>{email}</div>
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            </div>
          </div>
        </div>

        {/* Phone — editable */}
        <div className="grid grid-cols-2 gap-5">
          <div className="text-right">
            <label className="text-sm text-gray-600 block mb-1.5">טלפון נייד</label>
            <div className="relative">
              <input
                type="tel"
                value={phone}
                onChange={e => onPhoneChange(e.target.value)}
                placeholder="050-0000000"
                dir="ltr"
                className={`${fieldClass} pl-10`}
              />
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>
          <div className="text-right">
            <label className="text-sm text-gray-600 block mb-1.5">מספר סטודנט</label>
            <div className="relative">
              <input
                type="text"
                value={studentId}
                onChange={e => onStudentIdChange(e.target.value)}
                placeholder="2024-00000"
                dir="ltr"
                className={`${fieldClass} pl-10`}
              />
              <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Institution + Year — editable */}
        <div className="grid grid-cols-2 gap-5">
          <div className="text-right">
            <label className="text-sm text-gray-600 block mb-1.5">מוסד לימודים</label>
            <div className="relative">
              <input
                type="text"
                value={institution}
                onChange={e => onInstitutionChange(e.target.value)}
                placeholder="שם המוסד"
                dir="rtl"
                className={`${fieldClass} pr-10`}
              />
              <MapPin className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>
          <div className="text-right">
            <label className="text-sm text-gray-600 block mb-1.5">שנה אקדמית</label>
            <div className="relative">
              <select
                value={academicYear}
                onChange={e => onAcademicYearChange(e.target.value)}
                dir="rtl"
                className={`${fieldClass} pr-10 appearance-none`}
              >
                <option value="">בחר שנה</option>
                <option>שנה א׳, סמסטר א׳</option>
                <option>שנה א׳, סמסטר ב׳</option>
                <option>שנה ב׳, סמסטר א׳</option>
                <option>שנה ב׳, סמסטר ב׳</option>
                <option>שנה ג׳, סמסטר א׳</option>
                <option>שנה ג׳, סמסטר ב׳</option>
                <option>שנה ד׳, סמסטר א׳</option>
                <option>שנה ד׳, סמסטר ב׳</option>
              </select>
              <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Degree — editable */}
        <div className="text-right">
          <label className="text-sm text-gray-600 block mb-1.5">תואר / תוכנית לימודים</label>
          <div className="relative">
            <input
              type="text"
              placeholder="לדוגמה: תואר ראשון במערכות מידע"
              dir="rtl"
              className={`${fieldClass} pr-10`}
            />
            <GraduationCap className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
        </div>
      </div>
    </Card>
  );
}
