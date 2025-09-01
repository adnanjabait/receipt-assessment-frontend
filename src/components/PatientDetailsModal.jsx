import React, { useState } from 'react';
import './PatientDetailsModal.css';

const PatientDetailsModal = ({ patient, onClose, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({ ...patient });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!patient) return null;

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleEditToggle = () => {
    if (isEditing) {
      setEditData({ ...patient }); // Reset changes
      setError('');
    }
    setIsEditing(!isEditing);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = async () => {
    setLoading(true);
    setError('');
    
    try {
      // Validate required fields
      if (!editData.patientName?.trim()) {
        throw new Error('患者氏名は必須です');
      }
      if (!editData.patientKana?.trim()) {
        throw new Error('患者氏名（カナ）は必須です');
      }
      if (!editData.birthDate?.trim()) {
        throw new Error('生年月日は必須です');
      }

      if (onUpdate) {
        await onUpdate(editData);
      }
      setIsEditing(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const formatDateTime = (dateString) => {
    if (!dateString) return '-';
    try {
      return new Date(dateString).toLocaleString('ja-JP', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return '-';
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case '連携済': return 'status-completed';
      case '読取済': return 'status-read';
      case '仮保存': return 'status-draft';
      case '対応中': return 'status-processing';
      default: return 'status-default';
    }
  };

  return (
    <div className="patient-modal-overlay" onClick={handleOverlayClick}>
      <div className="patient-modal-content">
        {/* Header */}
        <div className="patient-modal-header">
          <div className="header-left">
            <div className="patient-avatar">
              {patient.patientName?.charAt(0) || '患'}
            </div>
            <div>
              <h2 className="patient-modal-title">患者詳細情報</h2>
              <p className="patient-id">ID: #{String(patient.id).padStart(4, '0')}</p>
            </div>
          </div>
          <button className="patient-modal-close" onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="patient-modal-body">
          {error && (
            <div className="error-message">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                <line x1="12" y1="8" x2="12" y2="12" stroke="currentColor" strokeWidth="2"/>
                <circle cx="12" cy="16" r="1" fill="currentColor"/>
              </svg>
              {error}
            </div>
          )}

          <form className="patient-form">
            {/* Basic Information */}
            <div className="form-section">
              <h3 className="section-title">基本情報</h3>
              <div className="form-grid">
                <div className="form-group span-2">
                  <label htmlFor="patientName">患者氏名</label>
                  {isEditing ? (
                    <input
                      type="text"
                      id="patientName"
                      name="patientName"
                      value={editData.patientName || ''}
                      onChange={handleInputChange}
                      className="form-input"
                      placeholder="患者氏名を入力"
                      required
                    />
                  ) : (
                    <div className="form-display patient-name">
                      <div className="name-kanji">{patient.patientName}</div>
                      <div className="name-kana">{patient.patientKana}</div>
                    </div>
                  )}
                </div>

                {isEditing && (
                  <div className="form-group span-2">
                    <label htmlFor="patientKana">患者氏名（カナ）</label>
                    <input
                      type="text"
                      id="patientKana"
                      name="patientKana"
                      value={editData.patientKana || ''}
                      onChange={handleInputChange}
                      className="form-input"
                      placeholder="カタカナで入力"
                      required
                    />
                  </div>
                )}

                <div className="form-group">
                  <label htmlFor="birthDate">生年月日</label>
                  {isEditing ? (
                    <input
                      type="text"
                      id="birthDate"
                      name="birthDate"
                      value={editData.birthDate || ''}
                      onChange={handleInputChange}
                      className="form-input"
                      placeholder="S58.11.22"
                      required
                    />
                  ) : (
                    <div className="form-display">{patient.birthDate}</div>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="gender">性別</label>
                  {isEditing ? (
                    <select
                      id="gender"
                      name="gender"
                      value={editData.gender || ''}
                      onChange={handleInputChange}
                      className="form-select"
                    >
                      <option value="男性">男性</option>
                      <option value="女性">女性</option>
                      <option value="その他">その他</option>
                    </select>
                  ) : (
                    <div className="form-display gender">
                      <span className={`gender-badge ${patient.gender}`}>
                        {patient.gender === '男性' ? '👨' : patient.gender === '女性' ? '👩' : '👤'} {patient.gender}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Store Information */}
            <div className="form-section">
              <h3 className="section-title">店舗情報</h3>
              <div className="form-grid">
                <div className="form-group">
                  <label>店舗名</label>
                  <div className="form-display store-info">
                    <span className="store-icon">🏪</span>
                    {patient.storeName}
                  </div>
                </div>
                <div className="form-group">
                  <label>店舗ID</label>
                  <div className="form-display">{patient.storeId || '-'}</div>
                </div>
              </div>
            </div>

            {/* Reception Information */}
            <div className="form-section">
              <h3 className="section-title">受付情報</h3>
              <div className="form-grid">
                <div className="form-group">
                  <label>受付番号</label>
                  <div className="form-display reception-number">
                    #{String(patient.receptionNumber || 0).padStart(3, '0')}
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="arrivalTime">来店時刻</label>
                  {isEditing ? (
                    <input
                      type="time"
                      id="arrivalTime"
                      name="arrivalTime"
                      value={editData.arrivalTime || ''}
                      onChange={handleInputChange}
                      className="form-input"
                    />
                  ) : (
                    <div className="form-display">
                      <span className="time-icon">🕐</span>
                      {patient.arrivalTime || '-'}
                    </div>
                  )}
                </div>
                <div className="form-group">
                  <label htmlFor="consultationItem">検討項目</label>
                  {isEditing ? (
                    <input
                      type="text"
                      id="consultationItem"
                      name="consultationItem"
                      value={editData.consultationItem || ''}
                      onChange={handleInputChange}
                      className="form-input"
                      placeholder="検討項目"
                    />
                  ) : (
                    <div className="form-display">{patient.consultationItem || '-'}</div>
                  )}
                </div>
                <div className="form-group">
                  <label htmlFor="prescriptionType">処方箋種別</label>
                  {isEditing ? (
                    <select
                      id="prescriptionType"
                      name="prescriptionType"
                      value={editData.prescriptionType || ''}
                      onChange={handleInputChange}
                      className="form-select"
                    >
                      <option value="マ���ナ">マイナ</option>
                      <option value="QR">QR</option>
                      <option value="予約済">予約済</option>
                      <option value="-">-</option>
                    </select>
                  ) : (
                    <div className="form-display">
                      <span className="prescription-badge">{patient.prescriptionType}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Status Information */}
            <div className="form-section">
              <h3 className="section-title">状態情報</h3>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="status">現在の状態</label>
                  {isEditing ? (
                    <select
                      id="status"
                      name="status"
                      value={editData.status || ''}
                      onChange={handleInputChange}
                      className="form-select"
                    >
                      <option value="連携済">連携済</option>
                      <option value="読取済">読取済</option>
                      <option value="仮保存">仮保存</option>
                      <option value="対応中">対応中</option>
                      <option value="-">-</option>
                    </select>
                  ) : (
                    <div className="form-display">
                      <span className={`status-badge ${getStatusBadgeClass(patient.status)}`}>
                        {patient.status || '-'}
                      </span>
                    </div>
                  )}
                </div>
                <div className="form-group">
                  <label>連絡件数</label>
                  <div className="form-display contact-count">
                    <span className="contact-icon">💬</span>
                    {patient.contactCount || 0}件
                  </div>
                </div>
                <div className="form-group">
                  <label>登録日時</label>
                  <div className="form-display timestamp">{formatDateTime(patient.createdAt)}</div>
                </div>
                <div className="form-group">
                  <label>最終更新</label>
                  <div className="form-display timestamp">{formatDateTime(patient.updatedAt)}</div>
                </div>
              </div>
            </div>

            {/* Notes */}
            <div className="form-section">
              <h3 className="section-title">備考</h3>
              <div className="form-group">
                <label htmlFor="notes">特記事項</label>
                {isEditing ? (
                  <textarea
                    id="notes"
                    name="notes"
                    value={editData.notes || ''}
                    onChange={handleInputChange}
                    className="form-textarea"
                    placeholder="特記事項や備考を入力してください..."
                    rows="3"
                  />
                ) : (
                  <div className="form-display notes-display">
                    {patient.notes || '特記事項なし'}
                  </div>
                )}
              </div>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="patient-modal-footer">
          <div className="footer-info">
            <span className="last-updated">最終更新: {formatDateTime(patient.updatedAt)}</span>
          </div>
          <div className="footer-buttons">
            {isEditing ? (
              <>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleEditToggle}
                  disabled={loading}
                >
                  キャンセル
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleSave}
                  disabled={loading}
                >
                  {loading ? '保存中...' : '保存'}
                </button>
              </>
            ) : (
              <>
                <button type="button" className="btn btn-secondary" onClick={onClose}>
                  閉じる
                </button>
                <button type="button" className="btn btn-primary" onClick={handleEditToggle}>
                  編集
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDetailsModal;
