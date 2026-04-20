import React, { useState } from 'react';
import { Camera, CheckCircle, AlertTriangle, Upload, FileText } from 'lucide-react';

const Delivery = () => {
  const [deliveryDamage, setDeliveryDamage] = useState(null);

  return (
    <div>
      <h2 className="mb-8" style={{ margin: '0 0 32px' }}>التسليم والإرجاع</h2>

      <div className="owner-tabs">
        <div className="owner-tab active">📦 بانتظار التسليم (2)</div>
        <div className="owner-tab">🔄 بانتظار الإرجاع (1)</div>
        <div className="owner-tab">✅ مكتملة</div>
      </div>

      <div className="owner-grid-2">
        {/* Delivery Section */}
        <div className="owner-card" style={{ borderTop: '4px solid var(--color-confirmed)' }}>
          <h3 className="flex-center gap-2 mb-2" style={{ justifyContent: 'flex-start' }}>
            📦 تسليم المعدة — توثيق الحالة
          </h3>
          <p className="text-muted mb-6" style={{ fontSize: 14 }}>
            الطلب: <strong style={{color: 'var(--color-text-primary)'}}>#OP-2025-1047</strong> | أحمد محمد
          </p>

          <div className="mb-6">
            <label className="owner-label">1. صور المعدة قبل التسليم *</label>
            <div className="image-upload-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
              <div className="image-upload-slot" style={{ height: 100 }}>
                <div className="image-upload-placeholder">
                  <Upload size={20} />
                  <span style={{fontSize: 11}}>رفع صور</span>
                </div>
              </div>
              <div style={{ height: 100, borderRadius: 8, overflow: 'hidden' }}>
                <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=150" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ height: 100, borderRadius: 8, overflow: 'hidden' }}>
                <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=150" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            </div>
          </div>

          <div className="mb-6">
            <label className="owner-label">2. حالة المعدة عند التسليم *</label>
            <div className="radio-group">
              <label className="radio-option"><input type="radio" name="deliveryCondition" defaultChecked /> ممتاز</label>
              <label className="radio-option"><input type="radio" name="deliveryCondition" /> جيد</label>
              <label className="radio-option"><input type="radio" name="deliveryCondition" /> متوسط</label>
            </div>
          </div>

          <div className="mb-6">
            <label className="owner-label">3. ملاحظات التسليم</label>
            <textarea className="owner-input" rows={3} placeholder="أي ملاحظات حول حالة المعدة..."></textarea>
          </div>

          <div className="mb-6">
            <label className="owner-label">4. التوقيع الرقمي *</label>
            <div className="signature-area">
              <span className="text-muted">المس أو ارسم توقيعك هنا</span>
            </div>
          </div>

          <button className="owner-btn owner-btn-primary w-full">
            <CheckCircle size={16} /> تأكيد التسليم ✅
          </button>
        </div>

        {/* Return Section */}
        <div className="owner-card" style={{ borderTop: '4px solid var(--color-in-use)' }}>
          <h3 className="flex-center gap-2 mb-2" style={{ justifyContent: 'flex-start' }}>
            📦 استلام المعدة بعد الإرجاع
          </h3>
          <p className="text-muted mb-6" style={{ fontSize: 14 }}>
            الطلب: <strong style={{color: 'var(--color-text-primary)'}}>#OP-2025-1045</strong> | سارة أحمد
          </p>

          {/* Side by Side Photos */}
          <div className="mb-6">
            <label className="owner-label">مقارنة الصور: قبل ← بعد</label>
            <div className="photo-comparison">
              <div className="comparison-side">
                <span className="comparison-label">📸 قبل التسليم</span>
                <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=200" alt="Before" />
              </div>
              <div className="comparison-divider">VS</div>
              <div className="comparison-side">
                <span className="comparison-label">📸 بعد الإرجاع</span>
                <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=200" alt="After" />
              </div>
            </div>
          </div>

          <div className="mb-6">
            <label className="owner-label">هل المعدة بحالة سليمة؟ *</label>
            <div className="radio-group">
              <label className="radio-option" style={{ padding: '12px 16px', border: '1px solid var(--color-border)', borderRadius: 8, flex: 1, cursor: 'pointer' }}>
                <input type="radio" name="returnCondition" value="ok" onChange={() => setDeliveryDamage(false)} />
                <span style={{ color: 'var(--color-completed)', fontWeight: 600 }}>✅ نعم — لا أضرار</span>
              </label>
              <label className="radio-option" style={{ padding: '12px 16px', border: '1px solid var(--color-border)', borderRadius: 8, flex: 1, cursor: 'pointer' }}>
                <input type="radio" name="returnCondition" value="damage" onChange={() => setDeliveryDamage(true)} />
                <span style={{ color: 'var(--color-disputed)', fontWeight: 600 }}>⚠️ يوجد أضرار</span>
              </label>
            </div>
          </div>

          {deliveryDamage && (
            <div className="damage-form mb-6">
              <div className="mb-4">
                <label className="owner-label">وصف الأضرار *</label>
                <textarea className="owner-input" rows={3} placeholder="وصف تفصيلي للأضرار الموجودة..."></textarea>
              </div>
              <div className="mb-4">
                <label className="owner-label">مبلغ التعويض المطلوب (ر.ي) *</label>
                <input type="number" className="owner-input" placeholder="مثال: 15000" />
              </div>
              <div className="mb-4">
                <label className="owner-label">أدلة الأضرار (صور) *</label>
                <button className="owner-btn owner-btn-outline"><Camera size={16} /> رفع صور الأضرار</button>
              </div>
              <div className="owner-card" style={{ backgroundColor: 'rgba(231, 76, 60, 0.05)', boxShadow: 'none', borderRight: '4px solid var(--color-disputed)' }}>
                <p className="flex-center gap-2 text-danger mb-0" style={{ justifyContent: 'flex-start', fontSize: 13 }}>
                  <AlertTriangle size={16} /> في حال وجود أضرار سيُفتح نزاع تلقائياً ويُعلَّق Escrow حتى الحل
                </p>
              </div>
            </div>
          )}

          <div className="flex-center gap-4 mt-6">
            {!deliveryDamage ? (
              <button className="owner-btn owner-btn-success w-full">
                <CheckCircle size={16} /> تأكيد الاستلام السليم
              </button>
            ) : (
              <button className="owner-btn owner-btn-danger w-full">
                <AlertTriangle size={16} /> تقديم مطالبة
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Delivery;
