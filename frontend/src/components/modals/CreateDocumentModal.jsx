// src/components/modals/CreateDocumentModal.jsx
import { useEffect } from "react";
import { CloudUpload } from "@mui/icons-material";
import Modal from "../ui/Modal";
import { PrimaryButton, SecondaryButton } from "../ui/Buttons";
import { api } from "../../utils/api";

export default function CreateDocumentModal({
  open,
  onClose,
  form,
  setForm,
  onSuccess,
}) {
  useEffect(() => {
    if (form.docFile) {
      const fileName = form.docFile.name;
      const nameWithoutExt = fileName.replace(/\.[^/.]+$/, "");
      setForm((prev) => ({
        ...prev,
        docName: prev.docName || nameWithoutExt,
      }));
    }
  }, [form.docFile, setForm]);

  const handleSubmit = async () => {
    if (
      !form.docName ||
      (!form.useText && !form.docFile) ||
      (form.useText && !form.docText.trim())
    ) {
      alert("Заполните все обязательные поля");
      return;
    }

    const formData = new FormData();
    formData.append("name", form.docName);

    if (form.useText) {
      formData.append("text", form.docText);
    } else if (form.docFile) {
      formData.append("file", form.docFile);
    }

    try {
      await api.post("document", formData);
      onSuccess();
    } catch (err) {
      console.error(err);
      alert("Ошибка загрузки документа");
    }
  };

  const changeMode = (useText) => {
    setForm({
      ...form,
      useText,
      docText: useText ? form.docText : "",
      docFile: useText ? null : form.docFile,
    });
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Новый документ"
      gradientFrom="from-blue-400"
      gradientTo="to-cyan-400"
      maxWidth="max-w-lg"
    >
      <input
        type="text"
        placeholder="Название документа"
        className="input-modern mb-5"
        value={form.docName}
        onChange={(e) => setForm({ ...form, docName: e.target.value })}
      />

      <div className="flex items-center justify-center gap-4 mb-6">
        <button
          type="button"
          onClick={() => changeMode(false)}
          className={
            "px-6 py-2.5 rounded-xl text-sm font-semibold transition-all " +
            (!form.useText
              ? "   from-blue-600 to-cyan-600 text-white shadow-lg"
              : "bg-slate-800 text-slate-300")
          }
        >
          Файл
        </button>
        <button
          type="button"
          onClick={() => changeMode(true)}
          className={
            "px-6 py-2.5 rounded-xl text-sm font-semibold transition-all " +
            (form.useText
              ? "   from-purple-600 to-pink-600 text-white shadow-lg"
              : "bg-slate-800 text-slate-300")
          }
        >
          Текст
        </button>
      </div>

      {form.useText ? (
        <textarea
          placeholder="Вставьте текст документа..."
          className="input-modern h-56 resize-none"
          value={form.docText}
          onChange={(e) =>
            setForm({ ...form, docText: e.target.value })
          }
        />
      ) : (
        <div className="space-y-4">
          <label className="block">
            <input
              type="file"
              hidden
              accept=".pdf,.doc,.docx,.txt"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  setForm({ ...form, docFile: file });
                }
              }}
            />
            <div className="w-full cursor-pointer flex items-center justify-center gap-3 py-3 rounded-xl    from-indigo-500 to-purple-500 text-white font-semibold">
              <CloudUpload />
              {form.docFile ? "Изменить файл" : "Выбрать файл"}
            </div>
          </label>

          {form.docFile && (
            <div className="bg-slate-900 border border-slate-700 rounded-2xl p-4 text-center">
              <p className="text-sm text-emerald-400 font-semibold">
                Выбран файл:
              </p>
              <p className="text-slate-50 mt-1 truncate">
                {form.docFile.name}
              </p>
              <p className="text-xs text-slate-400 mt-1">
                {(form.docFile.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
          )}
        </div>
      )}

      <div className="flex gap-4 mt-7">
        <SecondaryButton onClick={onClose}>Отмена</SecondaryButton>
        <PrimaryButton onClick={handleSubmit}>Загрузить</PrimaryButton>
      </div>
    </Modal>
  );
}
