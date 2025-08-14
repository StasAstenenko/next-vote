import { Poll, PollData } from '@/types/voteTypes.ts/voteTypes';

export const exportPollsToCSV = (polls: Poll[] | PollData[]) => {
  if (!polls?.length) return;

  const rows = polls.map((poll) => {
    const options = 'options' in poll ? poll.options : [];
    return [
      poll.id,
      poll.title.replace(/"/g, '""'),
      poll.description?.replace(/"/g, '""') || '',
      poll.participantsCount,
      poll.createdAt,
      poll.endDate || '',
      options?.map((o) => o.text.replace(/"/g, '""')).join('; ') || '',
      options?.map((o) => o.votes).join('; ') || '',
    ];
  });

  const headers = [
    'ID',
    'Назва',
    'Опис',
    'Кількість учасників',
    'Дата створення',
    'Дата завершення',
    'Опції (текст)',
    'Опції (кількість голосів)',
  ];

  const csvContent = [headers, ...rows]
    .map((row) => row.map((item) => `"${item}"`).join(','))
    .join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.setAttribute(
    'download',
    `polls_export_${new Date().toISOString().slice(0, 10)}.csv`
  );
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
