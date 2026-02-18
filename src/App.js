import React, { useState } from 'react';
import './style.css';
import accordionData from './dummydata.js';

export default function App() {
  const [list, setList] = useState(accordionData);
  const [selectedId, setSelectedId] = useState(null);
  const [selectedIds, setSelectedIds] = useState([1]);

  // const handleSelect = (id) => {
  //   setSelectedId((prev) => (prev == id ? null : id));
  // };

  // const handleSelectsIds = (id) => {
  //   const selectedIdsClone = [...selectedIds];
  //   let filteredSelectedIds = [];
  //   if (selectedIdsClone.includes(id)) {
  //     filteredSelectedIds = selectedIdsClone.filter(
  //       (eachItem) => eachItem !== id
  //     );
  //   } else {
  //     filteredSelectedIds = [...selectedIdsClone, id];
  //   }
  //   setSelectedIds(filteredSelectedIds);
  // };

  // const handleSelectsIds = (id) => {
  //   setSelectedIds((prevIds) => {
  //     if (prevIds.includes(id)) {
  //       return prevIds.filter((eachItem) => eachItem !== id);
  //     } else {
  //       return [...prevIds, id];
  //     }
  //   });
  // };

  const handleSelectsIds = (id) => {
    setSelectedIds((prevIds) =>
      prevIds.includes(id)
        ? prevIds.filter((eachId) => eachId !== id)
        : [...prevIds, id]
    );
  };

  return (
    <div>
      <h1 className="accorion-heading">FAQs</h1>
      <div className="outer-container">
        {list.map((eachItem) => (
          <div className="accordian-wrapper" key={eachItem.id}>
            <div className="question">
              <h1 className="heading">{eachItem.title}</h1>
              <input
                type="checkbox"
                value={selectedId}
                // checked={Number(selectedId) === Number(eachItem.id)}
                checked={selectedIds.includes(eachItem.id)}
                name="selectedId"
                className="toggle-btn"
                // onChange={() => handleSelect(eachItem.id)}
                onChange={() => handleSelectsIds(eachItem.id)}
              />
            </div>
            {/* {[selectedId].includes(eachItem.id) ? (
              <div className="answer">{eachItem.content}</div>
            ) : (
              ''
            )} */}
            {selectedIds.includes(eachItem.id) ? (
              <div className="answer">{eachItem.content}</div>
            ) : (
              ''
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
