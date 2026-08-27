import { useState } from 'react'
import './App.css'

const subjects = [
  'Web Technologies',
  'Data Structures',
  'Database Management Systems',
  'Computer Networks',
]

function getGrade(mark) {
  if (mark >= 90.5) return { grade: 'A+', points: 10 }
  if (mark >= 80.5) return { grade: 'A', points: 9 }
  if (mark >= 70.5) return { grade: 'B+', points: 8 }
  if (mark >= 60.5) return { grade: 'B', points: 7 }
  if (mark >= 50.5) return { grade: 'C+', points: 6 }
  if (mark >= 40.5) return { grade: 'C', points: 5 }
  if (mark >= 40) return { grade: 'D', points: 4 }

  return { grade: 'F', points: 0 }
}

function StudentDetails({ student, setStudent }) {
  const handleChange = (e) => {
    const { name, value } = e.target

    setStudent((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  return (
    <section className="card">
      <div className="section-heading">
        <h2>Student Details</h2>
        <p>Enter the student's basic information</p>
      </div>

      <div className="student-grid">
        <div className="form-group">
          <label htmlFor="name">Student Name</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter student name"
            value={student.name}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="registrationNumber">
            Registration Number
          </label>
          <input
            id="registrationNumber"
            name="registrationNumber"
            type="text"
            placeholder="Enter registration number"
            value={student.registrationNumber}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="semester">Semester</label>
          <select
            id="semester"
            name="semester"
            value={student.semester}
            onChange={handleChange}
          >
            <option value="">Select semester</option>

            {[1, 2, 3, 4, 5, 6, 7, 8].map((semester) => (
              <option key={semester} value={semester}>
                Semester {semester}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="program">Program / Branch</label>
          <input
            id="program"
            name="program"
            type="text"
            placeholder="e.g. B.Tech CSE"
            value={student.program}
            onChange={handleChange}
          />
        </div>
      </div>
    </section>
  )
}

function SubjectMarks({ marks, setMarks, errors }) {
  const handleMarkChange = (index, field, value) => {
    setMarks((prev) =>
      prev.map((subject, subjectIndex) =>
        subjectIndex === index
          ? {
              ...subject,
              [field]: value,
            }
          : subject
      )
    )
  }

  return (
    <section className="card">
      <div className="section-heading">
        <h2>Subject-wise Marks</h2>
        <p>
          Enter MSE and ESE marks out of 100. They will be converted to 30%
          and 70% respectively.
        </p>
      </div>

      <div className="marks-table-wrapper">
        <table className="marks-table">
          <thead>
            <tr>
              <th>Subject</th>
              <th>
                MSE
                <br />
                <span>100 Marks</span>
              </th>
              <th>
                ESE
                <br />
                <span>100 Marks</span>
              </th>
              <th>
                Final
                <br />
                <span>100 Marks</span>
              </th>
              <th>
                Credits
                <br />
                <span>x</span>
              </th>
            </tr>
          </thead>

          <tbody>
            {marks.map((subject, index) => (
              <tr key={subject.name}>
                <td className="subject-name">
                  <span className="subject-number">{index + 1}</span>
                  {subject.name}
                </td>

                <td>
                  <input
                    className={errors[index]?.mse ? 'input-error' : ''}
                    type="number"
                    min="0"
                    max="100"
                    step="0.01"
                    placeholder="0 - 100"
                    value={subject.mse}
                    onChange={(e) =>
                      handleMarkChange(index, 'mse', e.target.value)
                    }
                  />

                  {errors[index]?.mse && (
                    <small className="error-message">
                      {errors[index].mse}
                    </small>
                  )}
                </td>

                <td>
                  <input
                    className={errors[index]?.ese ? 'input-error' : ''}
                    type="number"
                    min="0"
                    max="100"
                    step="0.01"
                    placeholder="0 - 100"
                    value={subject.ese}
                    onChange={(e) =>
                      handleMarkChange(index, 'ese', e.target.value)
                    }
                  />

                  {errors[index]?.ese && (
                    <small className="error-message">
                      {errors[index].ese}
                    </small>
                  )}
                </td>

                <td>
                  <div className="final-mark">
                    {subject.final === null
                      ? '--'
                      : subject.final.toFixed(2)}
                  </div>
                </td>

                <td>
                  <input
                    className={errors[index]?.credits ? 'input-error' : ''}
                    type="number"
                    min="1"
                    max="10"
                    step="1"
                    placeholder="e.g. 4"
                    value={subject.credits}
                    onChange={(e) =>
                      handleMarkChange(index, 'credits', e.target.value)
                    }
                  />

                  {errors[index]?.credits && (
                    <small className="error-message">
                      {errors[index].credits}
                    </small>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="conversion-note">
        <strong>Mark Conversion:</strong>
        <span>
          Final Marks = (MSE × 30%) + (ESE × 70%)
        </span>
      </div>
    </section>
  )
}

function ResultSummary({ result, student }) {
  if (!result) {
    return null
  }

  return (
    <section className="result-card">
      <div className="result-header">
        <div>
          <p className="result-label">SEMESTER RESULT</p>
          <h2>Result Summary</h2>
        </div>

        <div className={result.passed ? 'status pass' : 'status fail'}>
          {result.passed ? 'PASS' : 'FAIL'}
        </div>
      </div>

      <div className="student-summary">
        <div>
          <span>Student Name</span>
          <strong>{student.name}</strong>
        </div>

        <div>
          <span>Registration Number</span>
          <strong>{student.registrationNumber}</strong>
        </div>

        <div>
          <span>Semester</span>
          <strong>{student.semester}</strong>
        </div>

        <div>
          <span>Program / Branch</span>
          <strong>{student.program}</strong>
        </div>
      </div>

      <div className="result-table-wrapper">
        <table className="result-table">
          <thead>
            <tr>
              <th>Subject</th>
              <th>MSE</th>
              <th>ESE</th>
              <th>Final</th>
              <th>Credits</th>
              <th>Grade</th>
              <th>Grade Point</th>
              <th>Points × Credits</th>
            </tr>
          </thead>

          <tbody>
            {result.subjectResults.map((subject) => (
              <tr key={subject.name}>
                <td>{subject.name}</td>
                <td>{subject.mse.toFixed(2)}</td>
                <td>{subject.ese.toFixed(2)}</td>
                <td className="result-final-mark">
                  {subject.final.toFixed(2)}
                </td>
                <td>{subject.credits}</td>
                <td className="grade-cell">{subject.grade}</td>
                <td>{subject.gradePoints}</td>
                <td>{subject.weightedPoints.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="result-stats">
        <div className="stat-box">
          <span>Total Credits</span>
          <strong>{result.totalCredits}</strong>
        </div>

        <div className="stat-box">
          <span>Weighted Grade Points</span>
          <strong>{result.weightedPoints.toFixed(2)}</strong>
        </div>

        <div className="stat-box">
          <span>Maximum Grade Points</span>
          <strong>{result.maxPossiblePoints.toFixed(2)}</strong>
        </div>

        <div className="stat-box cgpa-box">
          <span>CGPA</span>
          <strong>{result.cgpa.toFixed(2)} / 10</strong>
        </div>

        <div className="stat-box">
          <span>Percentage</span>
          <strong>{result.percentage.toFixed(2)}%</strong>
        </div>

        <div className="stat-box">
          <span>Overall Result</span>
          <strong className={result.passed ? 'text-pass' : 'text-fail'}>
            {result.passed ? 'PASS' : 'FAIL'}
          </strong>
        </div>
      </div>

      <div className="formula-note">
        <strong>CGPA Calculation:</strong>

        <span>
          Maximum Grade Points = Total Credits × 10
        </span>

        <span>
          CGPA = (Total Weighted Grade Points ÷ Maximum Grade Points) × 10
        </span>

        <span>
          Subject Points = Grade Point × Credits
        </span>
      </div>
    </section>
  )
}

function App() {
  const [student, setStudent] = useState({
    name: '',
    registrationNumber: '',
    semester: '',
    program: '',
  })

  const [marks, setMarks] = useState(
    subjects.map((subject) => ({
      name: subject,
      mse: '',
      ese: '',
      credits: '',
      final: null,
    }))
  )

  const [errors, setErrors] = useState([])
  const [result, setResult] = useState(null)

  const validateMarks = () => {
    const newErrors = marks.map((subject) => {
      const subjectErrors = {}

      if (subject.mse === '') {
        subjectErrors.mse = 'Required'
      } else if (
        Number(subject.mse) < 0 ||
        Number(subject.mse) > 100
      ) {
        subjectErrors.mse = 'Enter 0-100'
      }

      if (subject.ese === '') {
        subjectErrors.ese = 'Required'
      } else if (
        Number(subject.ese) < 0 ||
        Number(subject.ese) > 100
      ) {
        subjectErrors.ese = 'Enter 0-100'
      }

      if (subject.credits === '') {
        subjectErrors.credits = 'Required'
      } else if (
        Number(subject.credits) < 1 ||
        Number(subject.credits) > 10
      ) {
        subjectErrors.credits = 'Enter 1-10'
      }

      return subjectErrors
    })

    setErrors(newErrors)

    return newErrors.every(
      (subjectError) => Object.keys(subjectError).length === 0
    )
  }

  const handleCalculate = () => {
    const validMarks = validateMarks()

    if (!student.name.trim()) {
      alert('Please enter the student name.')
      return
    }

    if (!student.registrationNumber.trim()) {
      alert('Please enter the registration number.')
      return
    }

    if (!student.semester) {
      alert('Please select the semester.')
      return
    }

    if (!student.program.trim()) {
      alert('Please enter the program / branch.')
      return
    }

    if (!validMarks) {
      return
    }

    const subjectResults = marks.map((subject) => {
      const mse = Number(subject.mse)
      const ese = Number(subject.ese)
      const credits = Number(subject.credits)

      const convertedMse = mse * 0.3
      const convertedEse = ese * 0.7
      const final = convertedMse + convertedEse

      const gradeInfo = getGrade(final)

      const weightedPoints = gradeInfo.points * credits

      return {
        ...subject,
        mse,
        ese,
        credits,
        convertedMse,
        convertedEse,
        final,
        grade: gradeInfo.grade,
        gradePoints: gradeInfo.points,
        weightedPoints,
      }
    })

    const totalCredits = subjectResults.reduce(
      (sum, subject) => sum + subject.credits,
      0
    )

    const weightedPoints = subjectResults.reduce(
      (sum, subject) => sum + subject.weightedPoints,
      0
    )

    const maxPossiblePoints = totalCredits * 10

    const cgpa =
      maxPossiblePoints > 0
        ? (weightedPoints / maxPossiblePoints) * 10
        : 0

    const totalMarks = subjectResults.reduce(
      (sum, subject) => sum + subject.final,
      0
    )

    const percentage = totalMarks / subjectResults.length

    const passed = subjectResults.every(
      (subject) => subject.grade !== 'F'
    )

    setMarks(subjectResults)

    setResult({
      subjectResults,
      totalMarks,
      percentage,
      totalCredits,
      weightedPoints,
      maxPossiblePoints,
      cgpa,
      passed,
    })

    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: 'smooth',
    })
  }

  const handleReset = () => {
    setStudent({
      name: '',
      registrationNumber: '',
      semester: '',
      program: '',
    })

    setMarks(
      subjects.map((subject) => ({
        name: subject,
        mse: '',
        ese: '',
        credits: '',
        final: null,
      }))
    )

    setErrors([])
    setResult(null)

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div>
            <h1>Semester Result</h1>
            <p>VIT Student Result Preparation System</p>
          </div>
        </div>
      </header>

      <main className="container">
        <div className="page-intro">
          <span className="eyebrow">ACADEMIC RESULTS</span>

          <h2>Semester Result</h2>

          <p>
            Enter student details, MSE and ESE marks, and credits for
            each subject to calculate the semester result and CGPA.
          </p>
        </div>

        <StudentDetails
          student={student}
          setStudent={setStudent}
        />

        <SubjectMarks
          marks={marks}
          setMarks={setMarks}
          errors={errors}
        />

        <div className="action-buttons">
          <button
            className="calculate-button"
            type="button"
            onClick={handleCalculate}
          >
            Calculate Result
          </button>

          <button
            className="reset-button"
            type="button"
            onClick={handleReset}
          >
            Reset
          </button>
        </div>

        <ResultSummary
          result={result}
          student={student}
        />
      </main>

      <footer>
        <p>VIT Semester Result Portal • React Application</p>
      </footer>
    </div>
  )
}

export default App