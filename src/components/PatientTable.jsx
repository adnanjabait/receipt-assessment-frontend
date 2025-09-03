import React, { useEffect, useState, useMemo, useCallback } from "react";
import { patientApi } from "../services/patientApi";
import "./PatientTable.css";

const PatientTable = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sortColumn, setSortColumn] = useState(null);
  const [sortDirection, setSortDirection] = useState("asc");
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({});
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [stats, setStats] = useState({});
  
  const [suggestions, setSuggestions] = useState([]);

  const patientsPerPage = 10;

  // const headerKeyMap = {
  //   "Reference No": "reference_number",
  //   "Patient Name": "name",
  //   "Age": "age",
  //   "Gender": "gender",
  //   "Contact": "contact",
  //   "Doctor Name": "doctor_name",
  //   "Medicine Name": "medicine_name",
  //   "Description": "description",
  // };
  const headerKeyMap = {
    "参照番号": "reference_number",
    "患者名": "name",
    "年齢": "age",
    "性別": "gender",
    "連絡先": "contact",
    "担当医師": "doctor_name",
    "薬名": "medicine_name",
  };

  const headers = Object.keys(headerKeyMap);

  const getCurrentDateTime = () => {
    const now = new Date();
    const weekdays = ["日", "月", "火", "水", "木", "金", "土"];
    return {
      year: now.getFullYear(),
      month: now.getMonth() + 1,
      day: now.getDate(),
      weekday: weekdays[now.getDay()],
      hours: now.getHours().toString().padStart(2, "0"),
      minutes: now.getMinutes().toString().padStart(2, "0"),
    };
  };
  const [currentDateTime, setCurrentDateTime] = useState(getCurrentDateTime());

  useEffect(() => {
    const timer = setInterval(() => setCurrentDateTime(getCurrentDateTime()), 60000);
    return () => clearInterval(timer);
  }, []);

  // Fetch patients whenever page changes
