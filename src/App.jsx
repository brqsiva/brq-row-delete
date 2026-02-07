import { useState, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [rows, setRows] = useState([{ id: 1, name: '', age: '18', salary: '' }])
  const containerRef = useRef(null)
  const rowRefs = useRef([])

  // Add a new row
  const addRow = () => {
    const newId = rows.length > 0 ? Math.max(...rows.map(r => r.id)) + 1 : 1
    setRows([...rows, { id: newId, name: '', age: '18', salary: '' }])
  }

  // Delete a row
  const deleteRow = (rowId) => {
    if (rows.length <= 1) return // Don't delete the last row
    
    setRows(rows.filter(row => row.id !== rowId))
  }

  // Update row data
  const updateRow = (rowId, field, value) => {
    setRows(rows.map(row => 
      row.id === rowId ? { ...row, [field]: value } : row
    ))
  }

  // Handle Tab key press in last field
  const handleLastFieldKeyDown = (e, rowId, fieldName) => {
    if (e.key === 'Tab' && !e.shiftKey) {
      // Check if this is the last field of the last row
      const currentRowIndex = rows.findIndex(r => r.id === rowId)
      const isLastRow = currentRowIndex === rows.length - 1
      const isSalaryField = fieldName === 'salary'
      
      if (isLastRow && isSalaryField) {
        e.preventDefault()
        addRow()
        
        // Focus on the name field of the new row after a brief delay
        setTimeout(() => {
          const newRowIndex = rows.length
          const nameInput = document.querySelector(`input[name="name_${newRowIndex + 1}"]`)
          if (nameInput) nameInput.focus()
        }, 10)
      }
    }
    
    // Handle Delete key to delete the current row
    if (e.key === 'Delete') {
      e.preventDefault()
      deleteRow(rowId)
      
      // Focus on the previous row's salary field after deletion
      setTimeout(() => {
        const currentRowIndex = rows.findIndex(r => r.id === rowId)
        if (currentRowIndex > 0) {
          const prevRow = rows[currentRowIndex - 1]
          const salaryInput = document.querySelector(`input[name="salary_${prevRow.id}"]`)
          if (salaryInput) salaryInput.focus()
        }
      }, 10)
    }
  }

  // Generate age options for dropdown
  const ageOptions = Array.from({ length: 18 }, (_, i) => i + 18)

  return (
    <div className="app-container" ref={containerRef}>
      <div className="form-container">
        <h1>Employee Data Entry</h1>
        <div className="instructions">
          <p>• Press <strong>Tab</strong> on the last field to add a new row</p>
          <p>• Press <strong>Delete</strong> key to delete the current row</p>
        </div>
        
        <div className="form-header">
          <div className="header-cell">SL No</div>
          <div className="header-cell">Name</div>
          <div className="header-cell">Age</div>
          <div className="header-cell">Salary</div>
          <div className="header-cell">Actions</div>
        </div>

        {rows.map((row, index) => (
          <div 
            key={row.id} 
            className="form-row"
            ref={el => rowRefs.current[index] = el}
          >
            <div className="input-cell">
              <div className="slno-display">{index + 1}</div>
            </div>
            
            <div className="input-cell">
              <input
                type="text"
                value={row.name}
                onChange={(e) => updateRow(row.id, 'name', e.target.value)}
                placeholder="Enter name"
                name={`name_${row.id}`}
                onKeyDown={(e) => {
                  if (e.key === 'Delete') {
                    e.preventDefault()
                    deleteRow(row.id)
                  }
                }}
              />
            </div>
            
            <div className="input-cell">
              <select
                value={row.age}
                onChange={(e) => updateRow(row.id, 'age', e.target.value)}
                name={`age_${row.id}`}
                onKeyDown={(e) => {
                  if (e.key === 'Delete') {
                    e.preventDefault()
                    deleteRow(row.id)
                  }
                }}
              >
                {ageOptions.map(age => (
                  <option key={age} value={age}>{age}</option>
                ))}
              </select>
            </div>
            
            <div className="input-cell">
              <input
                type="number"
                value={row.salary}
                onChange={(e) => updateRow(row.id, 'salary', e.target.value)}
                onKeyDown={(e) => handleLastFieldKeyDown(e, row.id, 'salary')}
                placeholder="Enter salary"
                name={`salary_${row.id}`}
              />
            </div>
            
            <div className="input-cell">
              <button
                onClick={() => deleteRow(row.id)}
                className="delete-btn"
                title="Delete Row"
              >
                ×
              </button>
            </div>
          </div>
        ))}

        <div className="form-footer">
          <button onClick={addRow} className="add-btn">
            + Add Row (or Tab from last field)
          </button>
          <div className="row-count">
            Total Rows: {rows.length}
          </div>
        </div>

        <div className="data-preview">
          <h3>Current Data:</h3>
          <pre>{JSON.stringify(rows, null, 2)}</pre>
        </div>
      </div>
    </div>
  )
}

export default App