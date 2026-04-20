import React from 'react';
import { Trash2, CheckCircle, ClipboardList, DollarSign, Package, AlertTriangle, Scale, Landmark } from 'lucide-react';

const notificationTypes = [
  { type: '📋', label: 'طلب حجز جديد', color: '#3498DB', bg: 'rgba(52,152,219,0.1)', text: 'أحمد محمد طلب تأجير مولد كهرباء 10KVA — 01-04 فبراير', time: 'منذ 5 دقائق', unread: true, hasAction: true },
  { type: '💰', label: 'تأكيد الدفع في Escrow', color: '#27AE60', bg: 'rgba(39,174,96,0.1)', text: 'تم حجز 95,000 ر.ي في Escrow للطلب #OP-1047', time: 'منذ ساعة', unread: true },
  { type: '📦', label: 'تذكير موعد التسليم', color: '#F39C12', bg: 'rgba(243,156,18,0.1)', text: 'موعد تسليم المولد لأحمد محمد غداً 01/02 الساعة 10:00 ص', time: 'منذ 3 ساعات', unread: true },
  { type: '⚠️', label: 'مطالبة من مستأجر', color: '#E74C3C', bg: 'rgba(231,76,60,0.1)', text: 'سارة أحمد قدمت اعتراض على خصم التأمين للطلب #OP-1041', time: 'بالأمس' },
  { type: '⚖️', label: 'قرار نزاع من Admin', color: '#C0392B', bg: 'rgba(192,57,43,0.1)', text: 'تم حل النزاع #D-203 — تم خصم 15,000 ر.ي من التأمين لصالحك', time: 'منذ يومين' },
  { type: '🏦', label: 'تحويل أرباح', color: '#27AE60', bg: 'rgba(39,174,96,0.1)', text: 'تم تحويل 42,750 ر.ي إلى حسابك البنكي — البنك الأهلي ****4521', time: 'منذ 3 أيام' },
];

const Notifications = () => {
  return (
    <div>
      <div className="flex-between mb-8">
        <h2 style={{ margin: 0 }}>الإشعارات</h2>
        <div className="flex-center gap-4">
          <button className="owner-btn owner-btn-outline"><CheckCircle size={16} /> تحديد الكل كمقروء</button>
          <button className="owner-btn owner-btn-outline" style={{ color: 'var(--color-disputed)' }}><Trash2 size={16} /> مسح الكل</button>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {notificationTypes.map((n, i) => (
          <div key={i} className="owner-card" style={{
            display: 'flex', gap: 16, padding: 16,
            borderRight: n.unread ? `4px solid ${n.color}` : 'none',
            backgroundColor: n.unread ? `${n.bg}` : 'white',
          }}>
            <div style={{
              backgroundColor: n.unread ? 'white' : n.bg,
              borderRadius: '50%', width: 44, height: 44, flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 20,
            }}>
              {n.type}
            </div>
            <div style={{ flex: 1 }}>
              <div className="flex-between mb-2">
                <h4 style={{ margin: 0, color: n.unread ? n.color : 'var(--color-text-primary)', fontSize: 15 }}>{n.label}</h4>
                <span className="text-muted" style={{ fontSize: 12 }}>{n.time} 🕐</span>
              </div>
              <p className="text-muted mb-0" style={{ fontSize: 14, lineHeight: 1.6 }}>{n.text}</p>
              {n.hasAction && (
                <div className="flex-center gap-2 mt-4" style={{ justifyContent: 'flex-start' }}>
                  <button className="owner-btn owner-btn-success" style={{ padding: '4px 12px', fontSize: 12 }}>✅ قبول</button>
                  <button className="owner-btn owner-btn-danger" style={{ padding: '4px 12px', fontSize: 12 }}>❌ رفض</button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notifications;
