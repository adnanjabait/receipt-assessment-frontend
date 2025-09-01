import React, { useState } from 'react';
import './NewPatientModal.css';

const NewPatientModal = ({ onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    patientName: '',
    patientKana: '',
    birthDate: '',
    gender: '男性',
    consultationItem: '検討項目',
    prescriptionType: '-',
    status: '登録済'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Validate required fields
      if (!formData.patientName.trim()) {
        throw new Error('患者氏名は必須です');
      }
      if (!formData.patientKana.trim()) {
        throw new Error('患者氏名（カナ）は必須です');
      }
      if (!formData.birthDate.trim()) {
        throw new Error('生年月日は必須です');
      }

      await onSubmit(formData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-content">
        <div className="modal-header">
          <h2 className="modal-title">新規患者追加</h2>
          <button className="modal-close" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18M6 6L18 18" stroke="#051827" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          {error && <div className="error-message">{error}</div>}
          
          <div className="form-group">
            <label htmlFor="patientName" className="form-label">
              患者氏名 <span className="required">*</span>
            </label>
            <input
              type="text"
              id="patientName"
              name="patientName"
              value={formData.patientName}
              onChange={handleChange}
              className="form-input"
              placeholder="例: 山田 太郎"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="patientKana" className="form-label">
              患者氏名（カナ） <span className="required">*</span>
            </label>
            <input
              type="text"
              id="patientKana"
              name="patientKana"
              value={formData.patientKana}
              onChange={handleChange}
              className="form-input"
              placeholder="例: ヤマダ タロウ"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="birthDate" className="form-label">
              生年月日 <span className="required">*</span>
            </label>
            <input
              type="text"
              id="birthDate"
              name="birthDate"
              value={formData.birthDate}
              onChange={handleChange}
              className="form-input"
              placeholder="例: S58.11.22"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="gender" className="form-label">
              性別
            </label>
            <select
              id="gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="form-select"
            >
              <option value="男性">男性</option>
              <option value="女性">女性</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="consultationItem" className="form-label">
              相談項目
            </label>
            <input
              type="text"
              id="consultationItem"
              name="consultationItem"
              value={formData.consultationItem}
              onChange={handleChange}
              className="form-input"
              placeholder="例: 検討項目"
            />
          </div>

          <div className="form-group">
            <label htmlFor="prescriptionType" className="form-label">
              処方箋種別
            </label>
            <select
              id="prescriptionType"
              name="prescriptionType"
              value={formData.prescriptionType}
              onChange={handleChange}
              className="form-select"
            >
              <option value="-">-</option>
              <option value="マイナ">マイナ</option>
              <option value="QR">QR</option>
              <option value="予約済">予約済</option>
            </select>
          </div>

          <div className="modal-actions">
            <button
              type="button"
              onClick={onClose}
              className="btn-cancel"
              disabled={loading}
            >
              キャンセル
            </button>
            <button
              type="submit"
              className="btn-submit"
              disabled={loading}
            >
              {loading ? '登録中...' : '患者を追加'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewPatientModal;
