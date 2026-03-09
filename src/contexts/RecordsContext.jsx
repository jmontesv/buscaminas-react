import { createContext, useContext, useEffect, useState } from "react";

const RecordsContext = createContext();

export function RecordsProvider({ children }) {
  const [bestTimes, setBestTimes] = useState({});

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("mejoresTiempos")) || {};
    setBestTimes(stored)
  }, []);

  const saveRecord = (time, sizeKey) => {
    setBestTimes(prev => {
      const newRecords = { ...prev }

      if (!newRecords[sizeKey] || time < newRecords[sizeKey]) {
        newRecords[sizeKey] = time;
        localStorage.setItem("mejoresTiempos", JSON.stringify(newRecords))
      }

      return newRecords
    })
  }

  return (
    <RecordsContext.Provider value={{ bestTimes, saveRecord }}>
      {children}
    </RecordsContext.Provider>
  )
}

export function useRecords() {
  return useContext(RecordsContext)
}
