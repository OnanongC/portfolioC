// Task 1: Import your question components and add state-based navigation
// Task 2: Add a nav bar with one button per question
import { useState } from 'react';
import Q1 from '../questions/Q1.jsx';
import Q2 from '../questions/Q2.jsx';
import Q3 from '../questions/Q3.jsx';
import Q4 from '../questions/Q4.jsx';
import Q5 from '../questions/Q5.jsx';

const QUESTION = {
  1: Q1,
  2: Q2,
  3: Q3,
  4: Q4,
  5: Q5,
};
// TODO Task 1: import Q1 through Q5 from ./questions/

export default function App() {
  // TODO Task 1: declare state for the active question (start at 1)
  const [activeQuestion, setActiveQuestion] = useState(1);
  const ActiveQuestionComponent = QUESTION[activeQuestion] || Q1;

  return (
    <div className="app">
      <h1>React Native Reflection</h1>


      {/* TODO Task 2: nav bar with five buttons goes here */}
      {/* TODO Task 1: render the active question component here */}
            <nav aria-label="Question Navigation">
        {[1, 2, 3, 4, 5].map((num) => {
          const isActive = activeQuestion === num;

          return (
            <button
            key={num}
            type="button"
            onClick={() => setActiveQuestion(num)}
            style={{
              backgroundColor: isActive ? '#2563eb' : '#f8f9fa',
              color: isActive ? '#ffffff' : '#0f172a',
            }}
            >
              Q{num}
            </button>
            );
        })}
      </nav>
      <ActiveQuestionComponent />
    </div>
  );
}
        
