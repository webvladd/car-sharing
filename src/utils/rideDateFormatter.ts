const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  month: 'long',
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
  timeZone: 'Europe/Kyiv',
});

function rideDateFormatter(iso: string): string {
  const date = new Date(iso);

  return Number.isNaN(date.getTime()) ? '' : dateFormatter.format(date);
}

export default rideDateFormatter;