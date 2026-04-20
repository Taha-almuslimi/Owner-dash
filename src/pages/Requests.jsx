import React, { useState } from 'react';
import { Search, Eye, Check, X as XIcon, Filter, Star, Phone } from 'lucide-react';

const Requests = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [modal, setModal] = useState(null); // 'detail' | 'accept' | 'reject'

  const tabs = [
    { id: 'all', label: 'الكل', icon: '' },
    { id: 'pending', label: 'Pending', icon: '⏳' },
    { id: 'confirmed', label: 'Confirmed', icon: '✅' },
    { id: 'in-use', label: 'In Use', icon: '🔧' },
    { id: 'completed', label: 'Completed', icon: '🎉' },
    { id: 'cancelled', label: 'Cancelled', icon: '❌' },
  ];

  return (
    <div>
      <div className="flex-between mb-8" style={{ flexWrap: 'wrap', gap: 16 }}>
        <h2 style={{ margin: 0 }}>الطلبات الواردة</h2>
        <div className="flex-center gap-4">
          <div style={{ position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', right: 12, top: 12, color: 'var(--color-text-muted)' }} />
            <input type="text" className="owner-input" placeholder="بحث..." style={{ paddingRight: 36, width: 200 }} />
          </div>
          <button className="owner-btn owner-btn-outline"><Filter size={16} /> فلتر</button>
        </div>
      </div>

      {/* Status Tabs */}
      <div className="owner-tabs">
        {tabs.map(tab => (
          <div
            key={tab.id}
            className={`owner-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.icon} {tab.label}
          </div>
        ))}
      </div>

      {/* Request Cards */}
      <div className="owner-grid-2">
        {/* Card 1: Pending */}
        <div className="owner-card" style={{ borderTop: '3px solid var(--color-pending)' }}>
          <div className="flex-between mb-4">
            <div className="flex-center gap-4" style={{ justifyContent: 'flex-start' }}>
              <img src="https://i.pravatar.cc/150?img=12" alt="User" style={{ width: 48, height: 48, borderRadius: '50%' }} />
              <div>
                <h4 style={{ margin: '0 0 2px' }}>أحمد محمد</h4>
                <span className="text-muted" style={{ fontSize: 13, direction: 'ltr', display: 'inline-block' }}>
                  📞 +967 77 123 4567
                </span>
                <div className="flex-center gap-2 mt-2" style={{ justifyContent: 'flex-start' }}>
                  <span className="text-muted" style={{ fontSize: 12 }}>⭐ 4.6</span>
                  <span className="text-muted" style={{ fontSize: 12 }}>|</span>
                  <span className="text-muted" style={{ fontSize: 12 }}>8 عمليات سابقة</span>
                </div>
              </div>
            </div>
            <span className="badge badge-pending">⏳ Pending</span>
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid var(--color-border)', margin: '12px 0' }} />

          <div className="mb-4">
            <p style={{ fontWeight: 600, margin: '0 0 8px' }}>المعدة: مولد كهرباء 10KVA</p>
            <p className="text-muted mb-2" style={{ fontSize: 14 }}>📅 01/02/2025 → 04/02/2025 | ⏱️ 3 أيام</p>
            <p className="text-muted mb-2" style={{ fontSize: 14 }}>📍 صنعاء - الوحدة</p>
            <p style={{ fontSize: 14, margin: 0 }}>💰 الإيجار: <strong>45,000 ر.ي</strong> | التأمين: <strong>50,000 ر.ي</strong></p>
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid var(--color-border)', margin: '12px 0' }} />

          <div className="flex-center gap-4">
            <button className="owner-btn owner-btn-danger" style={{ flex: 1 }} onClick={() => setModal('reject')}>
              ❌ رفض
            </button>
            <button className="owner-btn owner-btn-success" style={{ flex: 1 }} onClick={() => setModal('accept')}>
              ✅ قبول الطلب
            </button>
          </div>
        </div>

        {/* Card 2: Confirmed */}
        <div className="owner-card" style={{ borderTop: '3px solid var(--color-confirmed)' }}>
          <div className="flex-between mb-4">
            <div className="flex-center gap-4" style={{ justifyContent: 'flex-start' }}>
              <img src="https://i.pravatar.cc/150?img=33" alt="User" style={{ width: 48, height: 48, borderRadius: '50%' }} />
              <div>
                <h4 style={{ margin: '0 0 2px' }}>سارة أحمد</h4>
                <span className="text-muted" style={{ fontSize: 13, direction: 'ltr', display: 'inline-block' }}>
                  📞 +967 73 456 7890
                </span>
                <div className="flex-center gap-2 mt-2" style={{ justifyContent: 'flex-start' }}>
                  <span className="text-muted" style={{ fontSize: 12 }}>⭐ 4.9</span>
                  <span className="text-muted" style={{ fontSize: 12 }}>|</span>
                  <span className="text-muted" style={{ fontSize: 12 }}>15 عملية سابقة</span>
                </div>
              </div>
            </div>
            <span className="badge badge-confirmed">✅ Confirmed</span>
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid var(--color-border)', margin: '12px 0' }} />

          <div className="mb-4">
            <p style={{ fontWeight: 600, margin: '0 0 8px' }}>المعدة: كاميرا Sony A7 III</p>
            <p className="text-muted mb-2" style={{ fontSize: 14 }}>📅 28/01/2025 → 30/01/2025 | ⏱️ 2 أيام</p>
            <p className="text-muted mb-2" style={{ fontSize: 14 }}>📍 صنعاء - شارع الستين</p>
            <p style={{ fontSize: 14, margin: 0 }}>💰 الإيجار: <strong>1,700 ر.ي</strong> | التأمين: <strong>5,000 ر.ي</strong></p>
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid var(--color-border)', margin: '12px 0' }} />

          <button className="owner-btn owner-btn-outline w-full" onClick={() => setModal('detail')}>
            <Eye size={16} /> عرض التفاصيل
          </button>
        </div>
      </div>

      {/* Accept Modal */}
      {modal === 'accept' && (
        <div className="owner-modal-overlay">
          <div className="owner-modal" style={{ maxWidth: 420 }}>
            <div className="owner-modal-body" style={{ textAlign: 'center', padding: '40px 32px' }}>
              <div style={{ width: 64, height: 64, borderRadius: '50%', backgroundColor: 'rgba(39, 174, 96, 0.1)', margin: '0 auto 20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Check size={32} color="var(--color-completed)" />
              </div>
              <h3 style={{ margin: '0 0 12px' }}>✅ تأكيد قبول الطلب؟</h3>
              <p className="text-muted mb-6">سيتم إشعار المستأجر وحجز المبلغ في Escrow</p>
              <div className="flex-center gap-4">
                <button className="owner-btn owner-btn-outline" style={{ flex: 1 }} onClick={() => setModal(null)}>إلغاء</button>
                <button className="owner-btn owner-btn-success" style={{ flex: 1 }} onClick={() => setModal(null)}>تأكيد القبول</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reject Modal */}
      {modal === 'reject' && (
        <div className="owner-modal-overlay">
          <div className="owner-modal" style={{ maxWidth: 450 }}>
            <div className="owner-modal-header">
              <h3 className="owner-modal-title">❌ رفض الطلب</h3>
              <XIcon className="owner-modal-close" onClick={() => setModal(null)} />
            </div>
            <div className="owner-modal-body">
              <div className="mb-4">
                <label className="owner-label">سبب الرفض *</label>
                <select className="owner-input mb-4">
                  <option>اختر السبب</option>
                  <option>المعدة غير متاحة في هذا التاريخ</option>
                  <option>الموقع بعيد جداً</option>
                  <option>تقييم المستأجر منخفض</option>
                  <option>سبب آخر</option>
                </select>
              </div>
              <div className="mb-4">
                <label className="owner-label">ملاحظات إضافية</label>
                <textarea className="owner-input" rows={3} placeholder="سبب إضافي..."></textarea>
              </div>
            </div>
            <div className="owner-modal-footer">
              <button className="owner-btn owner-btn-outline" onClick={() => setModal(null)}>إلغاء</button>
              <button className="owner-btn owner-btn-danger" onClick={() => setModal(null)}>تأكيد الرفض</button>
            </div>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {modal === 'detail' && (
        <div className="owner-modal-overlay">
          <div className="owner-modal">
            <div className="owner-modal-header">
              <h3 className="owner-modal-title">تفاصيل الطلب</h3>
              <XIcon className="owner-modal-close" onClick={() => setModal(null)} />
            </div>
            <div className="owner-modal-body">
              <div className="owner-grid-2 mb-6">
                <div><span className="text-muted">المستأجر:</span><br /><strong>سارة أحمد</strong></div>
                <div><span className="text-muted">الهاتف:</span><br /><strong style={{ direction: 'ltr', display: 'inline-block' }}>+967 73 456 7890</strong></div>
                <div><span className="text-muted">التقييم:</span><br /><strong>⭐ 4.9</strong></div>
                <div><span className="text-muted">العمليات السابقة:</span><br /><strong>15 عملية</strong></div>
              </div>
              <hr style={{ border: 'none', borderTop: '1px solid var(--color-border)', margin: '16px 0' }} />
              <div className="mb-4">
                <span className="text-muted">المعدة:</span> <strong>كاميرا Sony A7 III</strong>
              </div>
              <div className="owner-card" style={{ backgroundColor: 'var(--color-page-bg)', boxShadow: 'none' }}>
                <div className="flex-between mb-2"><span>الإيجار (850 × 2)</span><span>1,700 ر.ي</span></div>
                <div className="flex-between mb-2"><span>مبلغ التأمين</span><span>5,000 ر.ي</span></div>
                <hr style={{ border: 'none', borderTop: '1px solid var(--color-border)', margin: '8px 0' }} />
                <div className="flex-between" style={{ fontWeight: 700 }}><span>الإجمالي</span><span>6,700 ر.ي</span></div>
              </div>
            </div>
            <div className="owner-modal-footer">
              <button className="owner-btn owner-btn-outline" onClick={() => setModal(null)}>إغلاق</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Requests;
