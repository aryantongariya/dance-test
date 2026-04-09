// src/App.js
import React, { useState, useEffect,  } from "react";
// import QRCode from "react-qr-code";
// import banner from './logo.jpg'
import "./App.css";

export default function App() {
  // Load data from localStorage on startup
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("dance_students");
    return saved ? JSON.parse(saved) : [];
  });
  
  const [evaluatedStudents, setEvaluatedStudents] = useState(() => {
    const saved = localStorage.getItem("dance_evaluated");
    return saved ? JSON.parse(saved) : [];
  });
  
  const [currentStudent, setCurrentStudent] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showEvaluation, setShowEvaluation] = useState(false);
  const [showAddForm, setShowAddForm] = useState(true);
  const [scores, setScores] = useState({
    technique: 0,
    rhythm: 0,
    expression: 0,
    posture: 0,
    creativity: 0,
    footwork: 0,
    timing: 0,
    presentation: 0,
  });

  // Form for adding new student
  const [newStudent, setNewStudent] = useState({
    studentName: "",
    age: "",
    batch: [],
    danceStyle: [],
    level: "",
  });

  // Save to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem("dance_students", JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem("dance_evaluated", JSON.stringify(evaluatedStudents));
  }, [evaluatedStudents]);

  // Batch timings with checkboxes
  const batchTimingsOptions = [
    { value: "4:00-5:00", label: "🕐 4:00 PM – 5:00 PM" },
    { value: "5:00-6:00", label: "🕑 5:00 PM – 6:00 PM" },
    { value: "6:00-7:00", label: "🕒 6:00 PM – 7:00 PM" },
    { value: "7:00-8:00", label: "🕓 7:00 PM – 8:00 PM" },
    { value: "10:30-11:30", label: "🌅 10:30 AM – 11:30 AM" },
    { value: "11:30-12:30", label: "☀️ 11:30 AM – 12:30 PM" },
  ];

  const danceStyles = [
    { value: "bharatnatyam", label: "Bharatnatyam", icon: "🕉️" },
    { value: "kathak", label: "Kathak", icon: "✨" },
    { value: "kuchipudi", label: "Kuchipudi", icon: "💫" },
    { value: "hiphop", label: "Hip Hop", icon: "🎵" },
    { value: "contemporary", label: "Contemporary", icon: "🌊" },
    { value: "bollywood", label: "Bollywood", icon: "🎬" },
    { value: "folk", label: "Folk Dance", icon: "🎭" },
  ];

  const testLevels = [
    { value: "beginner", label: "Beginner", icon: "🌱" },
    { value: "intermediate", label: "Intermediate", icon: "🌿" },
    { value: "advanced", label: "Advanced", icon: "🌳" },
    { value: "professional", label: "Professional", icon: "⭐" },
    { value: "master", label: "Master", icon: "👑" },
  ];

  const scoringCriteria = [
    { name: "Technique & Form", key: "technique", maxScore: 20, icon: "🎯" },
    { name: "Rhythm & Timing", key: "rhythm", maxScore: 15, icon: "🎵" },
    { name: "Expression & Emotion", key: "expression", maxScore: 15, icon: "💫" },
    { name: "Posture & Alignment", key: "posture", maxScore: 10, icon: "🧘" },
    { name: "Creativity", key: "creativity", maxScore: 10, icon: "✨" },
    { name: "Footwork", key: "footwork", maxScore: 10, icon: "👣" },
    { name: "Timing", key: "timing", maxScore: 10, icon: "⏱️" },
    { name: "Presentation", key: "presentation", maxScore: 10, icon: "🎭" },
  ];

  const handleBatchTimingChange = (timing) => {
    setNewStudent(prev => ({
      ...prev,
      batch: prev.batch.includes(timing)
        ? prev.batch.filter(t => t !== timing)
        : [...prev.batch, timing]
    }));
  };

  const handleStyleChange = (style) => {
    setNewStudent(prev => ({
      ...prev,
      danceStyle: prev.danceStyle.includes(style)
        ? prev.danceStyle.filter(s => s !== style)
        : [...prev.danceStyle, style]
    }));
  };

  const addStudent = () => {
    if (!newStudent.studentName.trim()) {
      alert("⚠️ Please enter student name");
      return;
    }
    if (!newStudent.age) {
      alert("⚠️ Please enter student age");
      return;
    }
    if (newStudent.batch.length === 0) {
      alert("⚠️ Please select at least one batch timing");
      return;
    }
    if (newStudent.danceStyle.length === 0) {
      alert("⚠️ Please select dance style");
      return;
    }
    if (!newStudent.level) {
      alert("⚠️ Please select test level");
      return;
    }

    const id = Date.now();
    const student = {
      id,
      ...newStudent,
      status: "pending",
      addedAt: new Date().toLocaleString(),
    };

    setStudents([...students, student]);
    
    // Reset form
    setNewStudent({
      studentName: "",
      age: "",
      batch: [],
      danceStyle: [],
      level: "",
    });

    alert(`✅ ${student.studentName} added for evaluation!`);
  };

  const startEvaluation = () => {
    const pendingStudents = students.filter(s => s.status === "pending");
    if (pendingStudents.length === 0) {
      alert("No pending students to evaluate! Please add students first.");
      return;
    }
    
    const firstPendingIndex = students.findIndex(s => s.status === "pending");
    setCurrentIndex(firstPendingIndex);
    setCurrentStudent(students[firstPendingIndex]);
    setShowEvaluation(true);
    setShowAddForm(false);
    // Reset scores
    setScores({
      technique: 0,
      rhythm: 0,
      expression: 0,
      posture: 0,
      creativity: 0,
      footwork: 0,
      timing: 0,
      presentation: 0,
    });
  };

  const calculateTotalScore = () => {
    let total = 0;
    scoringCriteria.forEach(criteria => {
      total += scores[criteria.key] || 0;
    });
    return total;
  };

  const calculateGrade = (totalScore) => {
    if (totalScore >= 90) return { grade: "A+", remark: "Outstanding Performer!", icon: "🏆", color: "#FFD700" };
    if (totalScore >= 80) return { grade: "A", remark: "Excellent! Great potential!", icon: "🌟", color: "#C0C0C0" };
    if (totalScore >= 70) return { grade: "B+", remark: "Very Good! Keep shining!", icon: "⭐", color: "#CD7F32" };
    if (totalScore >= 60) return { grade: "B", remark: "Good progress! Keep practicing!", icon: "📈", color: "#FF8C42" };
    if (totalScore >= 50) return { grade: "C", remark: "Satisfactory. More practice needed.", icon: "💪", color: "#95E77E" };
    return { grade: "D", remark: "Need improvement. Join special classes.", icon: "📚", color: "#FF6B6B" };
  };

  const submitEvaluation = () => {
    const totalScore = calculateTotalScore();
    const gradeInfo = calculateGrade(totalScore);
    
    const evaluatedStudent = {
      ...currentStudent,
      scores: { ...scores },
      totalScore: totalScore,
      grade: gradeInfo.grade,
      remark: gradeInfo.remark,
      evaluatedAt: new Date().toLocaleString(),
      status: "evaluated",
    };
    
    // Remove from students list and add to evaluated
    const updatedStudents = students.filter(s => s.id !== currentStudent.id);
    setStudents(updatedStudents);
    setEvaluatedStudents([...evaluatedStudents, evaluatedStudent]);
    
    // Send WhatsApp message
    // const message = generateWhatsAppMessage(currentStudent, totalScore, gradeInfo);
    // window.open(`https://wa.me/918587906794?text=${encodeURIComponent(message)}`, "_blank");
    
    // alert(`✅ ${currentStudent.studentName} evaluated!\nScore: ${totalScore}/100\nGrade: ${gradeInfo.grade}`);
    
    // Move to next pending student
    const nextPendingIndex = updatedStudents.findIndex(s => s.status === "pending");
    if (nextPendingIndex !== -1) {
      setCurrentIndex(nextPendingIndex);
      setCurrentStudent(updatedStudents[nextPendingIndex]);
      // Reset scores
      setScores({
        technique: 0,
        rhythm: 0,
        expression: 0,
        posture: 0,
        creativity: 0,
        footwork: 0,
        timing: 0,
        presentation: 0,
      });
    } else {
      // All students evaluated
      setShowEvaluation(false);
      setShowAddForm(true);
      setCurrentStudent(null);
      alert("🎉 All students have been evaluated!");
    }
  };

  const generateWhatsAppMessage = (student, totalScore, gradeInfo) => {
    const stylesText = student.danceStyle.join(", ");
    const batchText = student.batch.join(", ");
    const levelData = testLevels.find(l => l.value === student.level);
    
    return `🩰 *DANCE TEST RESULTS* 🩰
━━━━━━━━━━━━━━━━━━━━━━
*STUDENT:* ${student.studentName}
*AGE:* ${student.age} years
*BATCH TIMINGS:* ${batchText}
*DANCE STYLE:* ${stylesText}
*LEVEL:* ${levelData?.label || student.level}

━━━━━━━━━━━━━━━━━━━━━━
*SCORES:*
${scoringCriteria.map(c => `${c.icon} ${c.name}: ${scores[c.key]}/${c.maxScore}`).join('\n')}

━━━━━━━━━━━━━━━━━━━━━━
*TOTAL:* ${totalScore}/100
*GRADE:* ${gradeInfo.grade} ${gradeInfo.icon}
*REMARK:* ${gradeInfo.remark}

━━━━━━━━━━━━━━━━━━━━━━
🏆 *A One Natraj Academy* 🏆`;
  };

  const deleteStudent = (id) => {
    const student = students.find(s => s.id === id);
    if (window.confirm(`Remove ${student?.studentName} from queue?`)) {
      const updatedStudents = students.filter(s => s.id !== id);
      setStudents(updatedStudents);
    }
  };

  const deleteEvaluatedStudent = (id) => {
    const student = evaluatedStudents.find(s => s.id === id);
    if (window.confirm(`Remove ${student?.studentName} from records?`)) {
      const updatedEvaluated = evaluatedStudents.filter(s => s.id !== id);
      setEvaluatedStudents(updatedEvaluated);
    }
  };

  const clearAllStudents = () => {
    if (window.confirm("Remove ALL pending students?")) {
      setStudents([]);
    }
  };

  const clearAllEvaluated = () => {
    if (window.confirm("Remove ALL evaluated records?")) {
      setEvaluatedStudents([]);
    }
  };

  const exportResults = () => {
    if (evaluatedStudents.length === 0) {
      alert("No results to export");
      return;
    }
    
    let csv = "Student Name,Age,Batch Timings,Dance Style,Level,Total Score,Grade,Remark,Evaluated At\n";
    evaluatedStudents.forEach(s => {
      csv += `"${s.studentName}",${s.age},"${s.batch.join(", ")}","${s.danceStyle.join(", ")}","${s.level}",${s.totalScore},${s.grade},"${s.remark}","${s.evaluatedAt}"\n`;
    });
    
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `dance_test_results_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    alert("✅ Results exported successfully!");
  };

  const downloadCertificate = (student) => {
    alert(`📸 Certificate for ${student.studentName} will be available in the next update.`);
  };

  return (
    <div className="app-wrapper">
      <nav className="glass-nav">
        <div className="nav-brand">
          {/* <span className="brand-icon">🩰<img src={banner} alt="" /></span> */}
          <span className="brand-text">A ONE NATRAJ ACADEMY</span>
          
        </div>
        <div className="nav-stats">
          <span className="stat-badge">📋 Pending: {students.filter(s => s.status === "pending").length}</span>
          <span className="stat-badge">✅ Evaluated: {evaluatedStudents.length}</span>
          <button className="btn-export-nav" onClick={exportResults}>📥 Export</button>
        </div>
      </nav>

      <div className="main-content">
        {/* Add Students Section */}
        {showAddForm && (
          <div className="glass-card add-student-card">
            <div className="card-header">
              <h2>✨ Add Students for Evaluation</h2>
              <p>Add students one by one, then evaluate them in sequence</p>
            </div>
            
            <div className="form-grid">
              <div className="form-group">
                <label>🩰 Student Name *</label>
                <input 
                  type="text" 
                  placeholder="Enter student name" 
                  value={newStudent.studentName} 
                  onChange={(e) => setNewStudent({ ...newStudent, studentName: e.target.value })}
                />
              </div>
              
              <div className="form-group">
                <label>🎂 Age *</label>
                <input 
                  type="number" 
                  placeholder="Enter age" 
                  value={newStudent.age} 
                  onChange={(e) => setNewStudent({ ...newStudent, age: e.target.value })}
                />
              </div>
            </div>

            <div className="section-title">
              <h3>⏰ Batch Timings *</h3>
              <div className="checkbox-group">
                {batchTimingsOptions.map((timing) => (
                  <label key={timing.value} className="checkbox-label">
                    <input 
                      type="checkbox" 
                      checked={newStudent.batch.includes(timing.value)} 
                      onChange={() => handleBatchTimingChange(timing.value)} 
                    />
                    <span className="checkbox-text">{timing.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="section-title">
              <h3>🎭 Dance Style *</h3>
              <div className="style-grid">
                {danceStyles.map(style => (
                  <div 
                    key={style.value} 
                    className={`style-chip ${newStudent.danceStyle.includes(style.value) ? 'active' : ''}`} 
                    onClick={() => handleStyleChange(style.value)}
                  >
                    <span>{style.icon}</span>
                    <span>{style.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="section-title">
              <h3>📋 Test Level *</h3>
              <div className="level-grid">
                {testLevels.map(level => (
                  <div 
                    key={level.value} 
                    className={`level-card ${newStudent.level === level.value ? 'active' : ''}`} 
                    onClick={() => setNewStudent({ ...newStudent, level: level.value })}
                  >
                    <div className="level-icon">{level.icon}</div>
                    <div className="level-name">{level.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="button-group">
              <button className="btn-secondary" onClick={addStudent}>➕ Add Student</button>
              <button className="btn-primary" onClick={startEvaluation} disabled={students.filter(s => s.status === "pending").length === 0}>
                🎯 Start Evaluation ({students.filter(s => s.status === "pending").length} pending)
              </button>
            </div>

            {/* Pending Students Queue */}
            {students.filter(s => s.status === "pending").length > 0 && (
              <div className="student-queue">
                <div className="queue-header">
                  <h3>📋 Pending Evaluation ({students.filter(s => s.status === "pending").length} students)</h3>
                  <button className="btn-clear" onClick={clearAllStudents}>🗑️ Clear All</button>
                </div>
                <div className="queue-list">
                  {students.filter(s => s.status === "pending").map((student, idx) => (
                    <div key={student.id} className="queue-item">
                      <div className="queue-number">{idx + 1}</div>
                      <div className="queue-info">
                        <h4>{student.studentName}</h4>
                        <p>{student.danceStyle.join(", ")} • {testLevels.find(l => l.value === student.level)?.label}</p>
                        <small>⏰ {student.batch.join(", ")}</small>
                      </div>
                      <button className="queue-delete" onClick={() => deleteStudent(student.id)}>🗑️</button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Evaluation Section */}
        {showEvaluation && currentStudent && (
          <div className="glass-card evaluation-card">
            <div className="evaluation-progress">
              <div className="progress-text">
                Evaluating: {students.filter(s => s.status === "pending").findIndex(s => s.id === currentStudent.id) + 1} of {students.filter(s => s.status === "pending").length}
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${((students.filter(s => s.status === "pending").findIndex(s => s.id === currentStudent.id)) / students.filter(s => s.status === "pending").length) * 100}%` }}></div>
              </div>
            </div>

            <div className="current-student-card">
              <div className="student-avatar-large">🩰</div>
              <div className="student-info-large">
                <h2>{currentStudent.studentName}</h2>
                <div className="student-details-grid">
                  <span>🎂 Age: {currentStudent.age} years</span>
                  <span>⏰ Batch: {currentStudent.batch.join(", ")}</span>
                  <span>🎭 Style: {currentStudent.danceStyle.join(", ")}</span>
                  <span>📋 Level: {testLevels.find(l => l.value === currentStudent.level)?.label}</span>
                </div>
              </div>
            </div>

            <div className="scores-section">
              <h3>🎯 Scoring Criteria</h3>
              {scoringCriteria.map(criteria => (
                <div key={criteria.key} className="score-card">
                  <div className="score-header">
                    <span className="score-icon">{criteria.icon}</span>
                    <span className="score-name">{criteria.name}</span>
                    <span className="score-max">Max: {criteria.maxScore}</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max={criteria.maxScore} 
                    value={scores[criteria.key]} 
                    onChange={(e) => setScores({ ...scores, [criteria.key]: parseInt(e.target.value) })} 
                  />
                  <div className="score-value">{scores[criteria.key]} / {criteria.maxScore}</div>
                </div>
              ))}
            </div>

            <div className="score-summary">
              <div className="total-score">Total Score: {calculateTotalScore()}/100</div>
              <div className="grade-preview">Grade: {calculateGrade(calculateTotalScore()).grade}</div>
            </div>

            <button className="btn-submit-evaluation" onClick={submitEvaluation}>
              {students.filter(s => s.status === "pending").length === 1 ? "🏆 Complete & Finish" : "✅ Submit & Next Student"}
            </button>
          </div>
        )}

        {/* Evaluated Students Results */}
        {evaluatedStudents.length > 0 && showAddForm && (
          <div className="glass-card results-card">
            <div className="results-header">
              <h2>📊 Evaluated Students ({evaluatedStudents.length})</h2>
              <div className="results-actions">
                <button className="btn-export" onClick={exportResults}>📥 Export CSV</button>
                <button className="btn-clear-results" onClick={clearAllEvaluated}>🗑️ Clear All</button>
              </div>
            </div>
            <div className="results-grid">
              {evaluatedStudents.map((student, idx) => {
                const gradeInfo = calculateGrade(student.totalScore);
                return (
                  <div key={student.id} className="result-item">
                    <div className="result-rank">{idx + 1}</div>
                    <div className="result-details">
                      <h4>{student.studentName}</h4>
                      <p>{student.danceStyle.join(", ")} • {testLevels.find(l => l.value === student.level)?.label}</p>
                      <p className="result-batch">⏰ {student.batch.join(", ")}</p>
                      <p className="result-date">📅 {student.evaluatedAt}</p>
                    </div>
                    <div className="result-score-info">
                      <div className="result-score" style={{ color: gradeInfo.color }}>{student.totalScore}</div>
                      <div className="result-grade" style={{ background: gradeInfo.color }}>{student.grade}</div>
                      <button className="btn-certificate-small" onClick={() => downloadCertificate(student)}>📸 Cert</button>
                    </div>
                  </div>
                );
              })}
            </div>
            <button className="btn-add-more" onClick={() => {
              setShowAddForm(true);
            }}>➕ Add More Students</button>
          </div>
        )}
      </div>
    </div>
  );
}