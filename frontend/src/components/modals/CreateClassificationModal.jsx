// src/components/modals/CreateClassificationModal.jsx
import Modal from "../ui/Modal";
import { PrimaryButton, SecondaryButton } from "../ui/Buttons";
import { api } from "../../utils/api";

export default function CreateClassificationModal({
  open,
  onClose,
  documents,
  databases,
  form,
  setForm,
  onSuccess,
}) {
  const handleSubmit = async () => {
    if (!form.classifyDocId || !form.classifyDbId) {
      alert("Выберите документ и базу данных");
      return;
    }

    try {
      const res = await api.post("classify", {
        document_id: parseInt(form.classifyDocId, 10),
        database_id: parseInt(form.classifyDbId, 10),
      });
      onSuccess(res.data.classification_result);
    } catch (err) {
      console.error(err);
      alert("Ошибка классификации");
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Классифицировать документ"
      gradientFrom="from-pink-400"
      gradientTo="to-purple-400"
      maxWidth="max-w-md"
    >
      <select
        className="input-modern mb-4"
        value={form.classifyDocId}
        onChange={(e) =>
          setForm({ ...form, classifyDocId: e.target.value })
        }
      >
        <option value="">Выберите документ</option>
        {documents.map((d) => (
          <option key={d.id} value={d.id}>
            {d.name}
          </option>
        ))}
      </select>

      <select
        className="input-modern mb-6"
        value={form.classifyDbId}
        onChange={(e) =>
          setForm({ ...form, classifyDbId: e.target.value })
        }
      >
        <option value="">Выберите базу данных</option>
        {databases.map((db) => (
          <option key={db.id} value={db.id}>
            {db.name}
          </option>
        ))}
      </select>

      <div className="flex gap-4">
        <SecondaryButton onClick={onClose}>Отмена</SecondaryButton>
        <PrimaryButton onClick={handleSubmit}>
          Запустить классификацию
        </PrimaryButton>
      </div>
    </Modal>
  );
}
