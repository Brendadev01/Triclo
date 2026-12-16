import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { clearData, INITIAL_DATA, loadData, saveData } from '../services/storageService';

const CycleContext = createContext(null);

export function CycleProvider({ children }) {
  const [data, setData] = useState(INITIAL_DATA);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData().then((storedData) => {
      setData(storedData);
      setIsLoading(false);
    });
  }, []);

  const persist = useCallback(async (nextData) => {
    setData(nextData);
    await saveData(nextData);
  }, []);

  const startCycle = useCallback(
    async ({ medicationName, usageMode, startDate, endDate }) => {
      const activeCycle = {
        id: String(Date.now()),
        medicationName,
        usageMode,
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
      };
      await persist({ ...data, activeCycle });
    },
    [data, persist]
  );

  const finishCycle = useCallback(
    async ({ painLevel, sideEffects, notes }) => {
      if (!data.activeCycle) return;
      const record = {
        ...data.activeCycle,
        painLevel,
        sideEffects,
        notes,
        registeredAt: new Date().toISOString(),
      };
      await persist({ ...data, activeCycle: null, records: [record, ...data.records] });
    },
    [data, persist]
  );

  // taken: true (tomou), false (não tomou) ou null (apaga o registro do dia)
  const setIntake = useCallback(
    async (dateKey, taken, time = null) => {
      const intakes = { ...data.intakes };
      if (taken === null) {
        delete intakes[dateKey];
      } else {
        intakes[dateKey] = { taken, time };
      }
      await persist({ ...data, intakes });
    },
    [data, persist]
  );

  const logPeriod = useCallback(
    async ({ startDate, endDate = null, flow }) => {
      const period = { id: String(Date.now()), startDate, endDate, flow };
      await persist({ ...data, periods: [period, ...data.periods] });
    },
    [data, persist]
  );

  const endPeriod = useCallback(
    async (periodId, endDate) => {
      const periods = data.periods.map((period) =>
        period.id === periodId ? { ...period, endDate } : period
      );
      await persist({ ...data, periods });
    },
    [data, persist]
  );

  const resetData = useCallback(async () => {
    await clearData();
    setData(INITIAL_DATA);
  }, []);

  const value = useMemo(
    () => ({
      ...data,
      isLoading,
      startCycle,
      finishCycle,
      setIntake,
      logPeriod,
      endPeriod,
      resetData,
    }),
    [data, isLoading, startCycle, finishCycle, setIntake, logPeriod, endPeriod, resetData]
  );

  return <CycleContext.Provider value={value}>{children}</CycleContext.Provider>;
}

export function useCycle() {
  const context = useContext(CycleContext);
  if (!context) {
    throw new Error('useCycle deve ser usado dentro de um CycleProvider');
  }
  return context;
}