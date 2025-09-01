import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { patientApi } from '../services/patientApi';
import './PatientsListPage.css';

const PatientsListPage = ({ refreshTrigger, onPatientSelect }) => {
  const [allPatients, setAllPatients] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('own');
  const [sortColumn, setSortColumn] = useState(null);
  const [sortDirection, setSortDirection] = useState('asc');

  // Get current date and time
  const getCurrentDateTime = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    const day = now.getDate();
    const weekdays = ['日', '月', '火', '水', '木', '金', '土'];
    const weekday = weekdays[now.getDay()];
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    
    return { year, month, day, weekday, hours, minutes };
  };

  const [currentDateTime, setCurrentDateTime] = useState(getCurrentDateTime());

  // Update time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDateTime(getCurrentDateTime());
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  // Debounce search term to avoid excessive API calls
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Load initial data
  useEffect(() => {
    loadPatients();
    loadStats();
  }, [activeFilter, refreshTrigger]);

  // Load patients when debounced search term changes
  useEffect(() => {
    if (debouncedSearchTerm !== undefined) {
      loadPatients();
    }
  }, [debouncedSearchTerm]);

  const loadPatients = useCallback(async () => {
    try {
      setLoading(true);
      const filters = {
        storeType: activeFilter,
        search: debouncedSearchTerm
      };
      const response = await patientApi.getPatients(filters);
      setAllPatients(response.data);
      setError(null);
    } catch (err) {
      setError('患者データの読み込みに失敗しました');
      console.error('Error loading patients:', err);
    } finally {
      setLoading(false);
    }
  }, [activeFilter, debouncedSearchTerm]);

  const loadStats = async () => {
    try {
      const response = await patientApi.getStats();
      setStats(response.data);
    } catch (err) {
      console.error('Error loading stats:', err);
    }
  };

  const handleSort = useCallback((column) => {
    if (sortColumn === column) {
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortColumn(column);
      setSortDirection('asc');
    }
  }, [sortColumn]);

  // Filter and sort patients based on current state with search matching all fields
  const filteredAndSortedPatients = useMemo(() => {
    let filtered = [...allPatients];

    // Apply client-side search for real-time filtering across all fields
    if (searchTerm && searchTerm !== debouncedSearchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(patient =>
        patient.patientName.toLowerCase().includes(term) ||
        patient.patientKana.toLowerCase().includes(term) ||
        patient.birthDate.includes(term) ||
        (patient.receptionNumber && patient.receptionNumber.toString().includes(term)) ||
        (patient.id && patient.id.toString().includes(term)) ||
        (patient.storeName && patient.storeName.toLowerCase().includes(term)) ||
        (patient.arrivalTime && patient.arrivalTime.includes(term)) ||
        (patient.gender && patient.gender.toLowerCase().includes(term)) ||
        (patient.consultationItem && patient.consultationItem.toLowerCase().includes(term)) ||
        (patient.prescriptionType && patient.prescriptionType.toLowerCase().includes(term)) ||
        (patient.status && patient.status.toLowerCase().includes(term))
      );
    }

    // Apply sorting
    if (sortColumn) {
      filtered.sort((a, b) => {
        let aValue = a[sortColumn] || '';
        let bValue = b[sortColumn] || '';

        if (typeof aValue === 'string') {
          aValue = aValue.toLowerCase();
          bValue = bValue.toLowerCase();
        }

        const result = aValue > bValue ? 1 : aValue < bValue ? -1 : 0;
        return sortDirection === 'asc' ? result : -result;
      });
    }

    return filtered;
  }, [allPatients, searchTerm, debouncedSearchTerm, sortColumn, sortDirection]);

  const handleRowClick = useCallback((patient) => {
    if (onPatientSelect) {
      onPatientSelect(patient);
    }
  }, [onPatientSelect]);

  const handleSearchChange = useCallback((e) => {
    setSearchTerm(e.target.value);
  }, []);

  const handleFilterChange = useCallback((filter) => {
    setActiveFilter(filter);
  }, []);

  const getSortIcon = () => (
    <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg" style={{transform: 'rotate(-90deg)'}}>
      <g clipPath="url(#clip0_1_200)">
        <mask id="mask0_1_200" style={{maskType: 'luminance'}} maskUnits="userSpaceOnUse" x="0" y="0" width="16" height="17">
          <path d="M-6.99382e-07 0.500001L0 16.5L16 16.5L16 0.5L-6.99382e-07 0.500001Z" fill="white"/>
        </mask>
        <g mask="url(#mask0_1_200)">
          <path fillRule="evenodd" clipRule="evenodd" d="M5.13333 13.301L6.66667 11.8344L7.33333 12.501L4.66667 15.2344L2 12.501L2.66667 11.8344L4.13333 13.301L4.13333 2.50107L5.13333 2.50107L5.13333 13.301ZM8.66667 5.16667L8 4.5L10.6667 1.76667L13.3333 4.5L12.6667 5.16667L11.1333 3.7L11.1333 14.5L10.1333 14.5L10.1333 3.7L8.66667 5.16667Z" fill="#1469AF"/>
        </g>
      </g>
      <defs>
        <clipPath id="clip0_1_200">
          <rect width="16" height="16" fill="white"/>
        </clipPath>
      </defs>
    </svg>
  );

  const renderCommentIcon = (contactCount) => (
    <div className="comment-section">
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 1.33334C8.63611 1.33334 2.66663 7.1473 2.66663 14.3194C2.66663 18.0469 4.28168 21.4052 6.86438 23.7736L6.85841 23.7728C9.1422 25.8903 11.9832 28.6233 18.1375 30.6667V27.1372C24.4847 26.1406 29.3333 20.7825 29.3333 14.3194C29.3333 7.1473 23.3637 1.33334 16 1.33334ZM22.3382 16.2811C21.2258 16.2811 20.3241 15.4027 20.3241 14.3194C20.3241 13.236 21.2258 12.3577 22.3382 12.3577C23.4506 12.3577 24.3524 13.236 24.3524 14.3194C24.3524 15.4027 23.4506 16.2811 22.3382 16.2811ZM16 16.2811C14.8875 16.2811 13.9858 15.4027 13.9858 14.3194C13.9858 13.236 14.8875 12.3577 16 12.3577C17.1123 12.3577 18.014 13.236 18.014 14.3194C18.014 15.4027 17.1123 16.2811 16 16.2811ZM11.6757 14.3194C11.6757 15.4027 10.774 16.2811 9.66163 16.2811C8.54927 16.2811 7.64755 15.4027 7.64755 14.3194C7.64755 13.236 8.54927 12.3577 9.66163 12.3577C10.774 12.3577 11.6757 13.236 11.6757 14.3194Z" fill="#2C81C6"/>
      </svg>
      {contactCount > 0 && (
        <div className="notification-badge">
          <div className="badge-count">{contactCount}</div>
        </div>
      )}
    </div>
  );

  if (loading && !allPatients.length) {
    return <div className="loading-state">読み込み���...</div>;
  }

  if (error) {
    return <div className="error-state">{error}</div>;
  }

  return (
    <div className="patients-main">
      {/* Dashboard Section */}
      <div className="dashboard-section">
        <div className="date-time-display">
          <div className="date-part">{currentDateTime.year}</div>
          <div className="text-part">年</div>
          <div className="date-part">{currentDateTime.month}</div>
          <div className="text-part">月</div>
          <div className="date-part">{currentDateTime.day}</div>
          <div className="text-part">日</div>
          <div className="text-part">(</div>
          <div className="date-part">{currentDateTime.weekday}</div>
          <div className="text-part">)</div>
          <div className="date-part">{currentDateTime.hours}</div>
          <div className="text-part">:</div>
          <div className="date-part">{currentDateTime.minutes}</div>
        </div>
        <div className="stats-display">
          <div className="stat-item">
            <div className="stat-text">登録</div>
            <div className="stat-data">{stats.totalRegistered || 123}</div>
            <div className="stat-text">件</div>
          </div>
          <svg width="8" height="24" viewBox="0 0 8 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 2V22" stroke="#ACCCE0"/>
          </svg>
          <div className="stat-item">
            <div className="stat-text">対応中</div>
            <div className="stat-data">{stats.inProgress || 6}</div>
            <div className="stat-text">件</div>
          </div>
        </div>
      </div>

      {/* Search Section */}
      <div className="search-section">
        <div className="filter-tags">
          <div
            className={`filter-tag ${activeFilter === 'own' ? 'current-filter' : 'clickable-filter'}`}
            onClick={() => handleFilterChange('own')}
          >
            <div className="filter-text">自店舗のみ</div>
          </div>
          <div
            className={`filter-tag ${activeFilter === 'all' ? 'current-filter' : 'clickable-filter'}`}
            onClick={() => handleFilterChange('all')}
          >
            <div className="filter-text">すべての店舗</div>
          </div>
          <div
            className={`filter-tag ${activeFilter === 'specific' ? 'current-filter' : 'clickable-filter'}`}
            onClick={() => handleFilterChange('specific')}
          >
            <div className="filter-text">〇〇の患者</div>
          </div>
          <div className="filter-tag clickable-filter">
            <div className="filter-text">連絡</div>
            <div className="filter-data">{stats.contactItems || 4}</div>
            <div className="filter-text">件</div>
          </div>
          <div className="filter-tag unclickable-filter">
            <div className="filter-text">連携エラー</div>
            <div className="filter-data">{stats.connectionErrors || 0}</div>
            <div className="filter-text">件</div>
          </div>
        </div>
        <div className="search-input-wrapper">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g clipPath="url(#clip0_1_194)">
              <mask id="mask0_1_194" style={{maskType: 'luminance'}} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
                <path d="M24 0H0V24H24V0Z" fill="white"/>
              </mask>
              <g mask="url(#mask0_1_194)">
                <path d="M21 20.5L15 14.5C16.2 13.2 16.9 11.4 16.9 9.5C17 5.4 13.6 2 9.5 2C5.4 2 2 5.4 2 9.5C2 13.6 5.3 17 9.5 17C11.2 17 12.7 16.4 14 15.5L20 21.5L21 20.5ZM3.5 9.5C3.5 6.2 6.2 3.5 9.5 3.5C12.8 3.5 15.5 6.2 15.5 9.5C15.5 12.8 12.8 15.5 9.5 15.5C6.2 15.5 3.5 12.8 3.5 9.5Z" fill="#2C81C6"/>
              </g>
            </g>
            <defs>
              <clipPath id="clip0_1_194">
                <rect width="24" height="24" fill="white"/>
              </clipPath>
            </defs>
          </svg>
          <input
            type="text"
            className="search-input"
            placeholder="患者氏名、生年月日、ID"
            value={searchTerm}
            onChange={handleSearchChange}
          />
        </div>
      </div>

      {/* Patient List Section */}
      <div className="patient-list-container">
        {/* Table Header */}
        <div className="table-header">
          <div className="header-col store-col" onClick={() => handleSort('storeName')}>
            <div className="header-text">店舗</div>
            {getSortIcon()}
          </div>
          <div className="header-col reception-col" onClick={() => handleSort('receptionNumber')}>
            <div className="header-text">受付</div>
            {getSortIcon()}
          </div>
          <div className="header-col arrival-col" onClick={() => handleSort('arrivalTime')}>
            <div className="header-text">来店</div>
            {getSortIcon()}
          </div>
          <div className="header-col patient-col" onClick={() => handleSort('patientName')}>
            <div className="header-text">患者氏名</div>
            {getSortIcon()}
          </div>
          <div className="header-col birth-col" onClick={() => handleSort('birthDate')}>
            <div className="header-text">生年月日</div>
            {getSortIcon()}
          </div>
          <div className="header-col gender-col" onClick={() => handleSort('gender')}>
            <div className="header-text">性別</div>
            {getSortIcon()}
          </div>
          <div className="header-col item-col" onClick={() => handleSort('consultationItem')}>
            <div className="header-text">項目</div>
            {getSortIcon()}
          </div>
          <div className="header-col prescription-col" onClick={() => handleSort('prescriptionType')}>
            <div className="header-text">処方箋</div>
            {getSortIcon()}
          </div>
          <div className="header-col status-col" onClick={() => handleSort('status')}>
            <div className="header-text">状態</div>
            {getSortIcon()}
          </div>
          <div className="header-col contact-col">
            <div className="header-text">連絡</div>
            {getSortIcon()}
          </div>
        </div>

        {/* Table Body */}
        <div className="table-body">
          {filteredAndSortedPatients.length === 0 && !loading && (
            <div className="no-patients-message">
              {searchTerm ? '検索結果が見��かりません' : '患者データがありません'}
            </div>
          )}
          {filteredAndSortedPatients.map((patient, index) => (
            <div
              key={patient.id}
              className="patient-row"
              onClick={() => handleRowClick(patient)}
            >
              <div className={`patient-row-inner ${index % 2 === 0 ? 'alternate-row' : ''}`}>
                <div className="store-cell">
                  <div className="store-name">{patient.storeName || '上野御徒町店'}</div>
                </div>
                <div className="reception-cell">
                  <div className="reception-number">{patient.receptionNumber || (index + 1)}</div>
                </div>
                <div className="arrival-cell">
                  <div className="arrival-time">{patient.arrivalTime || '10:00'}</div>
                </div>
                <div className="patient-cell">
                  <div className="patient-kana">{patient.patientKana || 'ヤマダ タツヤ'}</div>
                  <div className="patient-name">{patient.patientName || '山田 竜也'}</div>
                </div>
                <div className="birth-cell">
                  <div className="birth-date">{patient.birthDate || 'S58.11.22'}</div>
                </div>
                <div className="gender-cell">
                  <div className="gender">{patient.gender || '男性'}</div>
                </div>
                <div className="item-cell">
                  <div className="consultation-item">{patient.consultationItem || '検討項目'}</div>
                </div>
                <div className="prescription-cell">
                  <div className="prescription-type">{patient.prescriptionType || (index === 0 ? 'マイナ' : index === 1 ? 'QR' : index === 2 ? 'マイナ' : index === 5 ? '予約済' : '-')}</div>
                </div>
                <div className="status-cell">
                  <div className="patient-status">{patient.status || (index === 0 ? '連携済' : index === 1 ? '読取済' : index === 2 ? '仮保存' : '-')}</div>
                </div>
                <div className="contact-cell">
                  {renderCommentIcon(patient.contactCount || (index < 3 ? 1 : 0))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PatientsListPage;
