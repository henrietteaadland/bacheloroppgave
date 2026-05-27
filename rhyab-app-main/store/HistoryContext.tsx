import React, { createContext, useContext, useState } from "react";

export type SmertedagbokEntry = {
  id: string;
  type: "smerte";
  date: string;
  smertested: string;
  melding: string;
  smertenivå: number;
};

export type HoppoverEntry = {
  id: string;
  type: "hoppover";
  date: string;
  selectedOption: string;
  reasons: string[];
  otherReason: string;
};

export type HistoryEntry = SmertedagbokEntry | HoppoverEntry;

type HistoryContextType = {
  history: HistoryEntry[];
  addSmerte: (entry: Omit<SmertedagbokEntry, "id" | "type" | "date">) => void;
  addHoppover: (entry: Omit<HoppoverEntry, "id" | "type" | "date">) => void;
  removeEntry: (id: string) => void;
  updateSmerte: (
    id: string,
    data: Omit<SmertedagbokEntry, "id" | "type" | "date">,
  ) => void;
  updateHoppover: (
    id: string,
    data: Omit<HoppoverEntry, "id" | "type" | "date">,
  ) => void;
  getEntry: (id: string) => HistoryEntry | undefined;
};

const HistoryContext = createContext<HistoryContextType | null>(null);

export function HistoryProvider({ children }: { children: React.ReactNode }) {
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  const now = () =>
    new Date().toLocaleDateString("no-NO", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
    });

  const addSmerte = (
    entry: Omit<SmertedagbokEntry, "id" | "type" | "date">,
  ) => {
    setHistory((prev) => [
      { id: Date.now().toString(), type: "smerte", date: now(), ...entry },
      ...prev,
    ]);
  };

  const addHoppover = (entry: Omit<HoppoverEntry, "id" | "type" | "date">) => {
    setHistory((prev) => [
      { id: Date.now().toString(), type: "hoppover", date: now(), ...entry },
      ...prev,
    ]);
  };

  const removeEntry = (id: string) => {
    setHistory((prev) => prev.filter((e) => e.id !== id));
  };

  const updateSmerte = (
    id: string,
    data: Omit<SmertedagbokEntry, "id" | "type" | "date">,
  ) => {
    setHistory((prev) =>
      prev.map((e) =>
        e.id === id && e.type === "smerte" ? { ...e, ...data } : e,
      ),
    );
  };

  const updateHoppover = (
    id: string,
    data: Omit<HoppoverEntry, "id" | "type" | "date">,
  ) => {
    setHistory((prev) =>
      prev.map((e) =>
        e.id === id && e.type === "hoppover" ? { ...e, ...data } : e,
      ),
    );
  };

  const getEntry = (id: string) => history.find((e) => e.id === id);

  return (
    <HistoryContext.Provider
      value={{
        history,
        addSmerte,
        addHoppover,
        removeEntry,
        updateSmerte,
        updateHoppover,
        getEntry,
      }}
    >
      {children}
    </HistoryContext.Provider>
  );
}

export function useHistory() {
  const ctx = useContext(HistoryContext);
  if (!ctx) throw new Error("useHistory must be used within HistoryProvider");
  return ctx;
}
