import { useState, useEffect } from 'react';

function DictionarySimulation() {
  // user inputs
  const [pages, setPages] = useState(10);
  const [target, setTarget] = useState(6);

  // binary search state
  const [left, setLeft] = useState(0);
  const [right, setRight] = useState(9);
  const [step, setStep] = useState(0);

  // dynamic bar heights
  const [heights, setHeights] = useState([]);

  // generate random bar heights when pages change
  useEffect(() => {
    setHeights(
      Array.from({ length: pages }, () => Math.floor(Math.random() * 60) + 20)
    );
    setLeft(0);
    setRight(pages - 1);
    setStep(0);
  }, [pages]);

  useEffect(() => {
    setLeft(0);
    setRight(pages - 1);
    setStep(0);
  }, [target]);

  // RESET simulation
  const resetSimulation = () => {
    setLeft(0);
    setRight(pages - 1);
    setStep(0);
    setHeights(
      Array.from({ length: pages }, () => Math.floor(Math.random() * 60) + 20)
    );
  };

  // NEXT step logic
  const next = () => {
    if (left > right) {
      alert('Target does NOT exist!');
      return;
    }

    let mid = Math.floor((left + right) / 2);

    if (mid === target) {
      alert(`Found page ${mid} in ${step + 1} attempts!`);
      return;
    }

    if (target > mid) {
      setLeft(mid + 1);
    } else {
      setRight(mid - 1);
    }

    setStep(step + 1);
  };

  let mid = Math.floor((left + right) / 2);

  // HUMAN MESSAGE
  let message = '';
  if (left > right) {
    message = 'All pages checked. Target does not exist.';
  } else if (mid === target) {
    message = `Checking page ${mid}. This is the target (found!)`;
  } else if (target > mid) {
    message = `Checking page ${mid}. Target (${target}) is greater → move RIGHT`;
  } else {
    message = `Checking page ${mid}. Target (${target}) is smaller → move LEFT`;
  }

  return (
    <div
      style={{
        padding: 40,
        maxWidth: '100%',
        margin: '0 auto',
        fontFamily: 'Arial',
      }}
    >
      <h1>Binary Search Visualizer</h1>

      {/* USER INPUT */}
      <div style={{ marginBottom: 20 }}>
        <label>Total pages: </label>
        <input
          type="number"
          value={pages}
          onChange={(e) => {
            const val = e.target.value;
            if (val === '') return;
            const num = parseInt(val);
            if (!isNaN(num) && num <= 3000) setPages(num);
          }}
          style={{ marginRight: 20 }}
        />

        <label>Target page: </label>
        <input
          type="number"
          value={target}
          onChange={(e) => {
            const val = e.target.value;
            if (val === '') return;
            const num = parseInt(val);
            if (!isNaN(num)) setTarget(num);
          }}
        />
      </div>

      {/* CONTROL BUTTONS */}
      <button onClick={next} style={{ padding: '8px 20px' }}>
        Next Step
      </button>

      <button
        onClick={resetSimulation}
        style={{ padding: '8px 20px', marginLeft: 10 }}
      >
        Reset
      </button>

      {/* BARS VISUAL */}
      <div
        style={{
          marginTop: 30,
          padding: 20,
          border: '1px solid #ccc',
          borderRadius: 8,
          background: '#fafafa',
          display: 'flex',
          gap: 8,
          alignItems: 'flex-end',
          minHeight: 200,
          overflowX: 'auto',
        }}
      >
        {Array.from({ length: pages }).map((_, index) => {
          let bg = '#e5e5e5'; // untouched

          if (index < left || index > right) bg = '#ff7a7a'; // discarded
          if (index >= left && index <= right) bg = '#a7f3a7'; // active
          if (index === mid) bg = '#f7d154'; // mid

          return (
            <div
              key={index}
              style={{
                width: 20,
                height: heights[index],
                background: bg,
                border: '1px solid #ccc',
                transition: 'all 0.3s ease',
                fontSize: 10,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'flex-end',
                color: 'black',
              }}
            >
              {index}
            </div>
          );
        })}
      </div>

      {/* INFO SECTION */}
      <div
        style={{
          marginTop: 20,
          padding: 10,
          background: '#f3f3f3',
          borderRadius: 6,
        }}
      >
        <strong>Explanation: </strong> {message}
      </div>

      <p style={{ marginTop: 10 }}>
        Left: {left} | Right: {right} | Mid: {mid}
      </p>

      <p>Total Attempts: {step}</p>
    </div>
  );
}

export default DictionarySimulation;
