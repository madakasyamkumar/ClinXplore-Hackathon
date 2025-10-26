// We still only need 'useState'
import React, { useState } from 'react'

function App() {
  // --- STATE (MEMORY) ---
  const [suggestedJson, setSuggestedJson] = useState("")

  // NEW state for our other panels
  const [sampleQuestion, setSampleQuestion] = useState("")
  const [recommendation, setRecommendation] = useState("")
  const [example, setExample] = useState("")
  // -----------------------

  return (
    <div>
      <h1>ClinXplore - Admin Dashboard</h1>

      {/* Panel 1: Ingestion */}
      <div>
        <h2>Phase 1: Syllabus Ingestion</h2>
        <input type="file" />
        <button>Parse Syllabus</button>
        <br />
        <textarea 
          rows="10" 
          cols="50" 
          value={suggestedJson} 
          readOnly 
        />
        <br />
        <button>Approve</button>
      </div>

      <hr />

      {/* Panel 2: Link Question */}
      <div>
        <h2>Phase 2: Link Question</h2>
        
        {/* NEW HTML controls for Panel 2 */}
        <label>Enter a sample question:</label>
        <input 
          type="text" 
          size="50"
          value={sampleQuestion}
          onChange={(e) => setSampleQuestion(e.target.value)} 
        />
        <button>Link Question</button>
      </div>

      <hr />

      {/* Panel 3: Recommendation */}
      <div>
        <h2>Phase 3: Simulate Recommendation</h2>

        {/* NEW HTML controls for Panel 3 */}
        <button>Simulate Student Failing 'Photosynthesis'</button>
        <br />
        <textarea 
          rows="5" 
          cols="50" 
          value={recommendation} 
          readOnly 
        />
      </div>

      <hr />

      {/* Panel 4: Enrichment */}
      <div>
        <h2>Phase 4: LLM Enrichment</h2>

        {/* NEW HTML controls for Panel 4 */}
        <button>Generate Real-World Example</button>
        <br />
        <textarea 
          rows="5" 
          cols="50" 
          value={example} 
          readOnly 
        />
      </div>

    </div>
  )
}

export default App