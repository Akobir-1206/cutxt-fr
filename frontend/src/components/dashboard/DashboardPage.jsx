// src/components/dashboard/DashboardPage.jsx
import {
  Storage,
  Description,
  Schema,
  Download as DownloadIcon,
  Add,
  Bolt,
} from "@mui/icons-material";

import SectionCard from "../ui/SectionCard";
import SectionHeader from "../ui/SectionHeader";
import StatCard from "./StatCard";
import QuickActionButton from "./QuickActionButton";

export default function DashboardPage({
  databases,
  documents,
  classifications,
  onCreateDatabase,
  onCreateDocument,
  onClassify,
  onDownloadResults,
}) {
  const dbCount = databases.length;
  const docCount = documents.length;
  const classCount = classifications.length;

  const recentDocuments = documents.slice(0, 4);

  return (
    <div className="flex-1 from-slate-950 via-slate-900 to-indigo-950">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-5 md:py-8">
        <div className="text-xs md:text-sm text-slate-400 mb-5">
          <span className="opacity-80">Главная</span>
          <span className="mx-2">›</span>
          <span className="font-medium text-slate-100">Dashboard</span>
        </div>

        <SectionCard className="mb-5 md:mb-6">
          <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-slate-50 mb-2">
            Добро пожаловать в NLP Classifier App!
          </h1>
          <p className="text-xs md:text-sm text-slate-400">
            Управляйте вашими базами данных, документами и классификацией
            текстов.
          </p>
        </SectionCard>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4 mb-5 md:mb-6">
          <StatCard
            value={dbCount}
            label="Баз данных"
            icon={<Storage fontSize="small" />}
            accent="bg-linear-to-br from-indigo-500 to-purple-500"
          />
          <StatCard
            value={docCount}
            label="Документов"
            icon={<Description fontSize="small" />}
            accent="bg-linear-to-br from-indigo-500 to-cyan-500"
          />
          <StatCard
            value={classCount}
            label="Классификаций"
            icon={<Schema fontSize="small" />}
            accent="bg-linear-to-br from-pink-500 to-rose-500"
          />
        </div>

        <SectionCard className="mb-5 md:mb-6">
          <SectionHeader
            icon={<Bolt fontSize="small" />}
            title="Быстрые действия"
            subtitle="Самые частые операции с базами данных и документами"
          />
          <div className="flex flex-wrap gap-3 mt-2">
            <QuickActionButton
              icon={<Add fontSize="small" />}
              label="Создать базу данных"
              onClick={onCreateDatabase}
            />
            <QuickActionButton
              icon={<Add fontSize="small" />}
              label="Добавить документ"
              onClick={onCreateDocument}
            />
            <QuickActionButton
              icon={<Schema fontSize="small" />}
              label="Классифицировать текст"
              onClick={onClassify}
            />
            <QuickActionButton
              icon={<DownloadIcon fontSize="small" />}
              label="Скачать результаты"
              variant="secondary"
              onClick={onDownloadResults}
            />
          </div>
        </SectionCard>

        <SectionCard>
          <SectionHeader
            title="Последние документы"
            subtitle="Недавно загруженные файлы"
          />
          {recentDocuments.length === 0 ? (
            <p className="text-sm text-slate-400">
              Пока нет загруженных документов.
            </p>
          ) : (
            <div className="space-y-3">
              {recentDocuments.map((doc) => (
                <div
                  key={doc.id}
                  className="flex items-center justify-between px-3 py-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 text-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-300 flex items-center justify-center">
                      <Description fontSize="small" />
                    </div>
                    <div>
                      <div className="font-medium text-slate-50">
                        {doc.name}
                      </div>
                      <div className="text-xs text-slate-400">
                        ID документа: {doc.id}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </SectionCard>
      </div>
    </div>
  );
}