// Extract fetch logic
  const fetchPatients = useCallback(async (page = currentPage) => {
    try {
      setLoading(true);
      const data = await patientApi.getAllPatients(page, patientsPerPage);
      setPatients(data);    
      setTotalPages(data[0].totalPages);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, [currentPage, patientsPerPage]); // dependencies used inside

  useEffect(() => {
    fetchPatients(currentPage);
  }, [currentPage, fetchPatients]);

  // Load stats
  useEffect(() => {
    const loadStats = async () => {
      try {
        const response = await patientApi.getStats?.();
        if (response) setStats(response.data || {});
      } catch (err) {
        console.error("Error loading stats:", err);
      }
    };
    loadStats();
  }, []);

  const handleSort = (header) => {
    const key = headerKeyMap[header];
    if (!key) return;
    if (sortColumn === key) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortColumn(key);
      setSortDirection("asc");
    }
  };

  const sortedPatients = useMemo(() => {
    let sorted = [...patients];
    if (sortColumn) {
      sorted.sort((a, b) => {
        let aVal = a[sortColumn] ?? "";
        let bVal = b[sortColumn] ?? "";
        if (!isNaN(aVal) && !isNaN(bVal)) {
          aVal = Number(aVal);
          bVal = Number(bVal);
        } else {
          aVal = aVal.toString().toLowerCase();
          bVal = bVal.toString().toLowerCase();
        }
        if (aVal > bVal) return sortDirection === "asc" ? 1 : -1;
        if (aVal < bVal) return sortDirection === "asc" ? -1 : 1;
        return 0;
      });
    }
    return sorted;
  }, [patients, sortColumn, sortDirection]);

  //search function
  const handleSearchChange = useCallback((e) => {console.log(e.target.value); setSearchTerm(e.target.value);}, []);
  const clearSearch = () => {
  setSearchTerm("");
  setCurrentPage(1);
  // When clearing search, we need to fetch all patients again
  fetchPatients(1);
};

  const handleFilterChange = (filter) => {
    setCurrentPage(1);
    // Filter logic can be implemented if needed
  };

  const handleSelectSuggestion = async (p) => {
    try {
      console.log("Selected suggestion:", p);

      // Call backend to fetch full prescription details
      const prescription = await patientApi.getPrescription(p.reference_number);
      console.log("Fetched prescription:", prescription);

      // Prescription object keys are slightly different (patient_name vs name)
      // Normalize into your patient structure so table/modal works
      const fullPatient = {
        reference_number: prescription.reference_number,
        name: prescription.patient_name,
        age: prescription.age,
        gender: prescription.gender,
        contact: prescription.contact,
        doctor_name: prescription.doctor_name,
        medicine_name: prescription.medicine_name,
      };

      // Update table state to show only this patient
      setPatients([fullPatient]);
      setSearchTerm(fullPatient.reference_number);
      setCurrentPage(1);
      setTotalPages(1);

      // Optionally, open modal immediately
      // openModal(fullPatient);

    } catch (err) {
      console.error("Error fetching prescription:", err);
      alert("患者の詳細を取得できませんでした。");
    }
  };

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (!searchTerm || searchTerm.length < 3) {
        setSuggestions([]);
        return;
      }

      try {
        console.log("🔍 Fetching references for:", searchTerm);
        const refs = await patientApi.getReferences(searchTerm);
        const refArray = refs.split(",").map(r => r.trim());

        setSuggestions(refArray.map(r => ({ reference_number: r, name: "" })));

      } catch (err) {
        console.error("Error fetching suggestions:", err);
        setSuggestions([]);
      }
    };

    fetchSuggestions();
  }, [searchTerm]);

  const openModal = (patient) => {
    setSelectedPatient(patient);
    setEditForm(patient);
    setIsEditing(false);
  };

  const handleEditChange = (field, value) => setEditForm((prev) => ({ ...prev, [field]: value }));
  
  const handleSave = async () => {
    try {
      console.log("Saving data:", editForm);
      
      // Convert numeric fields to integers
      const updateData = {
        reference_number: editForm.reference_number,
        name: editForm.name || null,
        age: editForm.age ? parseInt(editForm.age, 10) : null, // Convert to integer
        gender: editForm.gender || null,
        contact: editForm.contact || null,
        doctor_name: editForm.doctor_name || null,
        medicine_name: editForm.medicine_name || null
      };

      console.log("Converted data:", updateData);
      
      const success = await patientApi.updatePatientDetails(updateData);

      console.log("Update result:", success);
      
      if (success) {
        setPatients((prev) =>
          prev.map((p) => (p.reference_number === editForm.reference_number ? editForm : p))
        );
        setSelectedPatient(editForm);
        setIsEditing(false);
        alert("更新が成功しました！");
        await fetchPatients(currentPage);
      }
    } catch (err) {
      console.error("Update error:", err);
      alert("更新中にエラーが発生しました: " + err.message);
    }
  };

  const goToPage = (page) => {
    if (page >= 1) setCurrentPage(page);
  };

  const paginationRange = () => {
    const totalNumbers = 5;
    if (totalPages <= totalNumbers) return [...Array(totalPages)].map((_, i) => i + 1);
    const leftSiblingIndex = Math.max(currentPage - 1, 2);
    const rightSiblingIndex = Math.min(currentPage + 1, totalPages - 1);
    const showLeftDots = leftSiblingIndex > 2;
    const showRightDots = rightSiblingIndex < totalPages - 1;
    const pages = [];
    pages.push(1);
    if (showLeftDots) pages.push("...");
    for (let i = leftSiblingIndex; i <= rightSiblingIndex; i++) pages.push(i);
    if (showRightDots) pages.push("...");
    pages.push(totalPages);
    return pages;
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="patient-table-container">
      {/* Dashboard / Stats */}
      <div className="dashboard">
        <div className="date-time">
          <strong>
            {currentDateTime.year}年 {currentDateTime.month}月 {currentDateTime.day}日 ({currentDateTime.weekday}) {currentDateTime.hours}:{currentDateTime.minutes}
          </strong>
        </div>
        <div className="status-group">
          <div><strong>登録 {stats.totalRegistered || 0}件</strong></div>
          <div><strong>対応中 {stats.inProgress || 0}件</strong></div>
        </div>
      </div>

      {/* Filters / Search */}
      <div className="search">
        <div className="tag-group">
          <div className={`tag`} onClick={() => handleFilterChange("own")}>自店舗のみ</div>
          <div className={`tag`} onClick={() => handleFilterChange("all")}>すべての店舗</div>
          <div className={`tag`} onClick={() => handleFilterChange("specific")}>〇〇の患者</div>
          <div className="tag">連絡 {stats.contactItems || 0}件</div>
          <div className="tag">連携エラー {stats.connectionErrors || 0}件</div>
        </div>

        <div className="input-keyword" style={{ position: "relative" }}>
          <input
            type="text"
            className="search-input"
            placeholder="患者氏名、生年月日、ID"
            value={searchTerm}
            onChange={handleSearchChange}
            autoComplete="off"
          />
          {searchTerm && (
            <button
              className="clear-search-btn"
              onClick={clearSearch} // Use the clearSearch function directly
              type="button"
              style={{
                position: "absolute",
                right: 5,
                top: "50%",
                transform: "translateY(-50%)",
              }}
            >
              ✕
            </button>
          )}
          {searchTerm.length >= 3 && (
            <div
              className="search-suggestions"
              style={{
                position: "absolute",
                top: "100%",
                left: 0,
                right: 0,
                background: "#fff",
                border: "1px solid #ccc",
                zIndex: 1000,
                maxHeight: 200,
                overflowY: "auto",
              }}
            >              
             
              {suggestions.map((p, index) => (
                <div
                  key={p.reference_number}
                  className={`suggestion-item ${index % 2 === 0 ? "even" : "odd"}`}
                  onClick={() => handleSelectSuggestion(p)}
                >
                  <span className="suggestion-text">{p.reference_number}</span>
                </div>
              ))}

            </div>
          )}
        </div>
      </div>

      {/* Table Header */}
      <div className="list-patient-head" style={{ gridTemplateColumns: `repeat(${headers.length}, 1fr)` }}>
        {headers.map((col, i) => (
          <div key={i} className="header-col" onClick={() => handleSort(col)}>{col}</div>
        ))}
      </div>

      {/* Table Body */}
      <div className="list-patient-body">
        {sortedPatients.map((patient, rowIndex) => (
          <div
            key={rowIndex}
            className={`list-patient-row ${rowIndex % 2 === 0 ? "highlighted" : ""}`}
            style={{ gridTemplateColumns: `repeat(${headers.length}, 1fr)` }}
            onClick={() => openModal(patient)}
          >
            {headers.map((col, colIndex) => {
              const key = headerKeyMap[col];
              return <div key={colIndex}>{patient[key]}</div>;
            })}
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="pagination">
        <button onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1}>前へ</button>
        {paginationRange().map((page, i) =>
          page === "..." ? <span key={i} className="ellipsis">...</span> :
          <button key={i} className={currentPage === page ? "active-page" : ""} onClick={() => goToPage(page)}>{page}</button>
        )}
        <button onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages}>次へ</button>
      </div>


      {/* Modal */}
      {selectedPatient && (
        <div className="modal-overlay" onClick={() => setSelectedPatient(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h3 className="modal-title">患者詳細</h3>
            <div className="modal-body">
              {Object.entries(headerKeyMap).map(([label, key]) => (
                <div key={key} className="modal-row">
                  <span className="modal-label">{label}:</span>                  
                  {isEditing ? (
                    key === "age" ? (
                      <input 
                        type="number" 
                        value={editForm[key] || ""} 
                        onChange={(e) => handleEditChange(key, e.target.value)}
                      />
                    ) : key === "reference_number" ? (
                      <input 
                        type="text" 
                        value={editForm[key] || ""} 
                        readOnly
                        style={{ backgroundColor: "#f5f5f5", cursor: "not-allowed" }}
                      />
                    ) : (
                      <input 
                        type="text" 
                        value={editForm[key] || ""} 
                        onChange={(e) => handleEditChange(key, e.target.value)} 
                      />
                    )
                  ) : (
                    <span className="modal-value">{selectedPatient[key]}</span>
                  )}
                </div>
              ))}
            </div>
            <div className="modal-actions">
              <div className="modal-actions-left">
                {isEditing ? (
                  <>
                    <button className="modal-save-btn" onClick={handleSave}>保存</button>
                    <button className="modal-cancel-btn" onClick={() => setIsEditing(false)}>キャンセル</button>
                  </>
                ) : (
                  <button className="modal-edit-btn" onClick={() => setIsEditing(true)}>編集</button>
                )}
              </div>
              <div className="modal-actions-right">
                <button className="modal-close-btn" onClick={() => setSelectedPatient(null)}>閉じる</button>
              </div>
            </div>
          </div>
        </div>
      )}


    </div>
  );
};

export default PatientTable;
