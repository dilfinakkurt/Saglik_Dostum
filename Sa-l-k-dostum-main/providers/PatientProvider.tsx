import createContextHook from '@nkzw/create-context-hook';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useState, useCallback } from 'react';
import { Patient, CathRecord, WaterRecord, ExpertMessage } from '@/types';

const PATIENT_KEY = 'tak_patient';
const RECORDS_KEY = 'tak_records';
const WATER_KEY = 'tak_water';
const MESSAGES_KEY = 'tak_messages';

export const [PatientProvider, usePatient] = createContextHook(() => {
  const queryClient = useQueryClient();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [records, setRecords] = useState<CathRecord[]>([]);
  const [waterRecords, setWaterRecords] = useState<WaterRecord[]>([]);
  const [messages, setMessages] = useState<ExpertMessage[]>([]);

  const patientQuery = useQuery({
    queryKey: ['patient'],
    queryFn: async () => {
      const stored = await AsyncStorage.getItem(PATIENT_KEY);
      return stored ? JSON.parse(stored) as Patient : null;
    },
  });

  const recordsQuery = useQuery({
    queryKey: ['records'],
    queryFn: async () => {
      const stored = await AsyncStorage.getItem(RECORDS_KEY);
      return stored ? JSON.parse(stored) as CathRecord[] : [];
    },
  });

  const waterQuery = useQuery({
    queryKey: ['water'],
    queryFn: async () => {
      const stored = await AsyncStorage.getItem(WATER_KEY);
      return stored ? JSON.parse(stored) as WaterRecord[] : [];
    },
  });

  const messagesQuery = useQuery({
    queryKey: ['messages'],
    queryFn: async () => {
      const stored = await AsyncStorage.getItem(MESSAGES_KEY);
      return stored ? JSON.parse(stored) as ExpertMessage[] : [];
    },
  });

  useEffect(() => {
    if (patientQuery.data !== undefined) setPatient(patientQuery.data);
  }, [patientQuery.data]);

  useEffect(() => {
    if (recordsQuery.data) setRecords(recordsQuery.data);
  }, [recordsQuery.data]);

  useEffect(() => {
    if (waterQuery.data) setWaterRecords(waterQuery.data);
  }, [waterQuery.data]);

  useEffect(() => {
    if (messagesQuery.data) setMessages(messagesQuery.data);
  }, [messagesQuery.data]);

  const savePatientMutation = useMutation({
    mutationFn: async (p: Patient) => {
      await AsyncStorage.setItem(PATIENT_KEY, JSON.stringify(p));
      return p;
    },
    onSuccess: (p) => {
      setPatient(p);
      queryClient.invalidateQueries({ queryKey: ['patient'] });
    },
  });

  const addRecordMutation = useMutation({
    mutationFn: async (record: CathRecord) => {
      const updated = [record, ...records];
      await AsyncStorage.setItem(RECORDS_KEY, JSON.stringify(updated));
      return updated;
    },
    onSuccess: (updated) => {
      setRecords(updated);
      queryClient.invalidateQueries({ queryKey: ['records'] });
    },
  });

  const addWaterMutation = useMutation({
    mutationFn: async (record: WaterRecord) => {
      const updated = [record, ...waterRecords];
      await AsyncStorage.setItem(WATER_KEY, JSON.stringify(updated));
      return updated;
    },
    onSuccess: (updated) => {
      setWaterRecords(updated);
      queryClient.invalidateQueries({ queryKey: ['water'] });
    },
  });

  const addMessageMutation = useMutation({
    mutationFn: async (msg: ExpertMessage) => {
      const updated = [...messages, msg];
      await AsyncStorage.setItem(MESSAGES_KEY, JSON.stringify(updated));
      return updated;
    },
    onSuccess: (updated) => {
      setMessages(updated);
      queryClient.invalidateQueries({ queryKey: ['messages'] });
    },
  });

  const { mutate: mutatePatient } = savePatientMutation;
  const { mutate: mutateRecord } = addRecordMutation;
  const { mutate: mutateWater } = addWaterMutation;
  const { mutate: mutateMessage } = addMessageMutation;

  const savePatient = useCallback((p: Patient) => {
    mutatePatient(p);
  }, [mutatePatient]);

  const addRecord = useCallback((record: CathRecord) => {
    mutateRecord(record);
  }, [mutateRecord]);

  const addWater = useCallback((record: WaterRecord) => {
    mutateWater(record);
  }, [mutateWater]);

  const addMessage = useCallback((msg: ExpertMessage) => {
    mutateMessage(msg);
  }, [mutateMessage]);

  const getTodayRecords = useCallback(() => {
    const today = new Date().toISOString().split('T')[0];
    return records.filter(r => r.date === today);
  }, [records]);

  const getTodayWater = useCallback(() => {
    const today = new Date().toISOString().split('T')[0];
    return waterRecords.filter(r => r.date === today).reduce((sum, r) => sum + r.amount, 0);
  }, [waterRecords]);

  return {
    patient,
    records,
    waterRecords,
    messages,
    isLoading: patientQuery.isLoading,
    savePatient,
    addRecord,
    addWater,
    addMessage,
    getTodayRecords,
    getTodayWater,
  };
});
