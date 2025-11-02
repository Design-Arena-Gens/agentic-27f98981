import Link from "next/link";
import {
  alphabet,
  dailyRoutine,
  essentialPhrases,
  grammarRoadmap,
  pronunciationGuides,
  resources,
  threeMonthSchedule,
  vocabulary,
} from "./data/bookContent";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="bg-gradient-to-br from-blue-600 to-indigo-700">
        <div className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
          <p className="text-sm uppercase tracking-wide text-blue-100">
            12-недельная программа
          </p>
          <h1 className="mt-2 text-3xl font-semibold leading-tight sm:text-4xl">
            Английский для работы в Англии: путь к уровню B2 за 3 месяца
          </h1>
          <p className="mt-4 max-w-2xl text-base text-blue-100 sm:text-lg">
            Целевая подготовка к работе в строительной фирме или на складе.
            Пошаговый учебный план, практические задания, ключевая лексика и
            готовый PDF-курс для самостоятельного изучения.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/api/book"
              className="inline-flex items-center justify-center rounded-md bg-white px-5 py-3 text-sm font-semibold text-blue-700 shadow-lg shadow-blue-900/30 transition hover:bg-blue-50"
            >
              Скачать PDF-план
            </Link>
            <a
              href="#schedule"
              className="inline-flex items-center justify-center rounded-md border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Смотреть программу онлайн
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-5xl flex-col gap-16 px-6 py-16 sm:py-24">
        <section
          id="schedule"
          className="rounded-3xl border border-slate-800 bg-slate-900/40 p-8 shadow-xl shadow-slate-950/40"
        >
          <h2 className="text-2xl font-semibold">Помесячный прогресс</h2>
          <p className="mt-2 text-sm text-slate-300">
            Каждая неделя сочетает произношение, грамматику и профессиональную
            лексику. Выполняйте задания ежедневно, чтобы закрепить навыки и
            выйти на уверенный уровень B2 к концу программы.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {threeMonthSchedule.map((week) => (
              <div
                key={week.week}
                className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
              >
                <p className="text-xs uppercase tracking-wide text-blue-300">
                  Неделя {week.week}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-white">
                  {week.theme}
                </h3>
                <ul className="mt-4 space-y-2 text-sm text-slate-200">
                  {week.focusAreas.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-blue-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs font-semibold uppercase text-slate-400">
                  Ежедневные задачи
                </p>
                <ul className="mt-2 space-y-2 text-sm text-slate-300">
                  {week.tasks.map((task) => (
                    <li key={task} className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-indigo-400" />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[2fr_1fr]">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-8">
            <h2 className="text-2xl font-semibold">{alphabet.title}</h2>
            <p className="mt-2 text-sm text-slate-300">
              С самого начала уделите внимание произношению. Знайте буквы,
              звуки и рабочие слова-ориентиры.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {alphabet.letters.map((entry) => (
                <div
                  key={entry.letter}
                  className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-sm text-slate-200"
                >
                  <p className="text-lg font-semibold text-white">
                    {entry.letter}
                  </p>
                  <p className="text-slate-300">{entry.sound}</p>
                  <p className="mt-2 text-slate-400">Примеры: {entry.cue}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-8">
            <h3 className="text-xl font-semibold">Произношение</h3>
            <p className="mt-2 text-sm text-slate-300">
              Добавляйте в практику аудио и повторение, чтобы не “застревать” на
              русской фонетике.
            </p>
            <ul className="mt-6 space-y-4 text-sm text-slate-200">
              {pronunciationGuides.map((item) => (
                <li
                  key={item.topic}
                  className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4"
                >
                  <p className="font-semibold text-white">{item.topic}</p>
                  <p className="mt-2 text-slate-300">{item.description}</p>
                  <p className="mt-3 text-xs uppercase text-slate-400">
                    Примеры
                  </p>
                  <div className="mt-1 flex flex-wrap gap-2 text-slate-300">
                    {item.examples.map((example) => (
                      <span
                        key={example}
                        className="rounded-full bg-slate-800/70 px-3 py-1"
                      >
                        {example}
                      </span>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-800 bg-slate-900/40 p-8">
          <h2 className="text-2xl font-semibold">Грамматическая карта до B2</h2>
          <p className="mt-2 text-sm text-slate-300">
            Двигайтесь по этапам: от коротких предложений к сложным отчётам и
            переговорам.
          </p>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {grammarRoadmap.map((stage) => (
              <div
                key={stage.title}
                className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
              >
                <p className="text-xs uppercase tracking-wide text-indigo-300">
                  {stage.title}
                </p>
                <p className="mt-2 text-sm text-slate-200">{stage.goal}</p>
                <p className="mt-4 text-xs font-semibold uppercase text-slate-400">
                  Образцы
                </p>
                <ul className="mt-2 space-y-2 text-sm text-slate-200">
                  {stage.examples.map((example) => (
                    <li key={example.en} className="rounded-lg bg-slate-900/70 p-3">
                      <p className="font-semibold text-white">{example.en}</p>
                      <p className="text-slate-300">{example.ru}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-slate-800 bg-slate-900/40 p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold">Профессиональная лексика</h2>
              <p className="mt-2 text-sm text-slate-300">
                20 ключевых слов для стройки и склада. Повторяйте в контексте,
                чтобы запоминание было надёжным.
              </p>
            </div>
            <Link
              href="/api/book"
              className="inline-flex items-center justify-center rounded-md border border-blue-500 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-blue-300 transition hover:bg-blue-500/10"
            >
              PDF-версия
            </Link>
          </div>
          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-800">
            <table className="min-w-full divide-y divide-slate-800 text-sm">
              <thead className="bg-slate-900/70 text-xs uppercase tracking-wide text-slate-400">
                <tr>
                  <th className="px-4 py-3 text-left">Слово</th>
                  <th className="px-4 py-3 text-left">Транскрипция</th>
                  <th className="px-4 py-3 text-left">Перевод</th>
                  <th className="px-4 py-3 text-left">Контекст</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 bg-slate-900/40 text-slate-200">
                {vocabulary.map((item) => (
                  <tr key={item.word}>
                    <td className="px-4 py-3 font-semibold text-white">
                      {item.word}
                    </td>
                    <td className="px-4 py-3">{item.transcription}</td>
                    <td className="px-4 py-3 text-slate-100">
                      {item.translation}
                    </td>
                    <td className="px-4 py-3 text-slate-300">{item.context}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-800 bg-slate-900/40 p-8">
          <h2 className="text-2xl font-semibold">10 ключевых фраз</h2>
          <p className="mt-2 text-sm text-slate-300">
            Запомните и проговаривайте эти выражения ежедневно. Они помогут
            уверенно общаться на рабочем месте.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {essentialPhrases.map((phrase) => (
              <div
                key={phrase.phrase}
                className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 text-sm text-slate-200"
              >
                <p className="font-semibold text-white">{phrase.phrase}</p>
                <p className="mt-2 text-slate-300">{phrase.translation}</p>
                <p className="mt-3 text-xs uppercase text-slate-400">
                  Когда использовать
                </p>
                <p className="text-slate-300">{phrase.whenToUse}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-8">
            <h2 className="text-2xl font-semibold">Ежедневный ритм обучения</h2>
            <p className="mt-2 text-sm text-slate-300">
              Регулярность и короткие интенсивные блоки сохраняют энергию и
              дают устойчивый прогресс.
            </p>
            <ul className="mt-6 space-y-4 text-sm text-slate-200">
              {dailyRoutine.map((block) => (
                <li
                  key={block.title}
                  className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5"
                >
                  <p className="text-sm font-semibold text-white">{block.title}</p>
                  <ul className="mt-3 space-y-2 text-slate-300">
                    {block.items.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-8">
            <h2 className="text-2xl font-semibold">Рекомендуемые ресурсы</h2>
            <p className="mt-2 text-sm text-slate-300">
              Используйте их для аудирования, чтения и практики лексики.
            </p>
            <ul className="mt-6 space-y-4 text-sm text-slate-200">
              {resources.map((resource) => (
                <li
                  key={resource.title}
                  className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5"
                >
                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-blue-300 hover:text-blue-200"
                  >
                    {resource.title}
                  </a>
                  <p className="mt-2 text-slate-300">{resource.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-800 bg-gradient-to-br from-indigo-700/40 via-slate-900/60 to-blue-700/40 p-8">
          <h2 className="text-2xl font-semibold text-white">
            Закрепите результат PDF-пособием
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-indigo-100">
            В PDF-версии вы найдёте детализированный недельный план,
            дополнительные упражнения, чек-листы и шаблоны отчётов. Скачайте,
            распечатайте или храните в телефоне.
          </p>
          <Link
            href="/api/book"
            className="mt-6 inline-flex items-center justify-center rounded-md bg-white px-5 py-3 text-sm font-semibold text-indigo-700 shadow-lg shadow-indigo-900/30 transition hover:bg-indigo-50"
          >
            Скачать PDF
          </Link>
        </section>
      </main>
    </div>
  );
}
