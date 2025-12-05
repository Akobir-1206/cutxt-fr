// src/App.jsx
import { Routes, Route, Navigate } from "react-router-dom";

import DashboardLayout from "./components/layout/DashboardLayout";
import DashboardPage from "./components/dashboard/DashboardPage";
import DatabasesPage from "./components/pages/DatabasesPage";
import DocumentsPage from "./components/pages/DocumentsPage";
import ClassificationsPage from "./components/pages/ClassificationsPage";
import ResultsPage from "./components/pages/ResultsPage";

import CreateDatabaseModal from "./components/modals/CreateDatabaseModal";
import CreateDocumentModal from "./components/modals/CreateDocumentModal";
import CreateClassificationModal from "./components/modals/CreateClassificationModal";
import ResultModal from "./components/modals/ResultModal";
import Toast from "./components/ui/Toast";

import { useClassifierApp } from "./hooks/useClassifierApp";

export default function App() {
  const {
    databases,
    documents,
    classifications,
    dbLoading,
    docLoading,
    classLoading,

    form,
    setForm,
    result,

    dbModalOpen,
    docModalOpen,
    classifyModalOpen,
    resultModalOpen,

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
  } = useClassifierApp();

  return (
    <DashboardLayout>
      <Routes>
        <Route
          path="/"
          element={
            <DashboardPage
              databases={databases}
              documents={documents}
              classifications={classifications}
              onCreateDatabase={openDbModal}
              onCreateDocument={openDocModal}
              onClassify={openClassifyModal}
              onDownloadResults={handleDownloadResults}
            />
          }
        />
        <Route path="/dashboard" element={<Navigate to="/" replace />} />
        <Route
          path="/databases"
          element={
            <DatabasesPage
              databases={databases}
              loading={dbLoading}
              onCreate={openDbModal}
              onDownload={handleDownloadDatabase}
              onDelete={handleDeleteDatabase}
            />
          }
        />
        <Route
          path="/documents"
          element={
            <DocumentsPage
              documents={documents}
              loading={docLoading}
              onCreate={openDocModal}
              onDownload={handleDownloadDocument}
              onDelete={handleDeleteDocument}
            />
          }
        />
        <Route
          path="/classifications"
          element={
            <ClassificationsPage
              classifications={classifications}
              loading={classLoading}
              onCreate={openClassifyModal}
              onView={handleViewResult}
              onDelete={handleDeleteClassification}
            />
          }
        />
        <Route
          path="/results"
          element={
            <ResultsPage
              classifications={classifications}
              loading={classLoading}
              onView={handleViewResult}
              onDelete={handleDeleteClassification}
            />
          }
        />
      </Routes>

      <CreateDatabaseModal
        open={dbModalOpen}
        onClose={closeDbModal}
        form={form}
        setForm={setForm}
        onSuccess={handleDatabaseCreated}
      />

      <CreateDocumentModal
        open={docModalOpen}
        onClose={closeDocModal}
        form={form}
        setForm={setForm}
        onSuccess={handleDocumentCreated}
      />

      <CreateClassificationModal
        open={classifyModalOpen}
        onClose={closeClassifyModal}
        documents={documents}
        databases={databases}
        form={form}
        setForm={setForm}
        onSuccess={handleClassificationCompleted}
      />

      <ResultModal
        open={resultModalOpen}
        onClose={closeResultModal}
        result={result}
      />

      <Toast open={toast.open} message={toast.msg} type={toast.type} />
    </DashboardLayout>
  );
}
