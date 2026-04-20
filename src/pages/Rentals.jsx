import React from 'react';
import { Search, MapPin, Camera, CheckCircle } from 'lucide-react';

const Rentals = () => {
  return (
    <div>
      <div className="flex-between mb-8">
        <h2 style={{ margin: 0 }}>عمليات التأجير</h2>
        <div className="flex-center gap-4">
          <div style={{ position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', right: 12, top: 12, color: 'var(--color-text-muted)' }} />
            <input type="text" className="owner-input" placeholder="بحث..." style={{ paddingRight: 36, width: 200 }} />
          </div>
          <select className="owner-input">
            <option>فلتر التاريخ ▼</option>
            <option>هذا الشهر</option>
            <option>الشهر الماضي</option>
          </select>
        </div>
      </div>

      <div className="owner-tabs">
        <div className="owner-tab active">الكل</div>
        <div className="owner-tab">Confirmed</div>
        <div className="owner-tab">In Use</div>
        <div className="owner-tab">Completed</div>
        <div className="owner-tab">Cancelled</div>
        <div className="owner-tab">Disputed</div>
      </div>

      <div className="owner-table-container owner-card mb-8">
        <table className="owner-table">
          <thead>
            <tr>
              <th>#</th>
              <th>المستأجر</th>
              <th>المعدة</th>
              <th>الفترة</th>
              <th>الإيجار</th>
              <th>التأمين</th>
              <th>الحالة</th>
              <th>إجراء</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1042</td>
              <td>محمد عبدالله</td>
              <td>📷 Sony A7</td>
              <td>22-25 أبريل</td>
              <td>2,550 ر.ي</td>
              <td>5,000 ر.ي</td>
              <td><span className="badge badge-confirmed">🔵 Confirmed</span></td>
              <td><button className="owner-btn owner-btn-outline" style={{padding: '4px 8px'}}>عرض</button></td>
            </tr>
            <tr>
              <td>1040</td>
              <td>سارة أحمد</td>
              <td>🔧 دريل بوش</td>
              <td>20-21 أبريل</td>
              <td>300 ر.ي</td>
              <td>1,000 ر.ي</td>
              <td><span className="badge badge-in-use">🟠 In Use</span></td>
              <td><button className="owner-btn owner-btn-outline" style={{padding: '4px 8px'}}>عرض</button></td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 className="mb-4">تفاصيل العملية #1042</h3>
      <div className="owner-grid-2">
        {/* Section 2: التسليم */}
        <div className="owner-card">
          <h4 className="mb-4">تفاصيل التسليم</h4>
          <p className="flex-center gap-2 mb-2" style={{justifyContent: 'flex-start'}}>
            <MapPin size={16} className="text-muted" /> الموقع: شارع الستين - صنعاء
          </p>
          <p className="flex-center gap-2 mb-6" style={{justifyContent: 'flex-start'}}>
            <CheckCircle size={16} className="text-muted" /> الوقت: 22 أبريل 2026 - 10:00 ص
          </p>

          <h5 className="mb-4">📸 صور حالة المعدة عند التسليم:</h5>
          <div className="flex-center gap-4 mb-6" style={{justifyContent: 'flex-start'}}>
            <div style={{ width: 80, height: 80, border: '2px dashed var(--color-border)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--color-text-muted)', flexDirection: 'column' }}>
              <Camera size={20} />
              <span style={{fontSize: 10}}>رفع صور</span>
            </div>
            <img src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=80" alt="camera" style={{ width: 80, height: 80, borderRadius: 8 }} />
          </div>

          <button className="owner-btn owner-btn-primary w-full"><CheckCircle size={16} /> تأكيد التسليم للمستأجر</button>
        </div>

        {/* Section 5: Timeline */}
        <div className="owner-card">
          <h4 className="mb-4">الجدول الزمني</h4>
          <div style={{position: 'relative', paddingLeft: 20}}>
            <div style={{position: 'absolute', right: 9, top: 10, bottom: 10, width: 2, backgroundColor: 'var(--color-completed)', zIndex: 0}}></div>
            <div style={{position: 'relative', zIndex: 1, marginBottom: 20}}>
              <span style={{width: 20, height: 20, borderRadius: '50%', backgroundColor: 'var(--color-completed)', display: 'inline-block', position: 'absolute', right: 0}}></span>
              <span style={{paddingRight: 32, fontWeight: 600}}>🔵 تم الحجز</span>
            </div>
            <div style={{position: 'relative', zIndex: 1, marginBottom: 20}}>
              <span style={{width: 20, height: 20, borderRadius: '50%', backgroundColor: 'var(--color-completed)', display: 'inline-block', position: 'absolute', right: 0}}></span>
              <span style={{paddingRight: 32, fontWeight: 600}}>🟡 تأكيد المالك</span>
            </div>
            <div style={{position: 'relative', zIndex: 1, marginBottom: 20}}>
              <span style={{width: 20, height: 20, borderRadius: '50%', backgroundColor: 'var(--color-completed)', display: 'inline-block', position: 'absolute', right: 0}}></span>
              <span style={{paddingRight: 32, fontWeight: 600}}>💳 الدفع</span>
            </div>
            <div style={{position: 'relative', zIndex: 1, marginBottom: 20}}>
              <span style={{width: 20, height: 20, borderRadius: '50%', border: '3px solid var(--color-confirmed)', backgroundColor: 'white', display: 'inline-block', position: 'absolute', right: 0}}></span>
              <span style={{paddingRight: 32, fontWeight: 600}}>📦 التسليم</span>
            </div>
            <div style={{position: 'relative', zIndex: 1, marginBottom: 20}}>
              <span style={{width: 20, height: 20, borderRadius: '50%', border: '2px solid var(--color-border)', backgroundColor: 'white', display: 'inline-block', position: 'absolute', right: 0}}></span>
              <span style={{paddingRight: 32, color: 'var(--color-text-muted)'}}>🔄 الإرجاع</span>
            </div>
            <div style={{position: 'relative', zIndex: 1}}>
              <span style={{width: 20, height: 20, borderRadius: '50%', border: '2px solid var(--color-border)', backgroundColor: 'white', display: 'inline-block', position: 'absolute', right: 0}}></span>
              <span style={{paddingRight: 32, color: 'var(--color-text-muted)'}}>✅ مكتملة</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rentals;
