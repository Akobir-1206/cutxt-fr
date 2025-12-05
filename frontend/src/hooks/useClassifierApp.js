// src/hooks/useClassifierApp.js
import { useState, useCallback } from "react";
import { useApi } from "./useApi";
import { api } from "../utils/api";

const INITIAL_FORM = {
  dbName: "",
  dbFile: null,
  docName: "",
  docFile: null,
  docText: "",
  useText: false,
  classifyDocId: "",
  classifyDbId: "",
};

const INITIAL_MODAL = {
  db: false,
  doc: false,
  classify: false,
  result: false,
};

export function useClassifierApp() {
  const {
    data: databases,
    loading: dbLoading,
    refetch: refetchDb,
  } = useApi("database");

  const {
    data: documents,
    loading: docLoading,
    refetch: refetchDoc,
  } = useApi("document");

  const {
    data: classifications,
    loading: classLoading,
    refetch: refetchClass,
  } = useApi("classify");

  const [modal, setModal] = useState(INITIAL_MODAL);
  const [form, setForm] = useState(INITIAL_FORM);
  const [result, setResult] = useState(null);
  const [toast, setToast] = useState({
    open: false,
    msg: "",
    type: "success",
  });

  const resetForm = useCallback(() => {
    setForm(INITIAL_FORM);
  }, []);

  const showToast = useCallback((msg, type = "success") => {
    setToast({ open: true, msg, type });
    window.setTimeout(() => {
      setToast((prev) => ({ ...prev, open: false }));
    }, 4000);
  }, []);

  // modals
  const openDbModal = useCallback(
    () => setModal((p) => ({ ...p, db: true })),
    []
  );
  const closeDbModal = useCallback(() => {
    setModal((p) => ({ ...p, db: false }));
    resetForm();
  }, [resetForm]);

  const openDocModal = useCallback(
    () => setModal((p) => ({ ...p, doc: true })),
    []
  );
  const closeDocModal = useCallback(() => {
    setModal((p) => ({ ...p, doc: false }));
    resetForm();
  }, [resetForm]);

  const openClassifyModal = useCallback(
    () => setModal((p) => ({ ...p, classify: true })),
    []
  );
  const closeClassifyModal = useCallback(() => {
    setModal((p) => ({ ...p, classify: false }));
    resetForm();
  }, [resetForm]);

  const openResultModal = useCallback(
    () => setModal((p) => ({ ...p, result: true })),
    []
  );
  const closeResultModal = useCallback(
    () => setModal((p) => ({ ...p, result: false })),
    []
  );

  // delete handlers
  const handleDeleteDatabase = useCallback(
    async (id) => {
      if (!window.confirm("Удалить базу данных?")) return;
      try {
        await api.delete("database", id);
        showToast("База данных удалена");
        refetchDb();
      } catch (err) {
        console.error(err);
        showToast("Ошибка удаления базы данных", "error");
      }
    },
    [refetchDb, showToast]
  );

  const handleDeleteDocument = useCallback(
    async (id) => {
      if (!window.confirm("Удалить документ?")) return;
      try {
        await api.delete("document", id);
        showToast("Документ удалён");
        refetchDoc();
      } catch (err) {
        console.error(err);
        showToast("Ошибка удаления документа", "error");
      }
    },
    [refetchDoc, showToast]
  );

  const handleDeleteClassification = useCallback(
    async (id) => {
      if (!window.confirm("Удалить результат классификации?")) return;
      try {
        await api.delete("classify", id);
        showToast("Классификация удалена");
        refetchClass();
      } catch (err) {
        console.error(err);
        showToast("Ошибка удаления классификации", "error");
      }
    },
    [refetchClass, showToast]
  );

  // downloads
  const handleDownloadDatabase = useCallback(
    async (id, name) => {
      try {
        const res = await api.download("database", id);
        const url = window.URL.createObjectURL(res.data);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${name}.db`;
        a.click();
        window.URL.revokeObjectURL(url);
      } catch (err) {
        console.error(err);
        showToast("Ошибка скачивания базы данных", "error");
      }
    },
    [showToast]
  );

  const handleDownloadDocument = useCallback(
    async (id, name) => {
      try {
        const res = await api.download("document", id);
        const url = window.URL.createObjectURL(res.data);
        const a = document.createElement("a");
        a.href = url;
        a.download = name;
        a.click();
        window.URL.revokeObjectURL(url);
      } catch (err) {
        console.error(err);
        showToast("Ошибка скачивания документа", "error");
      }
    },
    [showToast]
  );

  const handleDownloadResults = useCallback(async () => {
    try {
      // adjust endpoint if needed
      const res = await api.downloadPath("classify/export");
      const url = window.URL.createObjectURL(res.data);
      const a = document.createElement("a");
      a.href = url;
      a.download = "classification_results.json";
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
      showToast("Ошибка скачивания результатов", "error");
    }
  }, [showToast]);

  // view classification
  const handleViewResult = useCallback(
    async (id) => {
      try {
        const res = await api.get(`classify/${id}`);
        setResult(res.data.classification_result);
        openResultModal();
      } catch (err) {
        console.error(err);
        showToast("Не удалось загрузить результат", "error");
      }
    },
    [openResultModal, showToast]
  );

  // success callbacks from modals
  const handleDatabaseCreated = useCallback(() => {
    refetchDb();
    showToast("База данных создана");
    closeDbModal();
  }, [refetchDb, showToast, closeDbModal]);

  const handleDocumentCreated = useCallback(() => {
    refetchDoc();
    showToast("Документ загружен");
    closeDocModal();
  }, [refetchDoc, showToast, closeDocModal]);

  const handleClassificationCompleted = useCallback(
    (classificationResult) => {
      setResult(classificationResult);
      refetchClass();
      showToast("Классификация завершена");
      closeClassifyModal();
      openResultModal();
    },
    [refetchClass, showToast, closeClassifyModal, openResultModal]
  );

  return {
    databases,
    documents,
    classifications,
    dbLoading,
    docLoading,
    classLoading,

    form,
    setForm,
    result,

    dbModalOpen: modal.db,
    docModalOpen: modal.doc,
    classifyModalOpen: modal.classify,
    resultModalOpen: modal.result,

    toast,

    openDbModal,
    openDocModal,
    openClassifyModal,
    closeDbModal,
    closeDocModal,
    closeClassifyModal,
    closeResultModal,

    handleDatabaseCreated,
    handleDocumentCreated,
    handleClassificationCompleted,

    handleDeleteDatabase,
    handleDeleteDocument,
    handleDeleteClassification,
    handleDownloadDatabase,
    handleDownloadDocument,
    handleDownloadResults,
    handleViewResult,
  };
}
