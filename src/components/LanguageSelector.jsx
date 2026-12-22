import { Globe2 } from 'lucide-react';
export default function LanguageSelector({ value, onChange, compact=false }) {
  return <label className={`language ${compact?'language-compact':''}`}><Globe2 size={15}/><span className="sr-only">Language</span><select aria-label="Language" value={value} onChange={e=>onChange(e.target.value)}><option value="en">English</option><option value="ar">العربية</option><option value="tr">Türkçe</option></select></label>;
}
