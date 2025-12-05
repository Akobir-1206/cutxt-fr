// src/components/modals/CreateDatabaseModal.jsx
import { CloudUpload } from "@mui/icons-material";
import Modal from "../ui/Modal";
import { PrimaryButton, SecondaryButton } from "../ui/Buttons";
import { api } from "../../utils/api";

export default function CreateDatabaseModal({
  open,
  onClose,
  form,
  setForm,
  onSuccess,
}) {
  const handleSubmit = async () => {
    if (!form.dbName || !form.dbFile) {
      alert("Заполните все поля");
      return;
    }

    const formData = new FormData();
    formData.append("name", form.dbName);
    formData.append("file", form.dbFile);

    try {
      await api.post("database", formData);
      onSuccess();
    } catch (err) {
      console.error(err);
      alert("Ошибка создания базы данных");
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Создать базу данных"
      gradientFrom="from-purple-400"
      gradientTo="to-pink-400"
      maxWidth="max-w-md"
    >
      <input
        type="text"
        placeholder="Название базы данных"
        className="input-modern mb-5"
        value={form.dbName}
        onChange={(e) => setForm({ ...form, dbName: e.target.value })}
      />

      <label className="block">
        <input
          type="file"
          hidden
          accept=".db,.sqlite"
          onChange={(e) =>
            setForm({ ...form, dbFile: e.target.files?.[0] ?? null })
          }
        />
        <div className="w-full cursor-pointer flex items-center justify-center gap-3 py-3 rounded-xl  from-indigo-500 to-purple-500 text-white font-semibold">
          <CloudUpload />
          Загрузить файл базы (.db)
        </div>
      </label>

      {form.dbFile && (
        <p className="mt-3 text-emerald-400 text-center text-sm">
          {form.dbFile.name}
        </p>
      )}

      <div className="flex gap-4 mt-6">
        <SecondaryButton onClick={onClose}>Отмена</SecondaryButton>
        <PrimaryButton onClick={handleSubmit}>Создать</PrimaryButton>
      </div>
    </Modal>
  );
}
