import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@triclo:data';

// intakes: { 'AAAA-MM-DD': { taken: true|false, time: 'HH:MM' | null } }
// periods: [{ id, startDate: 'AAAA-MM-DD', endDate: 'AAAA-MM-DD' | null, flow }]
export const INITIAL_DATA = {
  activeCycle: null,
  records: [],
  intakes: {},
  periods: [],
};

export async function loadData() {
  try {
    const rawData = await AsyncStorage.getItem(STORAGE_KEY);
    return rawData ? { ...INITIAL_DATA, ...JSON.parse(rawData) } : INITIAL_DATA;
  } catch (error) {
    console.warn('Erro ao carregar dados:', error);
    return INITIAL_DATA;
  }
}

export async function saveData(data) {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.warn('Erro ao salvar dados:', error);
  }
}

export async function clearData() {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.warn('Erro ao apagar dados:', error);
  }
}